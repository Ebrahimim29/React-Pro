import { useCallback, useState } from "react";

const UseCallBack = () => {

    const [count, setCount] = useState(0);
    const [text, setText] = useState("default");

    const handleAddCount = useCallback(() => {
        console.log("Button Clicked🔄 text:" , text);
        setCount((prev) => prev + 1);
    }, [text]);

    console.log("Component Re-Rendered💥");
    

    return (
        <div className="p-6 max-w-md mx-auto bg-green-600 rounded-xl shadow-md space-y-4 my-4 border-pink-500">
            <h2 className="text-2xl font-bold text-orange-600">With UseCallBack</h2>    
            <p className="text-gray-800 font-medium">
                Count: <span className="text-red-500 font-bold">{count}</span>
            </p>
            <div className="flex gap-4 flex-col">
                <button onClick={handleAddCount} className="px-4 py-2 bg-amber-700 text-white rounded hover:bg-blue-500 transition duration-300 focus:outline-none
                focus:ring-2 focus:ring-red-500 focus:ring-opacity-50">
                    Add Count
                </button>

                <input value={text}
                onChange={(e) => setText(e.target.value)}
                className="w-full px-4 py-2 border border-gray-700 rounded-md shadow-sm focus:outline-none focus:ring-pink-500 focus:border-amber-500"
                placeholder="Type SomeThing..." />
            </div>
        </div>
    );
};

export default UseCallBack;