import React, { useEffect, useState } from 'react';
import axios from 'axios';
import UserHeader from "./UserHeader"
import { useLocation } from "react-router-dom"
// import { useNavigate } from 'react-router-dom';
import html2pdf from 'html2pdf.js';
import { toast ,ToastContainer} from 'react-toastify';


const UserCustomization = () => {
    // const navigate=useNavigate()
    const [customItems, setCustomItems] = useState([]);
    const [nameData, setNameData] = useState("")

    //const userEmail = localStorage.getItem("userEmail");
    const location = useLocation()
    const event_name = location.state.eventName;
    const user_email = location.state.userEmail
    //encodeURIComponent is a javascript function that safely encodes a string so that it can be used in a URL

    console.log(event_name)
    const URL = "http://localhost:4000/user/getCustomItems"

    const URL1 = "http://localhost:4000/user/getCustomItems"
    //     const addMoreItems=()=>{
    // console.log("add more items")
    //         // navigate("/checklist",{ state: { Event_Name: event_name } })
    //         navigate("/checklist", { state: { event_name: event_name } });

    //     }

    useEffect(() => {
        const fetchCustomItems = async () => {
            const params = {
                email: user_email,
                EventName: event_name
            }
            try {
                // Passing userEmail as a query parameter
                const response = await axios.get(URL, { params })

                setCustomItems(response.data);
            } catch (error) {
                console.error("Failed to fetch items:", error);
            }
        };

        if (user_email) {
            fetchCustomItems();
        }
    }, [user_email]);


    const fetchData = (e) => {
        const { name, value } = e.target;
        // setNameData({ [name]: value });
        setNameData(prev => ({
            ...prev,
            [name]: value
        }));
        console.log(nameData)
    }

    const addName = async (itemId,index) => {

        // console.log(nameData)
        // const data = { itemId: itemId,  userName: Object.values(nameData)[0] } 
        const userNameKey = `userName${index}`;
        const fallbackName = customItems[index]?.userName || ""; // from DB
        const userName = nameData[userNameKey] !== undefined ? nameData[userNameKey] : fallbackName;

        console.log("UserName is:", userName);
        if (!userName) return alert("⚠️ Please enter a name before submitting.");

        const data = { itemId: itemId, userName };
        try {
            const response = await axios.put('http://localhost:4000/user/addName',
                data
            );
            console.log(response.status)
           
            toast.success("Name Updated")
        } catch (err) {
            console.error("Update failed:", err.message);
        }
    }

    // const userName = nameData[itemId];
    // if (!userName) return alert("Please enter a name");

    // try {
    //   const response = await axios.put("http://localhost:4000/user/addName", {
    //     itemId,
    //     userName,
    //   });
    //   console.log(response.status);
    //   alert("Name updated!");
    // } catch (err) {
    //   console.error("Update failed:", err.message);
    // }

    // }

    const downloadPDF = () => {

        const buttons = document.getElementById('pdf-buttons');
        if (buttons) buttons.style.display = 'none';


        const element = document.getElementById('pdf-content');
        html2pdf().from(element).save(`My_Custom_${event_name}Template.pdf`).then(() => {
            if (buttons) buttons.style.display = 'block'; // Restore buttons after download
        });;
    };


    return (
        <>
            <UserHeader />
            <div className='container mt-5' id="pdf-content">
                <h2 className='text-center mb-4 s' style={{marginTop:"70px"}}>My {event_name} Customization</h2>
                <div className='table-responsive'>
                    <table className='table table-bordered'>
                        <thead className='table-dark'>
                            <tr>
                                <th>Item Name</th>
                                <th>Image</th>
                                <th>Link</th>
                                <th>Your Name</th>
                                <th>Action</th>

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
                                               
                                                style={{ maxWidth: "100px" }}
                                                // style={{ width: "80px", height: "auto" }}
                                            />
                                        </td>
                                        <td>
                                             <div className="link">
                                                {/* <a href={item.itemLink} target="_blank" rel="noopener noreferrer">Shop</a> */}
                                                {item.itemLink && item.itemLink !== "null" && item.itemLink.trim() !== "" ? (
                                                    <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Shop</a>
                                                ) : (
                                                    <span style={{ color: 'gray' }}>No Link</span>)}

                                            </div>
                                        </td>
                                        <td>
                                            <input
                                                type="text"
                                                onChange={fetchData}
                                                // name={"userName" + index}
                                                // value={nameData.userName}
                                                name={`userName${index}`}
                                                value={nameData[`userName${index}`] || item.userName || ''}
                                             
                                                placeholder='name'
                                                style={{ border: 'none', outline: 'none' }}
                                            />


                                        </td>

                                        <td>
                                            <button type="submit"
                                                className="btn btn-warning"
                                                onClick={() => addName(item._id,index)}
                                            >
                                                Submit</button>


                                        </td>


                                    </tr>

                                ))
                            }
                            {/* <button type="submit" className="btn btn-warning mt-5" onClick={addMoreItems(item)}>Add more items</button> */}


                        </tbody>

                    </table>
                    <div className="text-center mt-0" id="pdf-buttons">
                        <button type="submit" className="btn btn-warning mt-1 mb-5" onClick={downloadPDF}>Download</button>
                    </div>
                </div>
            </div>
            <ToastContainer/>
        </>
    );
};

export default UserCustomization;
