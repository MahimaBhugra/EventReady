import Header from "../common/Header.jsx"
import Footer from "../common/Footer.jsx"
import "../../css/custom_style.css"
import "../../css/login.css"
import axios from "axios"
import Swal from 'sweetalert2'

import { useState } from "react"
import { useNavigate } from "react-router-dom"


function UserLogin() {


    const navigate = useNavigate()
    const [loginData, setLoginData] = useState({ userEmail: "", userPass: "" })

    const URL = "http://localhost:4000/user/userLogin"


    const fetchData = (e) => {
        setLoginData({ ...loginData, [e.target.name]: e.target.value })
        console.log(loginData)
    }

    const submitData = async (e) => {

        e.preventDefault()
        //validation code for mandatory fields
        if (loginData.userEmail === "") {
           
            alert("Email Required")
            document.getElementById("userEmail").focus()
            return
        }
        else if (loginData.userPass === "") {
            alert("Password Required")
            document.getElementById("userPass").focus()
            return
        }
        else {
            try {
                const serverResponse = await axios.post(URL, loginData)
                console.log(serverResponse)
                localStorage.setItem("key", serverResponse.data.token)//binds the email with the key(key:email)

                // navigate("/UserHome")
                //built-in object in js implcit
                // localStorage.setItem("key", serverResponse.data.token)
                if (serverResponse.data.status === 'Success') {

                    localStorage.setItem("userEmail", loginData.userEmail);
                    const eventId = localStorage.getItem('event_key');
                    console.log("event id:", eventId)
                    
                    if(eventId !== null){
                        localStorage.removeItem('event_key') // optional: clear after using
                        // navigate('/viewCustomEvent', {state: {event_id: eventId}})
                        navigate('/Userhome')
                    }
                    else{
                        navigate('/Userhome')
                    }
                   
                }
                else {
                    alert(serverResponse.data.message)
                    
                }

            } catch (e) {
                console.log(e.message)
            }
        }




    }
    return (

        <>
            <Header />
            {/* <div className="login-page"> */}
                <div className="main login-page">

                    <form onSubmit={submitData}>

                        <div className="d-flex align-items-center justify-content-center mt-5 rounded">
                            <div className="row col-md-4 p-2 form-login rounded" >

                                <h3 className="login-heading">Login</h3>
                                <hr />


                                <div className="input-group mb-3">
                                    <span className="input-group-text"><i className="fas fa-envelope"></i></span>
                                    <div className="form-floating">
                                        <input type="text" className="form-control" name="userEmail" id="userEmail" placeholder="Email" onChange={fetchData} value={loginData.userEmail} />
                                        <label htmlFor="floatingInputGroup1">Email</label>
                                    </div>
                                </div>


                                <div className="input-group mb-3">
                                    <span className="input-group-text"><i className="fas fa-key"></i></span>
                                    <div className="form-floating">
                                        <input type="password" className="form-control" name="userPass" id="userPass" placeholder="Password" onChange={fetchData} value={loginData.userPass} />
                                        <label htmlFor="floatingInputGroup1">Password</label>
                                    </div>
                                </div>

                                



                                <div className="d-flex justify-content-end">
                                    <button type="submit" className="btn bg-warning" style={{ width: "100px" }}>Login</button>
                                </div>
                                <hr />

                                <div className="text-center" style={{color:"white"}}>
                                    Don't have an account? <a href="/User_Registeration">Register</a>
                                </div>
                            </div>

                        </div>



                    </form>

                </div>
                <Footer />
            {/* </div> */}

        </>
    )
}

export default UserLogin