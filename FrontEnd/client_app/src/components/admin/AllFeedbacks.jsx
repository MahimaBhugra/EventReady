import React from 'react'
import AdminHeader from "./AdminHeader"
import { useState,useEffect } from 'react'
import axios from 'axios'
import FeedbackDetails from "./FeedbackDetails"

function AllFeedbacks() {
    
    
    const [feedbackData, setFeedbackData] = useState([])
      const URL = "http://localhost:4000/admin/allFeedbacks"

      useEffect(() => {
          fetchFeedbacks()
  
  
      }, [])
  
      const fetchFeedbacks = async () => {
          try {
  
              const serverResponse = await axios.get(URL)
              console.log(serverResponse)
              setFeedbackData(serverResponse.data.Feedbacks)
          }
          catch (err) {
              console.log(err.message)
          }
      }
  
      return (
          <>
             <AdminHeader/>
  
           <FeedbackDetails feedbackArray={feedbackData}/>
          </>
      )
}

export default AllFeedbacks