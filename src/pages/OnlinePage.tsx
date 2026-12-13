import useOnlineStatus from "../hooks/useOnlineStatus"

const OnlinePage = () => {
    const isOnline = useOnlineStatus();

    return (
        <div className="flex h-80 items-center">
            <h1 className={`text-white ${isOnline ? "bg-green-500" : "bg-red-500"}`}>
                Status: {isOnline ? "Online" : "Offline"}
            </h1>
        </div>
    )
}

export default OnlinePage;