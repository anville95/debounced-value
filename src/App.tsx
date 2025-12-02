import { useEffect, useRef, useState } from 'react'
import './App.css'
import useDebouncedValue from './hooks/useDebouncedValue';

function App() {
    const [trailingValue, setTrailingValue] = useState(""),
    [leadingValue, setLeadingValue] = useState("initialLeadingValue"),
    {value: trailingDebouncedValue, flush: trailingFlush, cancel: trailingCancel} = (useDebouncedValue(trailingValue)),
    {value: leadingDebouncedValue, flush: leadingFlush, cancel: leadingCancel} = (useDebouncedValue(leadingValue, true)),
    [logs, setLogs] = useState<{data: string, color?: string, background?: string}[]>([]),
    flushsRef = useRef({trailingFlush, leadingFlush}),
    cancelsRef = useRef({trailingCancel, leadingCancel}),
    debouncedValuesRef = useRef({trailingDebouncedValue, leadingDebouncedValue});
    flushsRef.current = {trailingFlush, leadingFlush};
    cancelsRef.current = {trailingCancel, leadingCancel};
    debouncedValuesRef.current = {trailingDebouncedValue, leadingDebouncedValue};
    
    function log(data: any, color?: string, background?: string) {
        setLogs(t => [...t, {data: typeof data === "string"? data: JSON.stringify(data), color, background}]);
    }
    useEffect(() => {
        log("==========================================");
        log("TEAL TEXTS FOR TESTING TRAILIING DEBOUNCE.", "teal");
        log("BLUE TEXTS FOR TESTING LEADING DEBOUNCE.", "darkblue");
        log("==========================================");
        
        /*Testing trailing debounce*/
        const firstTimerId = setTimeout(() => {
            log("100ms passed, setting trailingValue to 'first trailing modification'", "teal");
            log(">>this will not update the debounced value but restart its cooldown timer.", "teal");
            setTrailingValue("first trailing modification");
        }, 100),
        secondTimerId = setTimeout(() => {
            log("150ms passed, setting trailingValue to 'second trailing modification'", "teal");
            log(">>this will not update the debounced value but restart its cooldown timer.", "teal");
            setTrailingValue("second trailing modification");
        }, 150),
        thirdTimerId = setTimeout(() => {
            log("600ms passed, setting trailingValue to 'this value will be flushed before cooldown completion'", "teal");
            log(">>the debounced value should currently be 'second trailing modification'.", "teal");
            log(`trailingDebouncedValue: '${debouncedValuesRef.current.trailingDebouncedValue}'`, "teal");
            log(">>this will not update the debounced value but restart its cooldown timer.", "teal");
            setTrailingValue("this value will be flushed before cooldown completion");
        }, 600),
        fourthTimerId = setTimeout(() => {
            log("650ms passed, flushing the debouncedValue", "teal");
            log(">>the debounced value should currently be 'second trailing modification'.", "teal");
            log(`trailingDebouncedValue: '${debouncedValuesRef.current.trailingDebouncedValue}'`, "teal");
            log(`trailingDebouncedValue at flush: '${flushsRef.current.trailingFlush()}'`, "teal");
        }, 650),
        fifthTimerId = setTimeout(() => {
            log("750ms passed, restarting the cooldown timer by setting trailing value to 'this will be canceled before update'", "teal");
            setTrailingValue("this will be canceled before update");
        }, 750),
        sixthTimerId = setTimeout(() => {
            log("800ms passed, canceling the cooldown", "teal");
            cancelsRef.current.trailingCancel();
        }, 800),

        /*Testing leading debounce*/
        seventhTimerId = setTimeout(() => {
            log("100ms passed, setting leadingValue to 'first modification'", "darkblue");
            log(">>this will not update leadingDebouncedValue but will only restart cooldown", "darkblue");
            setLeadingValue("first modification");
        }, 100),
        eigthTimerId = setTimeout(() => {
            log("180ms passed, setting leadingValue to 'second modification'", "darkblue");
            log(">>this will also not update leadingDebouncedValue but will only restart cooldown", "darkblue");
            setLeadingValue("second modification");
        }, 180),
        ninthTimerId = setTimeout(() => {
            log("550ms passed, setting leadingValue to 'third modification'", "darkblue");
            log(">>this will ACTUALLY update leadingDebouncedValue since cooldown has finalised.", "darkblue");
            setLeadingValue("third modification");
        }, 550),
        tenthTimerId = setTimeout(() => {
            log("700ms passed, flushing the debounced value'", "darkblue");
            log(">>this will return the same value as the current value of leadingDebouncedValue", "darkblue");
            log(">>current leadingDebouncedValue should be 'third modification.'", "darkblue");
            log(`leadingDebouncedValue: '${debouncedValuesRef.current.leadingDebouncedValue}'`, "darkblue")
            log(`flushed leadingDebouncedValue: ${flushsRef.current.leadingFlush()}`, "darkblue")
        }, 700),
        eleventhTimerId = setTimeout(() => {
            log("800ms passed, setting leadingValue to 'fourth modification' to restart cooldown", "darkblue");
            setLeadingValue("fourth modification");
        }, 800),
        twelfthTimerId = setTimeout(() => {
            log("900ms passed, cancelling the cooldown.", "darkblue");
            cancelsRef.current.leadingCancel();
        }, 900);
        return () => {[firstTimerId, secondTimerId, thirdTimerId, fourthTimerId, fifthTimerId, sixthTimerId, seventhTimerId, eigthTimerId, ninthTimerId, tenthTimerId, eleventhTimerId, twelfthTimerId].map(clearTimeout)}
    }, []);
    useEffect(() => {
        log(`{\n    trailingValue: '${trailingValue}',\n    trailingDebouncedValue: '${trailingDebouncedValue}'\n}`, "teal", "#9fa");
    }, [trailingValue]);
    useEffect(() => {
        log(`{\n    leadingValue: '${leadingValue}',\n    leadingDebouncedValue: '${leadingDebouncedValue}'\n}`, "darkblue", "#ccf");
    }, [leadingValue, leadingDebouncedValue]);
    return (
        <div style={{display: "table-cell", verticalAlign: "middle", textAlign: "center", background: "#cff", padding: "0.5rem 1rem", borderRadius: "0.4rem", maxWidth: "80vw", margin: "0 auto"}}>
        { logs.map(({data, color, background}, index) => <div key={index} style={{color: color??"black", display: "table", whiteSpace: "preserve", textAlign: "start", background: background ?? "transparent", borderRadius: "0.3rem", padding: "0.3rem 0.5rem", fontFamily: "monospace", marginTop: background? "0.3rem": "0"}}>{data}</div>) }
        </div>
    )
}

export default App;
