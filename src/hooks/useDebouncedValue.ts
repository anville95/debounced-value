import { useEffect, useRef, useState } from "react";


/**
 * Returns a bebounced value, if leading then immediate value at invication, if trailing (leading=false) the final value after silence
 * @template T - The type of value to be debounced, default is string.
 * @param newValue - The value of type T passed to the hook upon each change
 * @param timeout - The delay(ms) before declaring silence. default is 300.
 * @param leading - if true, returns the initially set value even after silence. default is true.
*/
function useDebouncedValue<T = string>(newValue: T, timeout?: number): {value: T, cancel: () => void, flush: () => T};
function useDebouncedValue<T = string>(newValue: T, leading?: boolean): {value: T, cancel: () => void, flush: () => T};
function useDebouncedValue<T = string>(newValue: T, timeout: number, leading?: boolean): {value: T, cancel: () => void, flush: () => T};
function useDebouncedValue<T = string>(newValue: T, timeoutOrLeading?: number|boolean, probablyLeading?: boolean): {value: T, cancel: () => void, flush: () => T} {
    let timeout: number,
    leading: boolean;
    if(typeof timeoutOrLeading === "number") {
        timeout = timeoutOrLeading;
        leading = probablyLeading ?? false;
    } else {
        timeout = 300;
        leading = timeoutOrLeading ?? probablyLeading ?? false;
    }
    const [value, setValue] = useState(newValue),
    [isCoolingDown, setCoolingDown] = useState(typeof timeoutOrLeading === "boolean"? timeoutOrLeading: false),
    currentTimerIdRef = useRef(0),
    isFirst = useRef(true);
    useEffect(() => {
        if(leading && !isFirst.current && !isCoolingDown) {
            setValue(
                Array.isArray(newValue)? [...newValue] as T:
                (typeof newValue === "object" && newValue !== null)? {...newValue} as T:
                newValue
            );
            setCoolingDown(true);
        }
        currentTimerIdRef.current = setTimeout(() => {
            if(!leading){
                setValue(
                    Array.isArray(newValue)? [...newValue] as T:
                    (typeof newValue === "object" && newValue !== null)? {...newValue} as T:
                    newValue
                );
            } else {
                setCoolingDown(false);
            }
        }, timeout);
        return () => clearTimeout(currentTimerIdRef.current);
    }, [newValue]);
    useEffect(() => { isFirst.current = false; }, []);
    return {value, cancel: () => clearTimeout(currentTimerIdRef.current), flush: () => { clearTimeout(currentTimerIdRef.current); return leading? value: newValue }};
}

export default useDebouncedValue;