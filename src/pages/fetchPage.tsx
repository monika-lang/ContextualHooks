import { useRef, useState, type ChangeEvent, type ChangeEventHandler } from "react"
import useFetch from "../hooks/useFetch"

type User = {
    id:number,
    firstName: string,
    lastName: string,
    maidenName: string,
    age:number,
    email:string,
    username:string
}

type Product = {
    id:number,
    title: string,
    description: string,
    category: string,
    price: number,
    rating: number,
    brand: string
}

type Post = {
    id:number,
    title:string,
    body:string,
    reactions: {
        likes: number,
        dislikes:number
    },
    views: number
}

const FetchPage = () => {
     
    const fetcher = useFetch();

    const [user, SetUser] = useState<User>();
    const [product, setProduct] = useState<Product>();
    const [post, SetPost] = useState<Post>();

    const userH1ref = useRef<HTMLHeadingElement|null>(null);
    const productH1ref = useRef<HTMLHeadingElement|null>(null);
    const postH1ref = useRef<HTMLHeadingElement|null>(null);
    const ChangeHandler = async (e:ChangeEvent<HTMLInputElement>) => {
        const { name } = e.target;

        const newId = e.target.valueAsNumber;
        if (name === "user_id") {
            userH1ref.current!.textContent = "loading";
            console.log(newId);
            const fetchData = await fetcher(`https://dummyjson.com/users/${newId}`)
            if (!fetchData.success) {
                SetUser(undefined);
                userH1ref.current!.textContent = `ERROR: ${fetchData.error}`;
                return;
            }
            userH1ref.current!.textContent = "";
            SetUser(fetchData.data as User);
        }
        else if (name === "product_id") {
            productH1ref.current!.textContent = "loading";
            console.log(newId);
            const fetchData = await fetcher(`https://dummyjson.com/products/${newId}`);
            if (!fetchData.success) {
                setProduct(undefined);
                productH1ref.current!.textContent = `ERROR: ${fetchData.error}`;
                return;
            }
            productH1ref.current!.textContent = "";
            setProduct(fetchData.data as Product);
        }
        else if (name === "post_id") {
            postH1ref.current!.textContent = "loading";
            console.log(newId);
            const fetchData = await fetcher(`https://dummyjson.com/posts/${newId}`);
            if (!fetchData.success) {
                SetPost(undefined);
                postH1ref.current!.textContent = `ERROR: ${fetchData.error}`;
                return;
            }
            postH1ref.current!.textContent = "";
            SetPost(fetchData.data as Post);
        }
    }

    return(
        <div className="flex flex-row gap-2 items-center justify-center">
            <div className="grow flex flex-col items-center justify-center">
                <h1>User viewer</h1>
                <input type="number" name="user_id" onChange={ChangeHandler}/>
                <h1 className="text-red-500 uppercase" ref={userH1ref}></h1>
                    <div className="flex flex-col text-2xl font-bold">
                        <h1>Id: {user ? user.id : ""}</h1>
                        <h1>First name: {user ? user.firstName : ""}</h1>
                        <h1>Last name: {user ? user.lastName : ""}</h1>
                        <h1>Maiden name: {user ? user.maidenName : ""}</h1>
                        <h1>Age: {user ? user.age : ""}</h1>
                        <h1>Email: {user ? user.email : ""}</h1>
                        <h1>Username: {user ? user.username : ""}</h1>
                    </div>
                </div>
            <div className="grow flex flex-col items-center justify-center">
                <h1>Product viewer</h1>
                <input type="number" name="product_id" onChange={ChangeHandler}/>
                <h1 className="text-red-500 uppercase" ref={productH1ref}></h1>
                    <div className="flex flex-col text-2xl font-bold">
                        <h1>Id: {product ? product.id : ""}</h1>
                        <h1>Title: {product ? product.title : ""}</h1>
                        <h1>Description: {product ? product.description : ""}</h1>
                        <h1>Category: {product ? product.category : ""}</h1>
                        <h1>Price: {product ? product.price : ""}</h1>
                        <h1>Rating: {product ? product.rating : ""}</h1>
                        <h1>Brand: {product ? product.brand : ""}</h1>
                    </div>
            </div>
            <div className="grow flex flex-col items-center justify-center">
                <h1>Post viewer</h1>
                <input type="number" name="post_id" onChange={ChangeHandler}/>
                    <h1 className="text-red-500 uppercase" ref={postH1ref}></h1>
                    <div className="flex flex-col text-2xl font-bold">
                        <h1>Id: {post ? post.id : ""}</h1>
                        <h1>Title: {post ? post.title : ""}</h1>
                        <h1>Body: {post ? post.body : ""}</h1>
                        <h1>Likes: {post ? post.reactions.likes : ""}</h1>
                        <h1>Dislikes: {post ? post.reactions.dislikes: ""}</h1>
                        <h1>Views: {post ? post.views : ""}</h1>
                    </div>
            </div>
        </div>
    )
}

export default FetchPage;