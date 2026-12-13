import usePrevious from "../hooks/usePrevious"



const PreviousValuePage = () => {

    const previousness = usePrevious("Gordon");

    return (
        <div className="flex flex-col items-center justify-center">
            <p>Previous: {previousness.previous ? previousness.previous : ""}</p>

            <input type="text" onChange={(e) => {previousness.SetNewValue(e.target.value)}} value={previousness.current} className="border-2 border-blue-400 p-2"/>
        </div>
    )
}

export default PreviousValuePage;