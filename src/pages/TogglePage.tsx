import useToggle from "../hooks/useToggle"


const TogglePage = () => {
    const bool = useToggle(false);

    return (
        <div className="flex flex-col justify-center items-center gap-4">
            <div className={`h-28 w-60 flex justify-center items-center ${bool.boolean ? "bg-black" : "bg-white"}`}>
            <h1 className={`text-2xl ${bool.boolean ? "text-white" : "text-black"}`}>{bool.boolean ? "DARK" : "LIGHT"}</h1>
            </div>
            <button className="border-2 border-blue-500 p-2" onClick={() => {bool.switcher()}}>Switch!</button>
        </div>
    )
}

export default TogglePage;