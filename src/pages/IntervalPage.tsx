import { useState } from "react";
import useInterval from "../hooks/useInterval";

const IntervalPage = () => {
    const [count, setCount] = useState(0);

    const { start, stop } = useInterval(() => {
        setCount(prev => prev + 1);
    }, 1000);

    return (
        <div className="flex items-center flex-col gap-2">
            <h1>Count: {count}</h1>

            <div className="flex flex-row gap-3">
                <button onClick={start} className="p-2 text-white bg-green-500 hover:bg-green-700 focus:bg-green-950">Start</button>
                <button onClick={stop} className="p-2 text-white bg-red-500 hover:bg-red-700 focus:bg-red-950">Stop</button>
            </div>
        </div>
    );
}

export default IntervalPage;
