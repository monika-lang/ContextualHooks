import useWindowSize from "../hooks/useWindowSize"

const WindowSizePage = () => {
    const [windowWidth, windowHeight] = useWindowSize();

    return (
        <div className="flex flex-row items-center justify-center gap-3">
            <h1 className="font-bold text-2xl">Window Width: {windowWidth}</h1>
            <h1 className="font-bold text-2xl">Window height: {windowHeight}</h1>
        </div>
    )
}

export default WindowSizePage;