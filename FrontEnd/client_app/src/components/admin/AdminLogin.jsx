import Header from "../common/Header.jsx"
import Footer from "../common/Footer.jsx"
import "../../css/custom_style.css"
import "../../css/login.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import axios from "axios"
import "../../css/admin_login.css"
import { ToastContainer, toast } from 'react-toastify';


function AdminLogin() {
    const navigate = useNavigate()
    const [loginData, setLoginData] = useState({ email: "", password: "" })
    const URL = "http://localhost:4000/admin/adminLogin"

    const fetchData = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value })
        console.log(loginData)
    }

    const submitData = async (e) => {

        e.preventDefault()
        // console.log(loginData)
        if (loginData.email === " ") {
            console.log("fill email")
            alert("Email Required")
            document.getElementById("email").focus()
            return
        }
        else if (loginData.password === "") {
            alert("Password Required")
            document.getElementById("password").focus()
            return
        }
        else {
            try {
                const serverResponse = await axios.post(URL, loginData)
                console.log(serverResponse)

                //built-in object in js implcit
                localStorage.setItem("key", serverResponse.data.token)
                if (serverResponse.data.status === 'Success') {
                    // alert(serverResponse.data.message)
                    // navigate("/AdminHome")
                    toast.success(serverResponse.data.message, {
                        onClose: () => {
                            navigate("/AdminHome");
                        },
                        autoClose: 2000 // Optional: sets toast duration in ms (default is 5000)
                    });

                }
                // else {
                //     alert(serverResponse.data.message)
                // }

            } catch (e) {
                console.log(e.message)
            }
        }




    }
    return (
        <>
            <Header />
            <div className="adminbg">
                <div className="main">


                    <form onSubmit={submitData}>

                        <div className="row d-flex align-items-center justify-content-center mt-5 mb-0">
                            <div className="col-4 p-2 formLogin">
                                <h3 style={{ fontFamily: "Times New Roman" }}>Admin Login</h3>


                                <div className="input-group mb-3 form-control-sm">
                                    <span className="input-group-text"><i className="fas fa-envelope"></i></span>
                                    <div className="form-floating">
                                        <input type="text" className="form-control" name="email" placeholder="Email" onChange={fetchData} />
                                        <label htmlFor="floatingInputGroup1">Email</label>
                                    </div>
                                </div>


                                <div className="input-group mb-3 form-control-sm">
                                    <span className="input-group-text"><i className="fas fa-key"></i></span>
                                    <div className="form-floating">
                                        <input type="text" className="form-control" name="password" placeholder="Password" onChange={fetchData} />
                                        <label htmlFor="floatingInputGroup1">Password</label>
                                    </div>
                                </div>

                                <div className="form-check">
                                    <input className="form-check-input input-sm" type="checkbox" value="" id="flexCheckDefault" name="remember" />
                                    <label className="form-check-label" for="flexCheckDefault">
                                        Remember me
                                    </label>
                                </div>
                                <div className="d-flex justify-content-end">
                                    <button type="submit" className="btn bg-warning" style={{ width: "100px" }}>Login</button>
                                </div>
                                <hr></hr>
                                <p style={{ textAlign: "center" }}>
                                    Forgot Password ?
                                </p>
                            </div>
                        </div>

                    </form>

                </div>
                <Footer />
            </div>


<ToastContainer/>
        </>
    )
}


export default AdminLogin