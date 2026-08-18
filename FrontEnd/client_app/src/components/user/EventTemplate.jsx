import React, { useEffect, useState } from 'react';
// import '../../css/event_template.css'
// import "../../css/event_template.css"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { useLocation } from 'react-router-dom';


const EventTemplate = () => {

    const location = useLocation();
    const { EventArray, eventName } = location.state || {}; 

    const [isReady, setIsReady] = useState(false);

    const [addedItems, setAddedItems] = useState([]);

    const navigate = useNavigate()

    const URL = "http://localhost:4000/user/userCustomization"
    // const [itemData, setItemData] = useState({

    //     userEmail: "",
    //     itemName:"",
    //     templateName:"",
    //     image : "",
    //     itemLink:"",
    //     status : "",
    //     userName:""

    // })


    const userEmail = localStorage.getItem("userEmail");
    const userName = localStorage.getItem("userName");

    const AddItem = async (item) => {
        // alert("Item Added")

        const customizationData = {
            userEmail, // Replace with real user email
            itemName: item.name,
            templateName: eventName,
            itemImage: item.image,
            itemLink: item.itemLink,
            status: "pending",
            userName,
        };

        try {
            const response = await axios.post(URL, customizationData);
            setAddedItems((prev) => [...prev, item.name]);


            // localStorage.setItem("AddedItems", addedItems)
            console.log(response);
            // const updatedItems = [...addedItems, item.name];
            // setAddedItems(updatedItems);
            // localStorage.setItem("AddedItems", JSON.stringify(updatedItems)); 
        }
        catch (error) {
            console.log("Error: ", error.message)
        }

    }


    useEffect(() => {
        if (EventArray && EventArray.length > 0) {
            // Simulate processing/render completion delay if needed
            const timer = setTimeout(() => {
                setIsReady(true);
            }, 100); // Optional delay
            // const storedItems = localStorage.getItem("AddedItems");
            // setAddedItems(storedItems);

            // localStorage.removeItem("AddedItems")

            return () => clearTimeout(timer);
        }
    }, [EventArray]);

    // Don’t render anything until data is ready
    if (!isReady) {
        // return null;
        return (
            <div className="loading-screen d-flex justify-content-center align-items-center">
                <div className="spinner"></div>
            </div>
        );
    }

    return (
        <>
            <div className='container wed-container rounded mt-5'>
                <div className='row justify-content-center wed-checklist'>
                    <div className="col-12 col-md-10">
                        <h2 className='text-center mt-3' style={{ color: 'black' }}>Wedding Checklist</h2>
                        <div className="table-responsive mt-2">
                            <table className='table wed-table mt-3'>
                                <thead className='wed-table-heading'>
                                    <tr>
                                        <th>Item Name</th>
                                        <th>Image</th>
                                        <th>Item Link</th>
                                        <th>Add Items</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {
                                        EventArray.map((item, index) => {
                                            return (
                                                <tr key={index} className='wed-table-data'>
                                                    <td className='item-name'>{item.name}</td>
                                                    <td className='item-image'><img src={`http://localhost:4000/uploads/${item.image}`} alt={item.name} className='img-fluid' /></td>
                                                    <td className='item-link'><a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Link </a></td>
                                                    {/* <td className='item-btn'><button type='submit' className='btn btn-warning' onClick={()=>AddItem(item)}>Add</button></td> */}

                                                    <td className='item-btn'>
                                                        {
                                                            addedItems.includes(item.name) ? (
                                                                <span style={{ color: 'green', fontSize: '20px' }}>✅</span>
                                                            ) : (
                                                                <button type='button' className='btn btn-warning' onClick={() => AddItem(item)}>
                                                                    Add
                                                                </button>
                                                            )
                                                        }
                                                    </td>
                                                </tr>


                                            )
                                        })
                                    }
                                </tbody>
                            </table>
                            <button type='button' className='btn btn-warning' onClick={() => navigate("/userCustomization")}>
                                Customized Lists
                            </button>
                        </div>
                    </div>
                </div>

            </div>
        </>
    )
}

export default EventTemplate


{/* <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>2</div>
                        <div className='items d-flex align-items-center'>Wedding Dress</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div>

                    <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>4</div>
                        <div className='items d-flex align-items-center'>Music</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div>

                    <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>5</div>
                        <div className='items d-flex align-items-center'>Catering</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div>

                    <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>6</div>
                        <div className='items d-flex align-items-center'>Invite Sent</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div>

                    <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>7</div>
                        <div className='items d-flex align-items-center'>Wedding Bands</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div>

                    <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>8</div>
                        <div className='items d-flex align-items-center'>Envelopes</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div>

                    <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>9</div>
                        <div className='items d-flex align-items-center'>Envelopes</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div>
                    <div className='checklist-container d-flex justify-content-center'>
                        <div className='nums d-flex justify-content-center align-items-center'>10</div>
                        <div className='items d-flex align-items-center'>Envelopes</div>
                        <div className='checkboxes d-flex justify-content-center align-items-center'>
                            <div>
                                <input className="form-check-input" type="checkbox" id="checkboxNoLabel" defaultValue aria-label="..." />
                            </div>
                        </div>
                    </div> */}