import { useState } from "react";


function usePrevious<T>(initialValue:T) {
    const [previous, setPrevious] = useState<T|undefined>();
    const [current, SetCurrent] = useState<T>(initialValue);

    const SetNewValue = (newValue:T) => {
        setPrevious(current);
        SetCurrent(newValue);
        return previous;
    }

    return {previous, current, SetNewValue};
}

export default usePrevious;