import React from 'react'
import { useEffect, useState } from "react"
import axios from "axios"
import UserHeader from './UserHeader'
import { useNavigate } from "react-router-dom"
// import "../../css/view_shared_lists.css"
import Swal from 'sweetalert2/dist/sweetalert2.js'
import "../../css/my_lists.css"
function Mylists() {
    const navigate = useNavigate()
    const [customListCards, setCustomListCards] = useState([])
    useEffect(() => {

        fetchUserCards()
    }, []);

    const fetchUserCards = async () => {
        const userEmail = localStorage.getItem("userEmail")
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
        navigate("/userCustomization", { state: { eventName: item.eventName } })

    }
    const removeChecklist =(id, eventname) => {
        Swal.fire({
            title: "Are you sure?",
            text: "You won't be able to revert this!",
            icon: "warning",
            showCancelButton: true,
            confirmButtonColor: "#3085d6",
            cancelButtonColor: "#d33",
            confirmButtonText: "Yes, delete it!"
        }).then(async(result) => {
            if (result.isConfirmed) {
                const params = {
                    deleteid: id,
                    eventname: eventname
                }
                try {
                    await axios.delete('http://localhost:4000/user/deleteUserChecklist', { params })
                    console.log("checklist deleted successfully")
                    setCustomListCards((customListCards) => customListCards.filter(item => item._id !== id));

                } catch (error) {
                    console.error("Failed to delete item:", error.message);
                }
            }
        });


    }

    return (
        <>
            <UserHeader />

            <div className="container mt-5 p-5">
                <div className="row g-4 justify-content-center">
                    {customListCards.map((item, index) => (
                        <div key={index} className="col-md-4 mb-5">
                            <div className="card fancy-card event-card shadow-lg border-0 h-100">
                                <div className="card-header bg-gradient d-flex align-items-center">
                                    <i className="bi bi-stars me-2"></i>
                                    <h5 className="card-title mb-0">{item.eventName}</h5>
                                    <button
                                        style={{ border: 'none', outline: 'none', marginLeft: "auto" }}
                                        type="submit"
                                        onClick={() => removeChecklist(item._id, item.eventName)}

                                    >
                                        <i className="fas fa-trash"></i>
                                    </button>
                                </div>
                                <div className="card-body d-flex flex-column">
                                    <p className="card-text mb-4 text-muted">
                                        Discover beautifully crafted templates tailored for every event — from weddings to birthdays.
                                    </p>
                                    <button
                                        className='btn viewlist-btn w-100 fw-bold text-white'
                                        onClick={() => userCustomization(item)}
                                    >
                                        <i className="bi bi-eye-fill me-2"></i>
                                        View Custom List
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Mylists