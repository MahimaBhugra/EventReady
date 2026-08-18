/* eslint-disable no-unused-vars */
import React, { useState, useEffect } from 'react'
import axios from "axios"
import { useNavigate } from "react-router-dom"
import "../../css/eventtemplatecards.css"

const EventTemplateCards = ({ EventNameSelect }) => {
    // const eventName = EventName
    console.log("event name select is :", EventNameSelect)
    const navigate = useNavigate()
    // console.log(EventName)
    const [cards, setCards] = useState([])
    const [eventData, setEventData] = useState([]);
    const URL = "http://localhost:4000/user/showTemplateCards"

    useEffect(() => {
        fetchData()
    },[EventNameSelect])

    // const viewClickedTemplate = () => {
    //     navigate("/eventTemplates", {
    //         state: {
    //             EventArray: eventData,
    //             eventName:EventName
    //         }
    //     })
    // }
    const viewClickedTemplate = (item) => {
        console.log("Selected card ID:", item._id)
        localStorage.setItem("card_Id", item._id) // store just that card's ID

        navigate('/checklist', { state: { id: item._id, Event_Name: item.name ,category:EventNameSelect} })
    }


    const fetchData = async () => {

        // const card_id = localStorage.getItem("event_key")
        const params = { category: EventNameSelect }

        const response = await axios.get(URL, { params })
        console.log("got response")
        console.log(response)
        console.log("Template Cards :", response.data.Cards.items)
        setEventData(response.data.Cards.items)
        setCards(response.data.Cards)
    }


    return (
        <>
            {/* <h1>{eventName}</h1> */}
            {/* <div className="d-flex flex-wrap justify-content-center" style={{ marginTop: '30px', marginLeft: '45px' }}>
                {
                    cards.map((item,index) => {
                        return (
                            <div  key={index} className="card text-bg-dark my-4 home-cards rounded-3" >
                                <img src={item.image} className='img-fluid rounded-3 card-img' alt="" />
                                <div className="card-img-overlay d-flex flex-column justify-content-center align-items-center">
                                    <h5 className="card-title card-name" >{item.name}</h5>
                                  
                                    <button className="btn card-btn btn-light mt-1" onClick={() => viewClickedTemplate(item)}>View Template</button>

                                </div>
                            </div>
                        )
                    })}
            </div> */}
              <div className="d-flex flex-wrap justify-content-center" style={{ marginTop: '30px'}}>
        {
          cards.map((item) => {
            return (
              <div key={item._id} className="card" style={{ width: "18rem", margin: "20px" }}>
                <img src={`images/${item.name.replace(/\s+/g, "").toLowerCase() }.jpg`} className="card-img-top" alt="..." />
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title">{item.name.toUpperCase()}</h5>
                  <p className="card-text">{item.description}</p>
                  <button type="submit" className="btn btn-warning mt-auto align-self-start w-100" onClick={() => viewClickedTemplate(item)}>View Template</button>
                </div>
              </div>
            )
          })}
      </div>
           

        </>
    )
}

export default EventTemplateCards