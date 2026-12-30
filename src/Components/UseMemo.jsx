import { useEffect, useMemo, useRef, useState } from "react";

const UseMemo = () => {

    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    const inputRef = useRef(null);

    useEffect(()=>{
        inputRef.current.focus();
    }, [])

    const heavyCalculation = useMemo(() => {
        let total = 0;
        for (let i = 0; i < 1e8; i++) {
            total += i;
        }
        console.log("Heavy Calculation is running...");
        return total + count;
    }, [count])



    return (
        <div className="p-6 max-w-md mx-auto bg-green-500 rounded-xl shadow-md space-y-4 my-4 border-gray-400">
            <h2 className="text-2xl font-bold text-indigo-600">Without useMemo</h2>
            <p className="text-gray-700 font-medium">Result: <span className="text-red-500 font-bold">{heavyCalculation}</span></p>
            <div className="space-y-3">
                <button
                    onClick={() => setCount((prev) => prev + 1)}
                    className="px-4 py-2 bg-sky-700 text-white rounded-md hover:bg-pink-400 transition duration-300 focus:outline-none focus:ring-red-500 focus:ring-opacity-200">
                    Add Count
                </button>
                <input value={text}
                    ref={inputRef}
                    onChange={(e) => setText(e.target.value)}
                    placeholder="Type SomeThing..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-green-600 " />

            </div>
        </div>
    );
};

export default UseMemo;