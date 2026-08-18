import React from 'react'
import axios from "axios"
import { useEffect, useState } from "react"
import FeedbackDetails from './FeedbackDetails'


function Feedback() {
    const [feedbackData, setFeedbackData] = useState([])
    const URL = "http://localhost:4000/allFeedbacks"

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
        <FeedbackDetails feedbackArray={feedbackData} />
    )
}

export default Feedback