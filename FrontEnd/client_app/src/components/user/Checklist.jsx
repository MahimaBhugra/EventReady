/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from "axios"
import UserHeader from './UserHeader'
import { useNavigate } from 'react-router-dom'
import EventTemplateCards from './EventTemplateCards'
import BrowseMoreTemplates from './BrowseMoreTemplates'
import { ToastContainer, toast } from 'react-toastify';
import "../../css/checklist_template.css"


const Checklist = () => {
  const email = localStorage.getItem("userEmail")
  const [feedbackData, setFeedbackData] = useState({ uname: "", email: email, rating: "", remark: "" })
  const URL = "http://localhost:4000/user/addFeedback"


  const fetchData = (e) => {
    setFeedbackData({ ...feedbackData, [e.target.name]: e.target.value })
    console.log(feedbackData)
  }
  const location = useLocation()
  const id = location.state.id
  const event_name = location.state.Event_Name
  const category = location.state.category
  console.log(category)

  console.log(event_name)
  console.log(id)
  //   const eventName = location.state.event_name

  const URL1 = "http://localhost:4000/user/getChecklist" //it is finding the predefined checklist
  const URL2 = "http://localhost:4000/user/userCustomization" //to insert data in the Customization model

  const URL3 = "http://localhost:4000/user/userLists"//to insert the name of event whose checklist is created by the user

  const [checklist, setChecklist] = useState([])
  const [checklistName, setChecklistName] = useState(''); // State to store the checklist name
  const [showAddButtons, setShowAddButtons] = useState(false);

  const navigate = useNavigate();

  const [isReady, setIsReady] = useState(false);
  const [addedItems, setAddedItems] = useState([]);


  const userEmail = localStorage.getItem("userEmail");
  // const userName = localStorage.getItem("userName");


  const AddItem = async (item) => {
    // alert("Item Added")
    // if (addedItems.includes(item.name)) return; // Skip adding if item is already added

    const customizationData = {
      userEmail, // Replace with real user email
      itemName: item.name,
      templateName: event_name,
      itemImage: item.image,
      itemLink: item.itemLink,
      status: "pending",
      userName: '',
    };
    try {
      const response = await axios.post(URL2, customizationData);
      setAddedItems((prev) => [...prev, item.name]);
      // localStorage.setItem("AddedItems", addedItems)
      console.log(response);
    }
    catch (error) {
      console.log("Error: ", error.message)
    }



  }

  const createUserList = async () => {
    const userEmail = localStorage.getItem("userEmail")


    try {
      // Step 1: Check if the list already exists
      const checkResponse = await axios.get("http://localhost:4000/user/checkUserList", {
        params: {
          eventName: event_name,
          userEmail: userEmail
        }
      })
      if (checkResponse.data.exists) {
        //  toast.success("Items Updated in the checklist!");

        // navigate("/userCustomization", { state: { eventName: event_name } })
        toast.success("Items Updated in the checklist!", {
          onClose: () => {
            navigate("/userCustomization", { state: { eventName: event_name } });
          },
          autoClose: 3000 // Optional: sets toast duration in ms (default is 5000)
        });
        return; // Stop here if already exists
      }
    } catch (error) {
      console.log("Error", error.message)
    }


    const userListData = {
      eventName: event_name,
      eventDescription: '',
      userEmail: userEmail
    }
    try {
      const response = await axios.post(URL3, userListData);


      if (response.data.status === "success") {

          toast.success("Checklist created successfully", {
          onClose: () => {
            navigate("/userCustomization" ,{ state: { eventName: event_name } });
          },
          autoClose: 3000 // Optional: sets toast duration in ms (default is 5000)
        });
        // alert("Check List created Successfully");

        // Add a short delay to let alert complete before navigating
        // setTimeout(() => {
        //   navigate("/myLists");
        // }, 100); // 100ms is usually enough


      } else {
        alert("Some error occurred");
      }

    }
    catch (error) {
      console.log("Error: ", error.message)
    }

  }



  useEffect(() => {
    const fetchData = async () => {
      const params = { template_id: id, Event_Name: event_name }
      console.log(params)
      try {
        const serverResponse = await axios.get(URL1, { params })
        console.log("template items:", serverResponse.data.template.items)
        setChecklist(serverResponse.data.template.items)

        const { template } = serverResponse.data
        setChecklistName(template.name);  // <-- Set checklist name here
      }
      catch (err) {
        console.log(err.message)
      }


      try {
        const customResponse = await axios.get('http://localhost:4000/user/getCustomItems', {
          params: {
            email: userEmail,
            EventName: event_name
          }
        });
        const addedNames = customResponse.data.map(item => item.itemName);
        setAddedItems(addedNames);
      } catch (err) {
        console.error("Error fetching customized items:", err.message);
      }



    }//fetchData close 
    fetchData()
  }, [])//useEffect close


  const renderAddButton = (item) => {
    if (!showAddButtons) return null;
    return addedItems.includes(item.name) ? (
      // <span style={{ color: 'green', fontSize: '20px' }}></span>
      <button type='button' className='btn'>
        ✔️
      </button>
    ) : (
      <button type='button' className='btn btn-warning' onClick={() => AddItem(item)}>
        Add
      </button>
    );
  };

  const validateInput = (name, value) => {
    //const regEx=
    switch (name) {
      case 'userName':
      case 'city':
        if (/[^A-Za-z\s]/.test(value)) {
          alert(name.charAt(0).toUpperCase() + name.slice(1) + " Must contains only alphabets")

          //alert("Name must contain alphabets")
          return null;
        }
        return value;



      case 'userQuery':
        return value;

      default:
        return value;
    }
  };
  const submitData = async (e) => {
    e.preventDefault()
    console.log(feedbackData);
    try {
      const serverResponse = await axios.post(URL, feedbackData)
      console.log(serverResponse)

      toast.success(serverResponse.data.message || "Feedback submitted successfully!");
      setFeedbackData({
        uname: "", email: email, rating: "", remark: ""
      });
    }
    catch (err) {
      console.log(err.message)
    }

  }



  return (
    <>
      <UserHeader />
      <div className='d-flex flex-row justify-content-center checklist-page checklist-wrapper'>
        <div className='container d-flex flex-column align-items-center custom-container-checklist mb-5' style={{ backgroundImage: `url(./images/${category.toLowerCase()}_checklist_background.jpg)`, backgroundPosition: "bottom", backgroundSize: 'contain', backgroundRepeat: "no-repeat" }}>
          <div className='row TempPhoto justify-content-center'>
            <div className='col-12 col-md-11 text-center'>
              <img src={`./images/${event_name.replace(/\s+/g, "").toLowerCase()}_checklist.jpg`} height={200} width={900} alt="Event Checklist Header" className="img-fluid" />
            </div>
          </div>
          {checklist.map((item, index) => (
            <div key={index} className="item-container">


              <div className="items">{item.name}</div>

              <div className="items-link">
                {/* <a href={item.itemLink} target="_blank" rel="noopener noreferrer">Shop</a> */}
                {item.itemLink && item.itemLink !== "null" && item.itemLink.trim() !== "" ? (
                  <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Shop</a>
                ) : (
                  <span style={{ color: 'gray' }}>No Link</span>)}

              </div>

              <div className="items-img">
                <img src={`http://localhost:4000/uploads/${item.image}`} alt={item.name} className="img-fluid"
                  style={{ width: '50px', height: '45px' }} />
              </div>

              <div className="checkboxes">
                <div className="form-check">
                  <input className="form-check-input" type="checkbox" />
                </div>
              </div>
              {
                renderAddButton(item)




              }

            </div>
          ))}

        </div>

        <div className="p-2 disco ">
          <h5 className="fw-bold side-heading mb-3">
            Beautiful Designs, Effortless Customization.
          </h5>




          <div >
            <button className="btn btn-primary w-75 me-2 mb-3" type='button'

              onClick={() => setShowAddButtons(true)}>
              Customise this template
            </button>

            <button className="btn btn-primary w-75 me-2 mb-3" onClick={createUserList}>
              Save Customization
            </button>

            <button className="btn btn-primary w-75 me-2 mb-3" onClick={() => navigate('/myLists')}>
              View Customized Lists
            </button>
          </div>

          <ul className="list-unstyled text-muted mt-3 mb-5">
            <li>✔️ 100% fully customizable</li>
            <li>⬇️  Edit and download on the go</li>
            <li>🔗 Share with your friends and family</li>
          </ul>





          <div className="card p-3 shadow-sm ms-0" style={{ maxWidth: "400px", margin: "auto", backgroundColor: "#f8f9fa" }}>
            <h5 className="card-title text-center mb-3">Rate This Template⭐</h5>
            <form onSubmit={submitData}>
              <div className="mb-2">
                <input type="text" className="form-control" placeholder="Your Name" name="uname" value={feedbackData.uname} onChange={fetchData} />
              </div>
              <div className="mb-2">
                <input type="email" className="form-control" placeholder="Your Email" name="email" value={email} onChange={fetchData} />
                <select className="form-select" aria-label="Default select example" value={feedbackData.rating} name='rating' onChange={fetchData} >
                  <option defaultValue=''>Select rating</option>
                  <option value="⭐">⭐</option>
                  <option value="⭐⭐">⭐⭐</option>
                  <option value="⭐⭐⭐">⭐⭐⭐</option>
                  <option value="⭐⭐⭐⭐">⭐⭐⭐⭐</option>
                  <option value="⭐⭐⭐⭐⭐">⭐⭐⭐⭐⭐</option>
                </select>
              </div>
              <div className="mb-2">
                <textarea className="form-control" rows="3" placeholder="Your Suggestion" name="remark" value={feedbackData.remark} onChange={fetchData}></textarea>
              </div>
              <div className="d-grid">
                <button type="submit" className="btn btn-warning">Send</button>
              </div>
            </form>
          </div>




        </div>






      </div>
      <ToastContainer />
    </>
  )
}
{/* {checklist.map((item, index) => (
    <div key={index} className="row item-container justify-content-center my-2">
      <div className="col-1 d-flex justify-content-center align-items-center nums">
        {index + 1}
      </div>

      <div className="col-10 col-md-2 d-flex align-items-center items">
        {item.name}
      </div>

      <div className="col-10 col-md-2 d-flex align-items-center items-link">
        <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Link</a>
      </div>

      <div className="col-10 col-md-3 d-flex align-items-center items-img">
        <img src={`http://localhost:4000/uploads/${item.image}`} alt={item.name} className='img-fluid' />
      </div>

      <div className="col-1 d-flex justify-content-center align-items-center checkboxes">
        <div className="form-check">
          <input className="form-check-input" type="checkbox" />
        </div>
      </div>
    </div>
  ))}
</div> */}

{/* <div className='d-flex flex-column align-items-center wed-container'>
  <div className='weddingTempPhoto mb-4'>
    <img src="./images/wedding_checklist.jpg" height={200} width={750} alt="Wedding Checklist Header" className='img-fluid' />
  </div>

  <div className='checklist-grid'>
    {checklist.map((item, index) => (
      <div key={index} className="checklist-item">
        <div className='nums'>{index + 1}</div>
        <div className='item-name'>{item.name}</div>
        <div className='item-link'>
          <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Link</a>
        </div>
        <div className='item-image'>
          <img src={`http://localhost:4000/uploads/${item.image}`} alt={item.name} className='img-fluid' />
        </div>
        <div className='checkbox'>
          <div className="form-check">
            <input
              className="form-check-input"
              type="checkbox"
              
            />
          </div>
        </div>
      </div>
    ))}
  </div>
</div> */}

{/* <div className='d-flex flex-column align-items-center wed-container'>
      <div className='weddingTempPhoto'>
        <img src="./images/wedding_checklist.jpg" height={200} width={750} alt="Wedding Checklist Header" />
      </div>

      {
        checklist.map((item, index) => (
          <div key={index} className="item-container d-flex justify-content-center my-2">
            <div className='nums d-flex justify-content-center align-items-center'>
              {index + 1}
            </div>

            <div className='items d-flex align-items-center px-3'>
              {item.name}
            </div>
            <div className='items d-flex align-items-center px-3'>
            <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Link </a>
            </div>
            <div className='items d-flex align-items-center px-3'>
            <img src={`http://localhost:4000/uploads/${item.image}`} alt={item.name} className='img-fluid' />
            </div>

            <div className='checkboxes d-flex justify-content-center align-items-center'>
              <div className="form-check">
                <input
                  className="form-check-input"
                  type="checkbox"
                 
                />
              </div>
            </div>
          </div>
        ))
      }
    </div>  */}
{/* <div className='text-center p-5 bg-warning-subtle user-home-select'>
        <div className='container wed-container rounded mt-5'>
          <div className='row justify-content-center wed-checklist'>
            <div className="col-12 col-md-10">
              <h2 className='text-center mt-3' style={{ color: 'black' }}>{checklistName} Checklist</h2>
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
                      checklist.map((item, index) => {
                        return (
                          <tr key={index} className='wed-table-data'>
                            <td className='item-name'>{item.name}</td>
                            <td className='item-image'><img src={`http://localhost:4000/uploads/${item.image}`} alt={item.name} className='img-fluid' /></td>
                            <td className='item-link'><a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Link </a></td>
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
                <button type='button' className='btn btn-warning' onClick={() => navigate('/myLists')}>View Customized Lists</button>
                <button type='button' className='btn btn-warning ms-5' onClick={createUserList}>Create List</button>

              </div>
            </div>
          </div>
        </div>
      </div> */}
{/* <div className='text-center p-5 bg-warning-subtle user-home-select'>
      <div className='container wed-container rounded mt-5'>
        <div className='row justify-content-center wed-checklist'>
          <div className="col-12 col-md-10">
            <h2 className='text-center mt-3' style={{ color: 'black' }}>
              {checklistName} Checklist
            </h2>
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
                  {checklist.map((item, index) => (
                    <tr key={index} className='wed-table-data'>
                      <td className='item-name'>{item.name}</td>
                      <td className='item-image'>
                        <img
                          src={`http://localhost:4000/uploads/${item.image}`}
                          alt={item.name}
                          className='img-fluid'
                          style={{ maxWidth: '80px' }}
                        />
                      </td>
                      <td className='item-link'>
                        <a href={item.itemLink} target='_blank' rel='noopener noreferrer'>
                          Link
                        </a>
                      </td>
                      <td className='item-btn'>
                        {addedItems.includes(item.name) ? (
                          <span style={{ color: 'green', fontSize: '20px' }}>✅</span>
                        ) : (
                          <button
                            type='button'
                            className='btn btn-warning'
                            onClick={() => AddItem(item)}
                          >
                            Add
                          </button>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                type='button'
                className='btn btn-warning'
                onClick={() => navigate('/myLists')}
              >
                View Customized Lists
              </button>
              <button
                type='button'
                className='btn btn-warning ms-5'
                onClick={createUserList}
              >
                Create List
              </button>
            </div>
          </div>
        </div>
      </div>
    </div> */}

{/* 
            <div className='d-flex flex-column align-items-center wed-container' >
                 <div className='weddingTempPhoto'>
                    <img src="./images/wedding_checklist.jpg" height={200} width={1000} />
                 </div>

                <div className="item-container d-flex justify-content-center">

                    <div className='nums d-flex justify-content-center align-items-center'>1</div>
                   <div className='items d-flex align-items-center'>Envelopes</div>
                    <div className='checkboxes d-flex justify-content-center align-items-center'>
                        <div class="form-check">
                            <input class="form-check-input" type="checkbox" value="" id="checkDefault" />

                         </div>

                    </div>


               </div>

           </div> */}





export default Checklist
