import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserHeader from "./UserHeader"
import { useLocation } from "react-router-dom"
// import { useNavigate } from 'react-router-dom';
import html2pdf from 'html2pdf.js';




const UserCustomization = () => {
    // const navigate=useNavigate()
    const [customItems, setCustomItems] = useState([]);
    const userEmail = localStorage.getItem("userEmail");
    const location = useLocation()
    const event_name = location.state.eventName;
    //encodeURIComponent is a javascript function that safely encodes a string so that it can be used in a URL

    console.log(event_name)
    const URL = "http://localhost:4000/user/deleteCustomItem"

    const deleteItem = async (id) => {
        const params = {
            deleteid: id
        }
        try {
            await axios.delete(URL, { params })
            console.log("item deleted successfully")
            setCustomItems((customItems) => customItems.filter(item => item._id !== id));
        } catch (error) {
            console.error("Failed to delete item:", error.message);
        }
    };

    //     const addMoreItems=()=>{
    // console.log("add more items")
    //         // navigate("/checklist",{ state: { Event_Name: event_name } })
    //         navigate("/checklist", { state: { event_name: event_name } });

    //     }


    useEffect(() => {
        const fetchCustomItems = async () => {
            const params = {
                email: userEmail,
                EventName: event_name
            }
            try {
                // Passing userEmail as a query parameter
                const response = await axios.get('http://localhost:4000/user/getCustomItems', { params })

                setCustomItems(response.data);
            } catch (error) {
                console.error("Failed to fetch items:", error);
            }
        };

        if (userEmail) {
            fetchCustomItems();
        }
    }, [userEmail]);

    // Convert image URL to base64
const toDataURL = url => fetch(url)
  .then(response => response.blob())
  .then(blob => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onloadend = () => resolve(reader.result);
    reader.onerror = reject;
    reader.readAsDataURL(blob);
  }));


const convertImagesToBase64 = async () => {
    const images = document.querySelectorAll('#pdf-content img');
    const promises = Array.from(images).map(async (img) => {
        const base64 = await toDataURL(img.src);
        img.src = base64;
    });
    await Promise.all(promises);
};

const downloadPDF = async () => {
    const buttons = document.getElementById('pdf-buttons');
    if (buttons) buttons.style.display = 'none';

    await convertImagesToBase64(); // Convert all images to base64

    const element = document.getElementById('pdf-content');
    html2pdf().from(element).save(`My_Custom_${event_name}Template.pdf`).then(() => {
        if (buttons) buttons.style.display = 'block';
    });
};


    // const downloadPDF = () => {
    //     const buttons = document.getElementById('pdf-buttons');
    //     if (buttons) buttons.style.display = 'none';
    //     convertImagesToBase64(); // Convert all images to base64
    //     const element = document.getElementById('pdf-content');

    //     html2pdf().from(element).save(`My_Custom_${event_name}Template.pdf`).then(() => {
    //         if (buttons) buttons.style.display = 'block'; // Restore buttons after download
    //     });;
    // };





    return (
        <>
            <UserHeader />
            <div className='container mt-5' id="pdf-content">
                <h2 className='text-center mb-4' style={{ marginTop: "70px" }}>My {event_name} Customization</h2>
                <div className='table-responsive'>
                    <table className='table table-bordered'>
                        <thead className='table-dark'>
                            <tr>
                                <th>Item Name</th>
                                <th>Image</th>
                                <th>Link</th>
                                <th>Remove</th>
                            </tr>
                        </thead>
                        <tbody>
                            {
                                customItems.map((item, index) => (
                                   
                                    <tr key={index}>
                                        <td>{item.itemName}</td>
                                        <td>
                                            <img
                                                src={`http://localhost:4000/uploads/${item.itemImage}`}
                                                alt={item.itemName}
                                                style={{ width: "80px", height: "auto" }}
                                            />
                                        </td>
                                        <td>
                                            {/* <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>
                                                Open Link
                                            </a> */}
                                            <div className="link">
                                                {/* <a href={item.itemLink} target="_blank" rel="noopener noreferrer">Shop</a> */}
                                                {item.itemLink && item.itemLink !== "null" && item.itemLink.trim() !== "" ? (
                                                    <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Shop</a>
                                                ) : (
                                                    <span style={{ color: 'gray' }}>No Link</span>)}

                                            </div>
                                        </td>
                                        <td className='text-center'>
                                            <button
                                                type="submit"
                                                className="btn btn-danger"
                                                onClick={() => deleteItem(item._id)}
                                                title="Delete Item"
                                            >
                                                <i className="fas fa-trash"></i>
                                            </button>
                                        </td>


                                    </tr>

                                ))


                            }
   

                            {/* <button type="submit" className="btn btn-warning mt-5" onClick={addMoreItems(item)}>Add more items</button> */}
                        </tbody>

                    </table>

                    <div id="pdf-buttons" className='mb-5'>
                       
                        <button type="submit" className="btn btn-warning mt-5" onClick={downloadPDF}>Download</button>


                        <a href={`https://wa.me/?text=${encodeURIComponent(userEmail)}`} >

                            <button type="submit" className="btn btn-warning mt-5 ms-5" >Share List</button>
                        </a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default UserCustomization;
