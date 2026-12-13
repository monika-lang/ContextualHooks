import { useEffect, useRef, useState } from "react"
import useClickOutside from "../hooks/useClickOutside";
import demoman_specialcompleted11 from "./personal assets/demoman_specialcompleted11.mp3"
import { useNavigate } from "react-router-dom";

const ClickOutsidePage = () => {
    const AudioRef = useRef<HTMLAudioElement|null>(null);

    const divRef = useRef<HTMLDivElement|null>(null);
    const spanRef = useRef<HTMLSpanElement|null>(null);
    const paragraphRef = useRef<HTMLParagraphElement|null>(null);

    const [seconds, setSeconds] = useState(5);
    const [active, setActive] = useState(false);
    const interval = useRef<ReturnType<typeof setInterval> | null>(null);
    useClickOutside(divRef, () => {
        paragraphRef.current!.textContent = "BAD DECISION, RETURNING IN: ";
        setActive(true);
        interval.current = setInterval(() => {
            setSeconds(prev => prev - 1);
            console.log(seconds);
        }, 1000);
    });

    const navigate = useNavigate();
    useEffect(() => {
        if (seconds === 0) {
            console.log("Done!");
            if (interval.current !== null) {
                clearInterval(interval.current);
                setActive(false);
            }
            AudioRef.current!.play();
            setTimeout(() => {
                navigate("/", {replace:true});
                console.log("BOOM");
            }, 664);
        }
    }, [seconds]);

    return (
        <div className="flex flex-row gap-6">
            <audio src={demoman_specialcompleted11} ref={AudioRef}></audio>
            <div className="bg-black h-100 w-100 text-white text-center flex flex-col items-center justify-center">DON'T CLICK ME</div>
            <div className="border-2 flex flex-col h-100 w-100 items-center justify-center" ref={divRef}>
                <div className="h-30 w-40 border-2 text-center p-2 flex flex-col items-center justify-center">
                    CLICK ME!
                </div>
                <p ref={paragraphRef}>{active ? (<span className="text-red-500" ref={spanRef}>{seconds}</span>) : null}</p>
            </div>
        </div>
    );
}

export default ClickOutsidePage;