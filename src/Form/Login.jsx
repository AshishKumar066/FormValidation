import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Login() {
    const [email, setEmail] = useState("")
    const [password, setPassord] = useState("")
    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        if (email === "john@gmail.com" && password === "john123") {
            navigate('/Home')
        } else {
            alert("Wrong Credential")
        }

    }

    return (
        <div className='d-flex justify-content-center align-items-center'>
            <form className='bg-warning p-3 m-2 rounded'>
                <h4><div className="text-center">Login</div></h4>
                <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e) => setEmail(e.target.value)} />
                </div>
                <div className="mb-3">
                    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                    <input type="password" className="form-control" id="exampleInputPassword1" onChange={(e) => setPassord(e.target.value)} />
                </div>
                <div className="text-center">
                    <button type="submit" className="btn btn-dark w-100" onClick={handleSubmit}>Submit</button></div>
            </form>
        </div>
    )
}

