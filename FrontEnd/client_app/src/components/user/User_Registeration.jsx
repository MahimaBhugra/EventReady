import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../common/Footer.jsx";
import Header from "../common/Header.jsx";
import "../../css/user_registeration.css"
import Swal from 'sweetalert2'
function User_Registeration() {
    const navigate = useNavigate();
    const URL = "http://localhost:4000/user/userRegisteration";


    const validateInput = (name, value) => {
        //const regEx=
        switch (name) {
          case 'userName':
          case 'city':
            if (/[^A-Za-z\s]/.test(value)) {
           Swal.fire(name.charAt(0).toUpperCase()+name.slice(1,4)+name.charAt(4).toLowerCase()+name.slice(5)+" Must contains only alphabets")
    
          //alert("Name must contain alphabets")
              return null;
            }
            return value;
    
          case 'phone':
            if (/[^0-9]/.test(value)) {
              Swal.fire("Phone must contain only digits.");
              return null;
            }
            if (value.length > 10) {
              Swal.fire("Phone must be at most 10 digits.");
              return null;
            }
            return value;
    
        //   case 'age':
        //     if (/[^0-9]/.test(value)) {
        //       alert("Age must contain only digits.");
        //       return null;
        //     }
        //     if (value.length > 2) {
        //       alert("Age must be at most 2 digits.");
        //       return null;
        //     }
        //     return value;
    
          case 'userAddress':
            return value;
    
          default:
            return value;
        }
      };
    
    //   const fetchData = (e) => {
    //     const { name, value } = e.target;
    //     const validatedValue = validateInput(name, value);
    //     if (validatedValue !== null) {
    //       setFormData({ ...formData, [name]: validatedValue });
    //     }
    //   };

    const [registerationData, setRegisterationData] = useState({
        userName: "",
        userPass: "",
        phone: "",
        userEmail: "",
        city: "",
        Gender: "",
        userAddress: "",
    });

    const [userPic, setUserPic] = useState(null);

    const fetchData = (e) => {
        const { name, value, type, files } = e.target;
        const validatedValue = validateInput(name, value);
        if (type === "file") {
            setUserPic(files[0]); // Store file object in state
        } else {
            if(validatedValue!=null)
                setRegisterationData({ ...registerationData, [name]: validatedValue });
        }
    };

    const submitData = async (e) => {
        e.preventDefault();

        // Creating FormData object
        const formData = new FormData();
        formData.append("userName", registerationData.userName);
        formData.append("userPass", registerationData.userPass);
        formData.append("phone", registerationData.phone);
        formData.append("userEmail", registerationData.userEmail);
        formData.append("city", registerationData.city);
        formData.append("Gender", registerationData.Gender);
        formData.append("userAddress", registerationData.userAddress);

        if (userPic) {
            formData.append("userPic", userPic);
        }

        // Debugging: Check if data is being appended correctly
        for (let pair of formData.entries()) {
            console.log(pair[0] + ": ", pair[1]);
        }

        try {
            const response = await axios.post(URL, formData);

            console.log(response);
            Swal.fire("Registration successful!");

          


            // Reset form fields
            setRegisterationData({
                userName: "",
                userPass: "",
                phone: "",
                userEmail: "",
                city: "",
                Gender: "",
                userAddress: "",
            });
            setUserPic(null);

            setTimeout(() => {
                navigate("/UserLogin");
              }, 5000); // 100ms is usually enough
        } catch (err) {
            console.error("Error:", err.message);
            Swal.fire("Registration failed! Please try again.");
        }
    };

    return (
        <>

            {/* <Header />
            <div className="main register-page">

                <div className="registerationPhoto">

                </div>



                <div className="container-fluid col d-flex justify-content-center align-items-center user-registration-container1" >
                    <div className='user-registration-container2 col-md-12 p-4 '>
                        <h2 style={{ textAlign: 'center', paddingBottom: '10px', color: 'black' }}>User Registration</h2>

                        <form onSubmit={submitData}>

                            <div className="input-group mt-0 px-3 rounded">
                                <span className="input-group-text" style={{ backgroundColor: "rgb(242, 217, 116)" }} id="basic-addon1">
                                    <i className="fas fa-user"></i>
                                </span>
                                <input type="text" className="form-control form-control-lg" name='userName' value={registerationData.userName} onChange={fetchData} placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
                            </div>


                            <div className="input-group mt-1 px-3 rounded">
                                <span className="input-group-text" style={{ backgroundColor: "rgb(242, 217, 116)" }} id="basic-addon1">
                                    <i className="fas fa-envelope"></i>
                                </span>
                                <input type="email" className="form-control form-control-lg" name='userEmail' value={registerationData.userEmail} onChange={fetchData} placeholder="Email" aria-label="email" aria-describedby="basic-addon1" />
                            </div> */}

                            {/* Password input  */}
                            {/* <div className="input-group mt-1 px-3 rounded">
                                <span className="input-group-text" style={{ backgroundColor: "rgb(242, 217, 116)" }} id="basic-addon1">
                                    <i className="fas fa-lock"></i>
                                </span>
                                <input type="password" className="form-control form-control-lg" name='userPass' value={registerationData.userPass} onChange={fetchData} placeholder="Password" aria-label="Userpass" aria-describedby="basic-addon1" />
                            </div> */}

                            {/* Phone input  */}
                            {/* <div className="input-group mt-1 px-3 rounded">
                                <span className="input-group-text" style={{ backgroundColor: "rgb(242, 217, 116)" }} id="basic-addon1">
                                    <i className="fas fa-phone-alt"></i>
                                </span>
                                <input type="phone" className="form-control form-control-lg" name='phone' value={registerationData.phone} onChange={fetchData} placeholder="Phone" aria-label="phone" aria-describedby="basic-addon1" />
                            </div> */}



                            {/* <div className="d-flex justify-content-evenly">
                                <label>Gender:</label>
                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="Gender" value="Male" onChange={fetchData} checked={registerationData.Gender === "Male"} />
                                    <label className="form-check-label">Male</label>
                                </div>

                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="Gender" value="Female" onChange={fetchData} checked={registerationData.Gender === "Female"} />
                                    <label className="form-check-label">Female</label>
                                </div>

                                <div className="form-check">
                                    <input className="form-check-input" type="radio" name="Gender" value="Other" onChange={fetchData} checked={registerationData.Gender === "Other"} />
                                    <label className="form-check-label">Other</label>
                                </div>
                            </div> */}





                            {/* City dropdown */}
                            {/* <div className="input-group my-3 px-3 rounded">
                                <span className="input-group-text" style={{ backgroundColor: "rgb(242, 217, 116)" }} id="basic-addon1">
                                    <i className="fas fa-map-marker-alt"></i>
                                </span>
                                <select className="form-select py-3" name="city" value={registerationData.city} onChange={fetchData} placeholder="City" id="floatingSelect" aria-label="Floating label select example">
                                    <option defaultValue={"Select City"}>Select Your City</option>
                                    <option value="lucknow">Lucknow</option>
                                    <option value="delhi">Delhi</option>
                                    <option value="varanasi">Varanasi</option>
                                    <option value="kanpur">Kanpur</option>
                                </select>
                            </div> */}

                            {/* Address input */}
                            {/* <div className="input-group my-3 px-3 rounded">
                                <span className="input-group-text" style={{ backgroundColor: "rgb(242, 217, 116)" }} id="basic-addon1">
                                    <i className="fas fa-address-card"></i>
                                </span>
                                <textarea type="address" className="form-control form-control-lg" name='userAddress' value={registerationData.userAddressddress} onChange={fetchData} placeholder="Address" aria-label="Useraddress" aria-describedby="basic-addon1" />
                            </div> */}
                            {/* 
                <div className="form-floating my-3 px-3">
                <span>
                  <i className="fas fa-address-card"></i>
                </span>
                <textarea className="form-control" placeholder="Leave a comment here" id="floatingTextarea2" style={{ height: 100 }} defaultValue={""} />
                <label htmlFor="floatingTextarea2">Address</label>
              </div>  */}

                            {/* File input */}
                            {/* <div className="d-flex my-3 px-3  rounded">
                                <div style={{ width: '300px', backgroundColor: 'white', color: 'black', borderRadius: '5px', padding: '5px', textAlign: 'center', marginRight: '15px' }}>Profile Pic</div> */}
                                {/* <label htmlFor="formFile" className="form-label">Default file input example</label> */}
                                {/* <input className="form-control" type="file" name="userPic" onChange={fetchData} id="formFile" />
                            </div> */}


                            {/* Submit button */}
                            {/* <div className="text-center">
                                <button type="submit" className="btn bg-gradient" style={{ backgroundColor: "rgb(242, 217, 116)", width: "100%" }}>SignUp</button>
                            </div>






                        </form>

                    </div>
                </div>
            </div>


            <Footer /> */}
            <Header/>
 <div className="main">
        <div className="container-fluid col d-flex justify-content-center align-items-center user-registration-container1" style={{ backgroundColor: 'gainsboro' }}>
          <div className='user-registration-container2 col-md-6 p-4 mt-2'>
            <h2 style={{ textAlign: 'center', paddingBottom: '10px', color: 'white' }}>User Registration</h2>
            <form onSubmit={submitData}>

              {/* Username input */}
              <div className="input-group my-3 px-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fas fa-user"></i>
                </span>
                <input type="text" className="form-control form-control-lg" name='userName' value={registerationData.userName} onChange={fetchData} placeholder="Username" aria-label="Username" aria-describedby="basic-addon1" />
              </div>

              {/* Email input */}
              <div className="input-group my-3 px-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fas fa-envelope"></i>
                </span>
                <input type="email" className="form-control form-control-lg" name='userEmail' value={registerationData.userEmail} onChange={fetchData} placeholder="Email" aria-label="Username" aria-describedby="basic-addon1" />
              </div>

              {/* Password input */}
              <div className="input-group my-3 px-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fas fa-lock"></i>
                </span>
                <input type="password" className="form-control form-control-lg" name='userPass' value={registerationData.userPass} onChange={fetchData} placeholder="Password" aria-label="Userpass" aria-describedby="basic-addon1" />
              </div>

              {/* Phone input */}
              <div className="input-group my-3 px-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fas fa-phone-alt"></i>
                </span>
                <input type="phone" className="form-control form-control-lg" name='phone' value={registerationData.phone} onChange={fetchData} placeholder="Phone" aria-label="Userphone" aria-describedby="basic-addon1" />
              </div>

              {/* Gender radio buttons */}
              <div className='d-flex  my-3 px-3'>
                <div style={{ width: '80px', backgroundColor: 'white', color: 'black', borderRadius: '5px', padding: '5px', textAlign: 'center', marginRight: '15px' }}>Gender</div>
                <div className='my-1' style={{ color: 'white' }}>
                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" name="Gender" id="male" value="male" checked={registerationData.Gender === "male"} onChange={fetchData} />
                    <label className="form-check-label" htmlFor="male">Male</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" name="Gender" id="female" value="female" checked={registerationData.Gender === "female"} onChange={fetchData} />
                    <label className="form-check-label" htmlFor="female">Female</label>
                  </div>
                  <div className="form-check form-check-inline">
                    <input className="form-check-input" type="radio" name="Gender" id="other" value="other" checked={registerationData.Gender === "other"} onChange={fetchData} />
                    <label className="form-check-label" htmlFor="other">Other</label>
                  </div>
                </div>
              </div>

              {/* City dropdown */}
              {/* <div className="input-group my-3 px-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fas fa-map-marker-alt"></i>
                </span>
                <select className="form-select py-3" name="city" value={registerationData.city} onChange={fetchData} placeholder="City" id="floatingSelect" aria-label="Floating label select example">
                  <option defaultValue={"Select City"}>Select Your City</option>
                  <option value="lucknow">Lucknow</option>
                  <option value="delhi">Delhi</option>
                  <option value="varanasi">Varanasi</option>
                  <option value="kanpur">Kanpur</option>
                </select> */}
                {/* <label htmlFor="floatingSelect">Works with selects</label> */}
               <div className="input-group my-3 px-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fas fa-city"></i>
                </span>
                <input type="text" className="form-control form-control-lg" name='city' value={registerationData.city} onChange={fetchData} placeholder="City" aria-label="Userphone" aria-describedby="basic-addon1" />
              </div>
             

              {/* Address input */}
              <div className="input-group my-3 px-3">
                <span className="input-group-text" id="basic-addon1">
                  <i className="fas fa-address-card"></i>
                </span>
                <textarea type="address" className="form-control form-control-lg" name='userAddress' value={registerationData.userAddress} onChange={fetchData} placeholder="Address" aria-label="Useraddress" aria-describedby="basic-addon1" />
              </div>

              {/* File input*/}
              <div className="d-flex my-3 px-3">
                <div style={{ width: '150px', backgroundColor: 'white', color: 'black', borderRadius: '5px', padding: '5px', textAlign: 'center', marginRight: '15px' }}>Profile Pic</div>

                <input className="form-control" type="file" name="userPic" onChange={fetchData} id="formFile" />
              </div>


              {/* Submit button */}
              <div className="text-center">
                <button type="submit" className="btn btn-warning bg-gradient">SignUp</button>
              </div>
            </form>
          </div>
        </div>
      </div>

      <Footer />

        </>
    );
}

export default User_Registeration;
