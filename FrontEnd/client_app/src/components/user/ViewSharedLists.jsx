
import React, { useState } from "react";
import axios from "axios"
import UserHeader from "./UserHeader";
import { useNavigate } from "react-router-dom";

import "../../css/view_shared_lists.css"

const ViewSharedLists = () => {
  const [userEmail, setUserEmail] = useState("");
  const navigate = useNavigate()


  const handleInputChange = (e) => {
    setUserEmail(e.target.value); // updates state with input value
  };

  const handleSubmit = () => {
    // Do something with userEmail, e.g., send it to an API or console log
    // console.log("Submitted email:", userEmail);
    fetchUserCards()
  };

  const [customListCards, setCustomListCards] = useState([])





  const fetchUserCards = async () => {
    const params = {
      email: userEmail
    }
    try {
      // Passing userEmail as a query parameter
      const response = await axios.get('http://localhost:4000/user/getListCards', { params })
      console.log(response)
      setCustomListCards(response.data.Cards);
    } catch (error) {
      console.error("Failed to fetch items:", error);
    }
  };

  const userCustomization = async (item) => {
    navigate("/sharedList", { state: { eventName: item.eventName ,userEmail:userEmail} })

  }

  return (
    <>
      <UserHeader />
      {/* <div className="input-group flex-nowrap mt-5">
        <span className="input-group-text" id="addon-wrapping">@</span>
        <input
          type="email"
          className="form-control"
          placeholder="Email"
          aria-label="Email"
          value={userEmail}
          onChange={handleInputChange}
          aria-describedby="addon-wrapping"
        />
      </div>
      <button
        type="submit"
        className="btn btn-warning mt-5"
        onClick={handleSubmit}
      >
        Get Lists
      </button>

      <div className='d-flex justify-content-center mt-1'>
        {
          customListCards.map((item, index) => (
            <div className="card ms-5" style={{ width: "18rem", marginTop: "150px" }}>
              <div key={index} className="card-body">
                <h5 className="card-title">{item.eventName}</h5>
                <h6 className="card-subtitle mb-2 text-body-secondary">View your Custom List Here</h6>
                <p className="card-text">Explore our curated templates tailored for every occasion — from weddings to birthdays and everything in between. Simplify your planning with style and ease.</p>
                <button type='button' className='btn btn-warning' onClick={() => { userCustomization(item) }} >View Customized Lists</button>

              </div>
            </div>
          ))
        }
      </div> */}
      <div className="container mt-5 p-5">
        <div className="input-section text-center">
          <h2 className="mb-3">🔍 Search Shared Lists</h2>
          <p className="text-muted mb-4">Enter the email address to find your saved or shared planning lists.</p>
          <div className="input-group input-group-lg mb-3 mx-auto" style={{ maxWidth: "600px" }}>
            <span className="input-group-text">📧</span>
            <input
              type="email"
              className="form-control"
              placeholder="Enter your email"
              value={userEmail}
              onChange={handleInputChange}
            />
          </div>
          <button className="btn btn-lg btn-primary shadow-sm" onClick={handleSubmit}>
            Get My Lists
          </button>
        </div>

        {customListCards.length > 0 && (
          <div className="section-title text-center mt-5 mb-4">
            <h3>Your Shared Lists</h3>
            <p className="text-muted">Click on any list to view or manage its contents.</p>
          </div>
        )}

        <div className="row g-4 justify-content-center">
          {customListCards.map((item, index) => (
            <div className="col-md-4" key={index}>
              <div className="card custom-card h-100 shadow-sm bg-light border-0">
                <div className="card-body d-flex flex-column">
                  <div className="d-flex align-items-center mb-2">
                    {/* <FaListAlt className="me-2 text-warning" /> */}
                    <h5 className="card-title mb-0 text-primary custom-card-title">{item.eventName}</h5>
                  </div>
                  <span className="badge bg-gradient bg-success-subtle text-success-emphasis mb-3"> 📝 Event: {item.eventName}</span>
                  <p className="card-text text-dark">
                    This list includes gift ideas, guest plans, event themes, and curated items for <strong>{item.eventName}</strong>.
                  </p>
                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-2">
                      <small className="text-muted">
                        {/* <FaCalendarAlt className="me-1" /> */}
                        Last updated: Apr 28, 2025
                      </small>
                    </div>
                    <div className="text-center">
                      <button
                        className="btn btn-warning w-100 fw-bold"
                        onClick={() => userCustomization(item)}
                      >
                        View List
                         {/* <FaArrowRight className="ms-2" /> */}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>


    </>
  );
};

export default ViewSharedLists;
