import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import axios from 'axios';
import { useEffect } from 'react';
axios.defaults.withCredentials = true;

const Home = () => {

    const navigate = useNavigate();

    const [task, setTask] = useState({
        task: "",
        date: ""
    });
    const cdate = new Date().toISOString().split("T")[0];
    const [allTask, setAllTask] = useState([]);
    const [todate, setDate] = useState(cdate);
    const [selectDate, setSelectDate] = useState(cdate);
    const [changeable, setChangeable] = useState(true);
    const [editId, setEditId] = useState(null);
    const [editTask, setEditTask] = useState("");

    useEffect(() => {
        getTask();
    }, [selectDate]);

    useEffect(() => {
        // chkLog();
        getTask();
    }, []);

    useEffect(() => {
        chkLog();
    })

    const chkLog = async () => {
        try {
            const res = await axios.get("http://localhost:3000/todoapi/checkLogin");
            if (!res.data.loggedIn) {
                // alert("You haven't login yet..!! Login first");
                navigate('/')
            }
        } catch (e) {
            console.log("login: " + e);
            navigate('/')
        }
    }

    const savedata = (e) => {
        const k = e.target.name;
        const val = e.target.value;
        setTask({ ...task, [k]: val });
        console.log(task);
    }

    const addTask = async () => {
        try {
            const res = await axios.post("http://localhost:3000/todoapi/addTask", task);
            console.log(task);
            setTask({ task: "", date: "" });
            getTask();
            // alert("added");
        } catch (e) {
            console.log("add task " + e);
        }
    }

    const getTask = async () => {
        try {
            const res = await axios.get("http://localhost:3000/todoapi/getTask", { params: { date: selectDate } });
            console.log(res.data);
            setAllTask(res.data);
        } catch (e) {
            console.log("get : " + e);
        }
    }

    const deleteTask = async (p) => {
        if (window.confirm("Are you sure you want to delete this ? ")) {
            try {
                const res = await axios.get("http://localhost:3000/todoapi/deleteOne?id=" + p._id);
                getTask();
            } catch (e) {
                console.log("delete : " + e);
            }
        } else {
            alert("not")
        }
    }

    const fetchfield = async (p) => {
        try {
            setEditId(p._id);
            setEditTask(p.task);
        } catch (e) {
            console.log("fetch : " + e);

        }
    }

    const saveEdit = async () => {
        try {
            const res = await axios.put("http://localhost:3000/todoapi/editOne?id=" + editId, {
                task: editTask
            });
            setEditId(null);
            setEditTask("");
            getTask();
        } catch (e) {
            console.log("save : " + e);

        }
    }

    const logout = async () => {
        try {
            const res = await axios.get("http://localhost:3000/userapi/logout");
            if (res.data.logout)
                navigate('/');
        } catch (e) {
            console.log("logout : " + e);
            navigate('/');
        }
    }

    return (
        <>
            <div className="d-flex justify-content-end">
                <button className='btn btn-danger m-1' onClick={() => { logout() }}>LOGOUT</button>
            </div>
            <div className="conatiner d-flex justify-content-center " >
                <div className='row'>
                </div>
                <div className='bg-dark text-light text-center p-5 m-3' style={{ borderRadius: "20px", width: "40%" }}>

                    <div className='row'>
                        <h3 className='col-md-10'>Tasks to do</h3>

                        <button type="button" className='col-md-2 btn text-white' style={{ backgroundColor: "#623b91" }} data-bs-toggle="modal" data-bs-target="#staticBackdrop">
                            Add
                        </button>
                    </div>
                    {/* model to add */}
                    <div className="modal fade" id="staticBackdrop" data-bs-backdrop="static" data-bs-keyboard="false" tabIndex={-1} aria-labelledby="staticBackdropLabel" aria-hidden="true">
                        <div className="modal-dialog">
                            <div className="modal-content bg-dark text-light text-start">
                                <div className="modal-header">
                                    <h1 className="modal-title fs-5" id="staticBackdropLabel">Add Task</h1>
                                    <button type="button" className="btn-close btn-close-white" data-bs-dismiss="modal" aria-label="Close"></button>
                                </div>
                                <form>
                                    <div className="modal-body">
                                        <div className="mb-3">
                                            <label className="form-label">Task</label>
                                            <input type="text" className="form-control" name="task" onChange={savedata} value={task.task} aria-describedby="emailHelp" />
                                        </div>
                                        <div className="mb-3">
                                            <label className="form-label">Date</label>
                                            <input type="date" className="form-control" min={todate} name="date" value={task.date} onChange={savedata} aria-describedby="emailHelp" />
                                        </div>
                                    </div>
                                    <div className="modal-footer">
                                        <button type="button" className="btn btn-light" data-bs-dismiss="modal">Cancel</button>
                                        <button type="button" className='col-md-2 btn text-white' style={{ backgroundColor: "#623b91" }} onClick={addTask}>Add</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>
                    <br />
                    <div>
                        <input type="date" className='form-control m-2' name="todoDate" onChange={(e) => setSelectDate(e.target.value)} min={todate} value={selectDate} />
                    </div>
                    <div>
                        <table className='table table-dark table-borderless'>
                            {/* <thead></thead> */}
                            <tbody>
                                {
                                    allTask.map((t) => (
                                        <tr key={t._id}>
                                            <td><input type="text" value={editId === t._id ? editTask : t.task} className='form-control' disabled={editId !== t._id} onChange={(e) => setEditTask(e.target.value)} /></td>
                                            <td>
                                                {editId === t._id ? (<>
                                                    <button className='btn btn-outline-light' onClick={() => { saveEdit() }}>Save</button>
                                                    <button className='btn btn-outline-light' onClick={() => { setEditId(null) }}>Cancel</button>
                                                </>) : (<>
                                                    <button className='btn btn-outline-light' onClick={() => { fetchfield(t) }}>Edit</button>
                                                </>)}

                                            </td>
                                            <td>
                                                <button className='btn btn-outline-danger' onClick={() => { deleteTask(t) }}>Delete</button>
                                            </td>
                                        </tr>
                                    ))
                                }
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </>
    )
}

export default Home