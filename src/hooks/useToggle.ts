import { useState } from "react"


const useToggle = (initialValue?:boolean) => {
    const [boolean, setBoolean] = useState(initialValue !== undefined ? initialValue : true);
    const switcher = () => {
        setBoolean(!boolean);
    }
    return {boolean, switcher} as const;
}

export default useToggle;