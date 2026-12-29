import { useState } from "react";

const UseMemo = () => {

    const [count, setCount] = useState(0);
    const [text, setText] = useState("");

    const heavyCalculation = () => {
        let total = 0;
        for (let i = 0; i < 1e8; i++){
            total +=i;
        }
        console.log("Heavy Calculation is running...");
        return total + count;        
    }

    return (
        <div className="p-6 max-w-md mx-auto bg-amber-500 rounded-xl shadow-md space-y-4 my-4 border-gray-400">
            <h2 className="text-2xl font-bold text-indigo-600">Without useMemo</h2>
            <p className="text-gray-700 font-medium">Result: <span className="text-red-500 font-bold">{heavyCalculation()}</span></p>
            <div className="space-y-3">
                <button 
                onClick={() => setCount((prev) => prev + 1)}
                className="px-4 py-2">
                    Add Count
                </button>
                <input value={text} 
                onChange={(e) => setText(e.target.value)}/>
            </div>
        </div>
    );
};

export default UseMemo;