import React, { useEffect, useRef, useState } from 'react'

export default function Task1() {

    const [taskValue, setTaskValue] = useState("");
    const [msgerr, setmsgerr] = useState("");
    const [alltasks, setalltasks] = useState([]);
    const [showall, setshowall] = useState(false)

    useEffect(() => {






    }, [])
    const handleInputChange = (e) => {
        setTaskValue(e.target.value);
    };

    let task = taskValue;
    const addtask = () => {

        setmsgerr("");
        setalltasks([...alltasks, task]);
        setTaskValue("");
        task.current.value = "";
    };

    const show = () => {
        setshowall(!showall)
    }

    const deletetask = (index) => {
        let newtask = [...alltasks]
        newtask.splice(index, 1)
        setalltasks(newtask)
        if (newtask.length == 0) {
            setshowall(false)
        }
    }


    const isInvalid = taskValue.length <= 3;

    useEffect(() => {
        if (task === "") {
            setmsgerr("The field is empty");

            return;

        }
        if (task.length <= 3) {
            setmsgerr("The field is short");
            return;
        }
        setmsgerr("")
    }

        , [taskValue])

    return (
        <div className="w-full h-dvh bg-white p-3 text-black flex justify-center items-center">
            <div className='border-1 rounded-2xl border-info p-3 flex items-center flex-col'>
                <input

                    value={taskValue}
                    onChange={handleInputChange}
                    placeholder="Add Task"
                    className="input input-lg bg-white input-info"
                />

                {msgerr && <p className="text-red-500 mt-2">{msgerr}</p>}


                <div className="col-12 flex mt-2 gap-2">
                    <button onClick={addtask} disabled={isInvalid} className={`btn btn-primary  ${isInvalid ? 'cursor-not-allowed' : 'cursor-pointer'}`}>
                        Add
                    </button>

                    <button
                        className='btn' onClick={show}>Show All</button>
                </div>

                {showall && alltasks.length > 0 ? (
                    <table className="table w-lg text-lg mt-5">
                        <thead className="text-black">
                            <tr>
                                <th>#</th>
                                <th>Name</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {alltasks.map((el, index) => (
                                <tr key={index}>
                                    <th>{index + 1}</th>
                                    <td>{el}</td>
                                    <td>
                                        <button className='btn btn-error' onClick={() => deletetask(index)}>
                                            delete
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                ) : null}
            </div>
        </div>
    );
}