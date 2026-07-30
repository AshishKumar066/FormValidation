import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const validUsers = [
    { email: 'ashish@gmail.com', password: 'ashish123' },
    { email: 'hana@gmail.com', password: 'hana123' },
    { email: 'arika@gmail.com', password: 'arika@gmail.com' }
    // as per the requirement add more users manually 😊
]

export default function Login() {

    const [email, setEmail] = useState("")
    const [password, setPassord] = useState("")
    const [emailWarning, setEmailWarning] = useState(false)
    const [passwordWarning, setPasswordWarning] = useState(false)

    const [incorrectEmail, setIncorrectEmail] = useState(false)
    const [incorrectPassword, setIncorrectPassword] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = (e) => {
        e.preventDefault()

        // Reset all cradentials ......
        setEmailWarning(false);
        setPasswordWarning(false);
        setIncorrectEmail(false);
        setIncorrectPassword(false);

        if (!email) {
            setEmailWarning(true)
        } else {
            setEmailWarning(false)
        }
        if (!password) {
            setPasswordWarning(true)
        } else {
            setPasswordWarning(false)
        }

        if (!email || !password) {
            return;
        }


        // -------------------------------------------------------------------------------


        // const user = validUsers.find((u) => u.email === email && u.password === password)
        const emailUser = validUsers.find((u) => u.email === email);
        const passwordUser = validUsers.find((u) => u.password === password);

        if (emailUser && passwordUser) {

            if (emailUser.password == password) {
                setIncorrectEmail(false)
                setIncorrectPassword(false)
                navigate('/Home')
            } else {
                setIncorrectEmail(true)
                setIncorrectPassword(true)
            }
        } else {
            if (!emailUser) {
                setIncorrectEmail(true)
            } else {
                setIncorrectEmail(false)
            }

            if (!passwordUser) {
                setIncorrectPassword(true)
            } else {
                setIncorrectPassword(false)
            }

        }

    }

    return (
        <div className='d-flex justify-content-center align-items-center'>
            <form className='bg-warning p-3 m-2 rounded'>
                <h4><div className="text-center">Login</div></h4>
                <div className="mb-3">
                    <label htmlFor="exampleInputEmail1" className="form-label">Email address</label>
                    <input type="email" className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" onChange={(e) => {
                        setEmail(e.target.value)
                        setEmailWarning(false)
                        setIncorrectEmail(false)
                    }} />

                    {/* For messege vales are put or not or wrong  */}
                    {incorrectEmail && <p className='text-danger'>Incorrect email</p>}
                    {emailWarning && <p className='text-danger'>Email is required</p>}

                </div>

                <div className="mb-3">
                    <label htmlFor="exampleInputPassword1" className="form-label">Password</label>
                    <input type="password" className="form-control" id="exampleInputPassword1" onChange={(e) => {
                        setPassord(e.target.value)
                        setPasswordWarning(false)
                        setIncorrectPassword(false)
                    }} />

                    {/* For messege vales are put or not or wrong */}
                    {incorrectPassword && <p className='text-danger'>Incorrect password</p>}
                    {passwordWarning && <p className='text-danger'>Password is required</p>}

                </div>
                <div className="text-center">
                    <button type="submit" className="btn btn-dark w-100" onClick={handleSubmit}>Submit</button></div>
            </form>
        </div>
    )
}

