import React from 'react'
import axios from 'axios';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Register = () => {

    const navigate = useNavigate();

    const [user, setUser] = useState({
        email: "",
        password: "",
        phone: null
    });

    const savedata = (e) => {
        const k = e.target.name;
        const val = e.target.value;
        setUser({ ...user, [k]: val });
        console.log(user);
    }

    const addData = async (params) => {
        try {
            const res = await axios.post("http://localhost:3000/userapi/register", user)
            alert("Registered Successfully");
            navigate("/");
        } catch (e) {
            console.log("register error : " + e);

        }
    }


    return (
        <>
            <div className="container d-flex justify-content-center">
                <form className='bg bg-dark text-light m-3 p-5' style={{ borderRadius: "20px", width: "40%" }}>
                    <h2 className='text text-center mb-2'>Register</h2>
                    <hr />
                    <div className="mb-3">
                        <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                        <input type="email" className="form-control" name="email" onChange={savedata} aria-describedby="emailHelp" />
                    </div>
                    <div className="mb-3">
                        <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                        <input type="password" className="form-control" name="password" onChange={savedata} />
                    </div>
                    <div className="mb-4">
                        <label htmlFor="exampleInputPhone1" className="form-label">Phone</label>
                        <input type="Number" className="form-control" name="phone" onChange={savedata} />
                    </div>
                    <div className='d-flex justify-content-center'>
                        <input type="button" value="Register" onClick={addData} className="btn btn-outline-success" />
                    </div>
                    <div className="text text-center text-ligth mt-3">
                        <p>Already have an account?<Link to="/">login here</Link></p>
                    </div>
                </form>
            </div>

        </>
    )
}

export default Register