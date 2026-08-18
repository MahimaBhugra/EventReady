
import axios from "axios";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Footer from '../common/Footer';
import Header from '../common/Header';



const EventTemplate = () => {

    const [itemArray, setItemArray] = useState([])

    const navigate = useNavigate();
    const URL = "http://localhost:4000/admin/eventTemplate";

    const [templateData, setTemplateData] = useState({
        templateName: "",
        category: "",
        categoryDescription: "",
    //     itemName: "",
    // itemPriority: "",
    // itemLink: "",
    // itemDescription: ""
  

    });

    const fetchData = (e) => {
        // console.log(e.target.name);
        // console.log(e.target.value)
        setTemplateData({ ...templateData, [e.target.name]: e.target.value })//dynamic key
        console.log(templateData);
      


    }

    // const setArray = (e) => {
    //     e.preventDefault();

    //     setItemArray([{
    //         itemName: templateData.itemName,
    //         itemPriority: templateData.itemPriority,
    //         itemLink: templateData.itemLink,

    //         itemDescription: templateData.itemDescription
    //     }])
    const setArray = (e) => {
        e.preventDefault();
    
        const newItem = {
            itemName: templateData.itemName,
            itemPriority: templateData.itemPriority,
            itemLink: templateData.itemLink,
            itemDescription: templateData.itemDescription
        };
    
        setItemArray([...itemArray, newItem]);
    
        
        setTemplateData({
            ...templateData,
            itemName: "",
            itemPriority: "",
            itemLink: "",
            itemDescription: ""
        });
    };
    



    

    const submitData = async (e) => {
        e.preventDefault();

        // Creating FormData object
        const formData = new FormData();
        formData.append("templateName", templateData.templateName);
        formData.append("category", templateData.category);
        formData.append("categoryDescription", templateData.categoryDescription);
        formData.append("items", itemArray);
        

        // Debugging: Check if data is being appended correctly
        for (let pair of formData.entries()) {
            console.log(pair[0] + ": ", pair[1]);
        }

        try {
            const response = await axios.post(URL, formData);

            console.log(response.data);
            alert("Template data added succesfully");

            // Reset form fields
            setTemplateData({
                templateName: "",
                category: "",
                categoryDescription: "",
                items: [{

                    itemName: " ",
                    itemPriority: " ",
                    itemLink: " ",

                    itemDescription: " "



                }]
            });


            navigate("/AdminHome");
        } catch (err) {
            console.error("Error:", err.message);
            alert("Data not added");
        }



    }


    return (
        <>
            <Header />

            <div className="main">
                <div className="container-fluid col d-flex justify-content-center align-items-center" style={{ backgroundColor: 'gainsboro' }}>
                    <div className=' col-md-6 p-4 mt-2'>
                        <h2 style={{ textAlign: 'center', paddingBottom: '10px', color: 'white' }}>Event Template</h2>
                        <form onSubmit={submitData}>
                            {/* templateName input */}
                            <div className="input-group my-3 px-3">
                                <span className="input-group-text" id="basic-addon1">
                                    <i className="fas fa-user"></i>
                                </span>
                                <input type="text" className="form-control form-control-lg" name='templateName' placeholder="TemplateName" onChange={fetchData} value={templateData.templateName} aria-label="TemplateName" aria-describedby="basic-addon1" />
                            </div>


                            {/* category input */}
                            <div className="input-group my-3 px-3">
                                <span className="input-group-text" id="basic-addon1">
                                    <i className="fas fa-user"></i>
                                </span>
                                <input type="text" className="form-control form-control-lg" name='category' placeholder="Category" onChange={fetchData} value={templateData.category} aria-label="Category" aria-describedby="basic-addon1" />
                            </div>

                            {/* categoryDescription input */}
                            <div className="input-group my-3 px-3">
                                <span className="input-group-text" id="basic-addon1">
                                    <i className="fas fa-address-card"></i>
                                </span>
                                <textarea type="text" className="form-control form-control-lg" name='categoryDescription' placeholder="Category Description" onChange={fetchData} value={templateData.categoryDescription} aria-label="categoryDescription" aria-describedby="basic-addon1" />
                            </div>


                            {/* itemName input */}
                            <div className="input-group my-3 px-3">
                                <span className="input-group-text" id="basic-addon1">
                                    <i className="fas fa-user"></i>
                                </span>
                                <input type="text" className="form-control form-control-lg" name='itemName' placeholder="ItemName" onChange={fetchData} value={templateData.itemName} aria-label="ItemName" aria-describedby="basic-addon1" />
                            </div>

                            {/* itemPriority dropdown */}
                            <div className="input-group my-3 px-3">
                                <span className="input-group-text" id="basic-addon1">
                                    <i className="fas fa-map-marker-alt"></i>
                                </span>
                                <select className="form-select py-3" name="itemPriority" placeholder="City" onChange={fetchData} id="floatingSelect" aria-label="Floating label select example">
                                    <option defaultValue={"Select Priority"}>Item Priority</option>
                                    <option value="high">High</option>
                                    <option value="medium">Medium</option>
                                    <option value="low">Low</option>
                                </select>
                                {/* <label htmlFor="floatingSelect">Works with selects</label> */}
                            </div>

                            {/* itemLink input */}
                            <div className="input-group my-3 px-3">
                                <span className="input-group-text" id="basic-addon1">
                                    <i className="fas fa-address-card"></i>
                                </span>
                                <textarea type="text" className="form-control form-control-lg" name='itemLink' placeholder="Item Link" onChange={fetchData} aria-label="itemLink" aria-describedby="basic-addon1" />
                            </div>

                            {/* itemDescription input */}
                            <div className="input-group my-3 px-3">
                                <span className="input-group-text" id="basic-addon1">
                                    <i className="fas fa-address-card"></i>
                                </span>
                                <textarea type="text" className="form-control form-control-lg" name='itemDescription' placeholder="Item Description" onChange={fetchData} value={templateData.itemDescription} aria-label="itemDescription" aria-describedby="basic-addon1" />
                            </div>


                            <div className="text-center">
                                <button type="submit" className="btn btn-warning bg-gradient" onClick={setArray}>Add item</button>
                            </div>
                            <br />
                            {/* Submit button */}
                            <div className="text-center">
                                <button type="submit" className="btn btn-warning bg-gradient">Submit</button>
                            </div>
                        </form>
                    </div>

                </div>
            </div>

            <Footer />
        </>
    )
}

export default EventTemplate



