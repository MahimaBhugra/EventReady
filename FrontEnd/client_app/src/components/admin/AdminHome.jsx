
import '../../css/template_cards.css'
import Swal from 'sweetalert2'
import { useNavigate } from "react-router-dom"
import { useState, useEffect } from 'react'
import axios from 'axios'
// import "../../css/eventtemplatecards.css"
import "../../css/admin_cards.css"
import AdminHeader from './AdminHeader'

function TemplateCards() {
  const navigate = useNavigate()



  const [cards, setCards] = useState([])

  const URL = "http://localhost:4000/getEventDetails";

  useEffect(() => {
    fetchData()
  }, [])
  const fetchData = async () => {

    const response = await axios.get(URL)
    console.log("Template Cards :", response.data.Cards)
    setCards(response.data.Cards)
  }
  const ViewTemplate = (item) => {

    Swal.fire({
      title: "Please Log in to Continue",

    });
    localStorage.setItem("event_key", item._id)

    navigate("/UserLogin")
  }

  const uniqueCategoryCards = cards.filter((card, index, self) =>
    index === self.findIndex(c => c.name === card.name)
  )
  return (
    <>
      <AdminHeader />
      <h1 className="template-heading text-center mt-5">My Templates</h1>
      <div className="d-flex flex-wrap justify-content-center" style={{ marginTop: '30px' }}>
        {
          uniqueCategoryCards.map((item) => {
          
            return (
              // <div key={item._id} className="card                                                                                                                                                                       custom-card" style={{ width: "18rem", margin: "20px" }}>
              //   <img src={`images/${item.category.replace(/\s+/g, "").toLowerCase() }.jpg`} className="card-img-top" alt="..." />
              //   <div className="card-body d-flex flex-column">
              //     <h5 className="card-title">{item.category.toUpperCase()}</h5>
              //     <p className="card-text">{item.description}</p>
              //     <button type="submit" className="btn btn-warning mt-auto align-self-start w-100" onClick={viewClickedTemplate}>View Template</button>
              //   </div>
              // </div>
              
              <div className="card image-overlay-card" style={{ margin: "15px 15px" }}>
               
                <img src={`images/${item.name.replace(/\s+/g, "").toLowerCase()}.jpg`} className="card-img-top" alt="..." /> <div className="overlay-text">
                
                  <h5>{item.name}</h5>
                  <p>Category: {item.category}</p>
                </div>
              </div>

            )
          })}
      </div>


    </>
  )
}

export default TemplateCards
