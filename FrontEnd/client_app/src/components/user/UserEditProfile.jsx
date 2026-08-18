
// import react from "react"
import axios from "axios"
import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom"
import UserHeader from "./UserHeader"
import Swal from 'sweetalert2'
import "../../css/user_edit_profile.css"

function UserEditProfile() {
  const URL = "http://localhost:4000/user/userProfile"
  const [user, setUser] = useState({})
  const EDIT_PROFILE_URL = "http://localhost:4000/user/userEditProfile"
  const navigate = useNavigate()
  const tokenEmail = localStorage.getItem("key")

  useEffect(() => {


    const fetchUserDetails = async () => {

      try {
        const params = { email: tokenEmail }
        const serverResponse = await axios.get(URL, { params })
        console.log(serverResponse)
        setUser(serverResponse.data.userObject)

      } catch (err) {
        console.log(err.message)
      }
    }
    if (!tokenEmail || tokenEmail == null) {
      navigate("/UserLogin")
    }
    else {
      fetchUserDetails()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])//useEffect close


  const fetchData = (e) => {

    setUser({ ...user, [e.target.name]: e.target.value })
    console.log(user)
  }

  const submitData = async (e) => {

    e.preventDefault()
    try {
      const params = { email: tokenEmail }
      const serverResponse = await axios.put(EDIT_PROFILE_URL, user, { params })
      console.log(serverResponse.data.updateStatus)
      const serverStatus = serverResponse.data.updateStatus//setting User profile detauls in user object
      if (serverStatus.acknowledged) {
        // alert("account updated successfully")
        Swal.fire("Profile Updated Successfully");
        navigate("/UserHome")
      }
    } catch (err) {
      console.log(err.message)
    }
  }
  return (

    <>


      <UserHeader />
      {/*} <div className="col d-flex card mx-auto" style={{ width: '20rem', backgroundColor: 'brown', marginTop: '100px', textAlign: 'center' }}>
        <form onSubmit={submitData}>

          <h4>Hello {user.userName}</h4>
          <img src={`http://localhost:4000/profilePics/${user.userPic}`} className="card-img-top" alt="..." style={{ width: '50%', height: '150px', margin: 'auto', borderRadius: '50%' }} />
         
          <div>
            <div className="card-body">
              <h5 className="card-title">
                Phone:
                <input className='form-control' type="text" name='phone' value={user.phone} onChange={fetchData} required />
              </h5>
              <p className="card-text">
                City:
                <input className='form-control' type="text" name='city' value={user.city} onChange={fetchData} required />
              </p>
              <p className="card-text">
                Address:
                <textarea className='form-control' name="userAddress" value={user.userAddress} onChange={fetchData} required></textarea>
              </p>

             
              <button type='submit' className='btn btn-warning'>Edit Profile</button>
            </div>
          </div>
        </form>
      </div> */}
      <div className="d-flex justify-content-center align-items-start flex-column flex-md-row min-vh-100">


        <div className="card edit-profile-card">
          <form onSubmit={submitData}>
            <div className='image-container'>

              <img src={`http://localhost:4000/profilePics/${user.userPic}`} className="edit-profile-card-img-top" alt="..." />
              {/* pic is a model name */}
            </div>
            <div className="card-body">

              <h3 style={{ color: 'white' }}>Hello, {user.userName}!</h3>
              <h6 className="card-text">
                <div className="input-group my-3 px-3">
                  <span className="input-group-text" id="basic-addon1">
                    <i className="fas fa-phone-alt"></i>
                  </span>
                  <input className='form-control form-control-lg' type="text" name='phone' value={user.phone} onChange={fetchData} required />
                </div>
              </h6>
              <h6 className="card-text">
                <div className="input-group my-3 px-3">
                  <span className="input-group-text" id="basic-addon1">
                    <i className="fas fa-map-marker-alt"></i>
                  </span>
                  <input className='form-control form-control-lg' type="text" name='city' value={user.city} onChange={fetchData} required />
                </div>
              </h6>
              <h6 className="card-text">
                <div className="input-group my-3 px-3">
                  <span className="input-group-text" id="basic-addon1">
                    <i className="fas fa-address-card"></i>
                  </span>
                  <textarea className='form-control form-control-lg' name="userAddress" value={user.userAddress} onChange={fetchData} required></textarea>
                </div>
              </h6>


              <button type='submit' className='btn btn-warning bg-gradient'>Edit Profile</button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}

export default UserEditProfile