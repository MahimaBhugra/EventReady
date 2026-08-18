import React from 'react'
import axios from "axios"
import {useEffect,useState} from "react"
import {useNavigate} from "react-router-dom"
function BrowseMoreTemplates({EventName}) {

     const [cards, setCards] = useState([])
    const navigate=useNavigate()
      const URL = "http://localhost:4000/getEventDetails";
    
      useEffect(() => {
        fetchData()
      }, [])
      const fetchData = async () => {
    
        // const card_id = localStorage.getItem("event_key")
        // const params = {id: card_id}
    
        const response = await axios.get(URL)
        console.log("Template Cards :", response.data.Cards)
        setCards(response.data.Cards)
      }
      const viewClickedTemplate = (item) => {
        console.log("Selected card ID:", item._id)
        localStorage.setItem("card_Id", item._id) // store just that card's ID

        navigate('/checklist', { state: { id: item._id, Event_Name: item.name ,category:EventName} })
    }
    
    
      const uniqueCategoryCards = cards.filter((card, index, self) =>
        index === self.findIndex(c => c.category === card.category)
      )
  return (
   <>
     
      <div classNameName="d-flex flex-column " style={{ marginTop: '30px'}}>
        {
          uniqueCategoryCards.map((item) => {
            return (
            //   <div key={item._id} classNameName="card                                                                                                                                                                       custom-card" style={{ width: "18rem", margin: "20px" }}>
            //     <img src={`images/${item.category }.jpg`} classNameName="card-img-top" alt="..." />
            //     <div classNameName="card-body">
            //       <h5 classNameName="card-title">{item.category.toUpperCase()}</h5>
            //       <p classNameName="card-text">Some quick example text to build on the card title and make up the bulk of the card's content.</p>
            //       <button type="submit" classNameName="btn btn-warning">View Template</button>
            //     </div>
            //   </div>
            <div className="card" style={{width: "18rem"}}>
  <div className="card-body">
    <h5 className="card-title">{item.name}</h5>
    <p className="card-text">{item.description}</p>
    <button onClick={() => viewClickedTemplate(item)} className="btn btn-primary">Go somewhere</button>
  </div>
</div>
            )
          })}
      </div>

   
   </>
  )
}

export default BrowseMoreTemplates