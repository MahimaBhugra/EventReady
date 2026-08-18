
import React, { useState,useEffect } from 'react'
import "../../css/user_home.css"
import { useNavigate } from 'react-router-dom'
import axios from 'axios'
import { Link } from 'react-router-dom'
import UserHeader from './UserHeader'
import EventTemplate from "./EventTemplate"
import EventTemplateCards from './EventTemplateCards'
// import { useNavigate } from 'react-router-dom'

const UserHome = () => {
  const navigate = useNavigate()

  const tokenEmail = localStorage.getItem('key')  // key is same as in UserLogin component

  const URL = 'http://localhost:4000/user/displayTemplate'
   const URL2 = 'http://localhost:4000/user/userProfile'
const [user, setUser] = useState({}) 
  const [eventName, setEventName] = useState("")  // storing the object returned by server
  const [eventData, setEventData] = useState([]);
const [showCards,setShowCards]=useState(false)

  const displayTemplate = async () => {

    try {

      const params = {
        id: eventName
      }
      const serverResponse = await axios.get(URL, { params })
      console.log(serverResponse.data.templateData.items)
      setEventData(serverResponse.data.templateData.items)
      setShowCards(true)
      console.log(eventData);

    

    } catch (error) {

      console.log(error);

    }

  }

  const handleChange = (e) => {

    setEventName(e.target.value)
    setShowCards(false)

  }

  useEffect(() => {

    const fetchUserDetails = async () => {
      try {
        const params = { email: tokenEmail }  // params is pre-defined by axios  it is used with get
        const serverResponse = await axios.get(URL2, { params })
        console.log(serverResponse)
        setUser(serverResponse.data.userObject) // setting user profile details in user object
      }
      catch (err) {
        console.log(err.message)
      }
    }

    if (!tokenEmail || tokenEmail == null) {
      navigate('/UserLogin')
    }
    else {
      fetchUserDetails()
    }


  }, [])


  return (
    <>

      <UserHeader />
      <div className='container py-5 mt-5 custom-container'>
        <div className='text-center py-5 px-4 bg-light shadow rounded-4 user-home-select'>
          <h2 className="fw-bold mb-4 text-gradient">Plan Your Event</h2>

          <label htmlFor="eventCategory" className="form-label fw-semibold fs-5">Select Event Category</label>
          <select
            id="eventCategory"
            className="form-select form-select-lg mb-4 shadow-sm border-primary"
            value={eventName}
            onChange={handleChange}
          >
            <option value=''>-- Choose Event--</option>
            <option value='wedding'>💍 Wedding</option>
            <option value='puja'>🪔 Puja</option>
            <option value='fashion show'>💃Fashion Show</option>
            <option value='conference'>🖊️Conference</option>
            <option value='party'>🎉Party</option>
            <option value='camping'>⛺Camping</option>
            <option value='concert'>🎤Concert</option>

          </select>

          <button
            type='submit'
            onClick={displayTemplate}
            className="btn btn-lg px-5 mt-3"
            style={{
              background: 'linear-gradient(to right, #6010c2, #8a3ac8, #eb80be)',
              color: 'white',
              border: 'none',
              borderRadius: '50px',
              transition: 'transform 0.3s ease-in-out',
            }}
            onMouseOver={e => e.currentTarget.style.transform = 'scale(1.05)'}
            onMouseOut={e => e.currentTarget.style.transform = 'scale(1)'}
          >
            Show Templates
          </button>
             {showCards ? (
                      <div className="mt-5">
                        <EventTemplateCards EventNameSelect={eventName} />
                      </div>
                    ) : (
                      <p className="mt-5 text-muted">Please select a category to see available templates.</p>
                    )}
          
                    <div className="card mt-5 mx-auto p-3 shadow-lg border-0 rounded-4 user-home-card" style={{ maxWidth: '500px' }}>
                      <div className="text-center">
                        <img
                          src={`http://localhost:4000/profilePics/${user.userPic}`}
                          className="rounded-circle img-fluid profile-img-hover"
                          alt="User"
                          style={{ width: '130px', height: '130px', objectFit: 'cover', border: '4px solid #d8bfff', transition: 'transform 0.4s ease-in-out' }}
                        />
                      </div>
                      <div className="card-body text-center">
                        {/* <h4 className="fw-bold mb-1">👋 Hello, {user.userName}</h4> */}
                        <p className="text-muted mb-1">📞 Phone: {user.phone}</p>
                        <p className="text-muted mb-1">📍 City: {user.city}</p>
                        <p className="text-muted">🏠 Address: {user.userAddress}</p>
                      </div>
                    </div>
                  </div>
                </div>
     {/* {/* <div className='mt-5 text-center'>
        <select className="form-select" aria-label="Default select example" value={eventName} onChange={handleChange}>
          <option value="">Select Category</option>
          <option value="wedding">Wedding</option>
          <option value="conference">Conference</option>
          <option value="birthday">Birthday</option>
        </select>
        <button className="btn btn-primary mt-5" type="submit" onClick={displayTemplate} >Go</button>
      </div>
     { showCards && < EventTemplateCards EventNameSelect={eventName} />} */}
      {/* <EventTemplate EventArray={eventData} EventName={eventName} /> */}


      {/* <div className="col d-flex card mx-auto" style={{ width: '20rem', backgroundColor: 'brown', marginTop: '170px', textAlign: 'center' }}>
        <div>
        <h1>Hello {user.userName}</h1>
          <img src={`http://localhost:4000/profilePics/${user.userPic}`} className="card-img-top" alt="..." style={{ width: '50%', height: '150px', margin: 'auto', borderRadius: '50%' }} /> */}
      {/* pic is a model name */}
      {/* </div>
        <div>
          <div className="card-body">
            <h5 className="card-title">Phone: {user.phone}</h5>
            <p className="card-text">City: {user.city}</p>
            <p className="card-text">Address: {user.userAddress}</p>
          </div>
        </div>
      </div> */}


    </>
  )
}

export default UserHome



