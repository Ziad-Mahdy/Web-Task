import React, { useEffect, useState } from 'react'

export default function Task2() {
    const [msgerr, setmsgerr] = useState("");
    const [num, setnum] = useState(""); 

    const handleChange = (e) => {
        const val = e.target.value;
        if (val.length <= 30) {
            setnum(val);
        }
    };

    useEffect(() => {
       
        if (num === "") {
            setmsgerr("");
            return;
        }

        const value = +num
        
        if (value < 10) {
            setmsgerr("Too Short");
        } else if (value >= 10 && value <= 20) {
            setmsgerr("Good");
        } else if (value > 20) {
            setmsgerr("Too Long");
        }
    }, [num]);  

    return (
        <div className="w-full h-dvh bg-white p-3 text-black flex justify-center items-center">
            <div className='p-3 flex items-center flex-col gap-4'>
                <input
                    type="number"
                    
                    value={num} 
                    onChange={handleChange}
                    placeholder="Enter Num"
                    className="no-spinner border-2 border-sky-400 rounded-md p-2 outline-none text-center"
                />

                {msgerr && (
                    <p className={`text-xl font-bold ${msgerr === "Good" ? "text-green-500" : "text-red-500"}`}>
                        {msgerr}
                    </p>
                )}
            </div>
        </div>
    );
}