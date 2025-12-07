import React from 'react'
import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
axios.defaults.withCredentials = true;


const Login = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: ""
    });

    const savedata = (e) => {
        const k = e.target.name;
        const val = e.target.value;
        setUser({ ...user, [k]: val });
        // console.log(user);
    }

    const checkAuth = async () => {
        if (!user.email || !user.password) {
            alert("please fill all the details");
            return;
        }
        
        try {
            const res = await axios.post("http://localhost:3000/userapi/auth", user);
            console.log(res.data.message);

            if (res.data.message === "successful") {
                navigate("/home");
            } else {
                alert(res.data.message);
            }
        } catch (e) {
            console.log("auth : " + e);

        }
    }


    return (
        <>
            <div className="container d-flex justify-content-center">
                <form className='bg bg-dark text-light m-3 p-5' style={{ borderRadius: "20px", width: "40%" }}>
                    <h2 className='text text-center mb-2'>LOGIN</h2>
                    <hr />
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" name="email" onChange={savedata} aria-describedby="emailHelp" />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" name="password" onChange={savedata} />
                    </div>

                    <div className='d-flex justify-content-center'>
                        <input type="button" onClick={checkAuth} value="Submit" className="btn btn-outline-danger" />
                    </div>
                    <div className="text text-center text-ligth mt-3">
                        <p>don't have account?<Link to="/register">Register here</Link></p>
                    </div>
                </form>
            </div>

        </>
    )
}

export default Login