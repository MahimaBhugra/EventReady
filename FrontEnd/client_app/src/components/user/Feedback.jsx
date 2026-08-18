import { useState } from "react"
import "../../css/custom_style.css"
import "../../css/feedback.css"
import axios from "axios"
import Footer from "../common/Footer.jsx"
import UserHeader from "./UserHeader.jsx"
import "../../css/user_header.css"
function Feedback() {
    const email=localStorage.getItem("userEmail")
    const [feedbackData, setFeedbackData] = useState({ uname: "", email: email, rating: "", remark: "" })
    const URL = "http://localhost:4000/user/addFeedback"


    const fetchData = (e) => {
        setFeedbackData({ ...feedbackData, [e.target.name]: e.target.value })
        console.log(feedbackData)
    }

    // const submitData=(e)=>{
    //     e.preventDefault()
    //     console.log(feedbackData)
    // }
    const submitData = async (e) => {
        e.preventDefault()
        console.log(feedbackData);
        try {
            const serverResponse = await axios.post(URL, feedbackData)
            console.log(serverResponse)
            alert(serverResponse.data.message)
             setFeedbackData({
      uname: "", email: email, rating: "", remark: "" 
    });
        }
        catch (err) {
            console.log(err.message)
        }

    }
    return (
        <>
         <UserHeader />
          
               
                {/* <form onSubmit={submitData}>
                    <div className="row d-flex align-items-center justify-content-center mt-5 h-50">
                        <div className="col-4 p-2 mt-5 feedbackForm">
                            <div className="input-group mt-2">
                                <span className="input-group-text" id="basic-addon1"><i className="fas fa-user"></i></span>

                                <input type="text" className="form-control form-control-lg" placeholder="Username" name="uname" onChange={fetchData}
                                    aria-describedby="basic-addon1" />
                            </div>

                            <div className="input-group mb-3 mt-4">
                                <span className="input-group-text" id="basic-addon1"><i className="fas fa-envelope"></i></span>
                                <input type="email" className="form-control form-control-lg" placeholder="Email" name="email" onChange={fetchData}
                                    aria-describedby="basic-addon1" />
                            </div>
                           
                            



                            <div className="mb-3">
                                <label for="exampleFormControlTextarea1" className="form-label fs-5">Enter your Feedback</label>
                                <textarea className="form-control form-control-lg" id="exampleFormControlTextarea1" rows="3" name="remark" onChange={fetchData}></textarea>
                            </div>

                            <div className="text-center">
                                <button type="submit" className="btn btn-secondary">Submit</button>
                            </div>
                        </div>
                    </div>
                </form>*/}

<div className="main">
        <div className='container-fluid col d-flex justify-content-center align-items-center feedback-container' style={{ backgroundColor: 'gainsboro' }}>
          <div className='feedback-container1 p-3 mt-5 mb-2'>
            <h1 style={{ textAlign: 'center', paddingBottom: '10px', color: 'white' }}>Feedback</h1>

            <form onSubmit={submitData}>

              <div className="input-group my-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fa solid fa-user"></i>
                </span>
                <div className="form-floating">
                  <input type="text" className="form-control form-control-lg" name='uname' value={feedbackData.uname} onChange={fetchData} placeholder="Name" aria-label="Name" aria-describedby="basic-addon1" />
                  <label htmlFor="floatingInput">Name</label>
                </div>
              </div>
              <div className="input-group my-4">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fa solid fa-envelope"></i>
                </span>
                <div className="form-floating">
                  <input type="email" className="form-control form-control-lg" name='email' value={email} onChange={fetchData} placeholder="Email" aria-label="Email" aria-describedby="basic-addon1" readOnly/>
                  <label htmlFor="floatingInput">Email</label>
                </div>
              </div>
              <div className='mt-4 d-flex align-items-center'>
                {/* <h3 style={{ color: 'white', marginRight: '80px' }}>Rating</h3> */}
                <select className="form-select" aria-label="Default select example" value={feedbackData.rating} name='rating' onChange={fetchData} >
                  <option defaultValue=''>Select rating</option>
                  <option value="⭐">⭐</option>
                  <option value="⭐⭐">⭐⭐</option>
                  <option value="⭐⭐⭐">⭐⭐⭐</option>
                  <option value="⭐⭐⭐⭐">⭐⭐⭐⭐</option>
                  <option value="⭐⭐⭐⭐⭐">⭐⭐⭐⭐⭐</option>
                </select>
              </div>
              <div>
                <label htmlFor="exampleFormControlTextarea1" className="form-label fs-5 mt-3" style={{ color: 'white' }}><h3>Remark</h3></label>
                <textarea className="form-control form-control-lg" name='remark' value={feedbackData.remark} onChange={fetchData} id="exampleFormControlTextarea1" rows={3} />
              </div>
              <div className="text-center p-4 mt-3 mb-0">
                <button type="submit" className="btn btn-warning bg-gradient">Submit</button>
              </div>
            </form>
          </div>
        </div>
      </div>

            <Footer />
        </>
    )
}

export default Feedback