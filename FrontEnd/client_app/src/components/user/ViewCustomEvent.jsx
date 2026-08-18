/* eslint-disable no-unused-vars */
import React, { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import axios from "axios"
import UserHeader from './UserHeader'

function ViewCustomEvent() {
  const [templateLogin, setTemplateLogin] = useState([])
  const location = useLocation()
  const id = location.state.event_id
  const URL = 'http://localhost:4000/user/loginTemplate'
  useEffect(() => {
    const fetchCustomItems = async () => {
      const params = {
        template_id: id
      }
      try {
        // Passing userEmail as a query parameter
        const response = await axios.get(URL, { params })
        console.log(response.data.template.items)
        setTemplateLogin(response.data.template.items);
        // console.log(templateLogin)
      } catch (error) {
        console.error("Failed to fetch items:", error);
      }
    };

    fetchCustomItems();
    // if (userEmail) {
    //     fetchCustomItems();
    // }
  }, []);
  return (
    <>
<UserHeader/>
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
                                        templateLogin.map((item, index) => {
                                            return (
                                                <tr key={index} className='wed-table-data'>
                                                    <td className='item-name'>{item.name}</td>
                                                    <td className='item-image'><img src={`http://localhost:4000/uploads/${item.image}`} alt={item.name} className='img-fluid' /></td>
                                                    <td className='item-link'><a href={item.itemLink} target='_blank' rel='noopener noreferrer'>Link </a></td>
                                                    {/* <td className='item-btn'><button type='submit' className='btn btn-warning' onClick={()=>AddItem(item)}>Add</button></td> */}

                                                    <td className='item-btn'>
                                                        {/* {
                                                            addedItems.includes(item.name) ? (
                                                                <span style={{ color: 'green', fontSize: '20px' }}>✅</span>
                                                            ) : ( */}
                                                                <button type='button' className='btn btn-warning'>
                                                                    Add
                                                                </button>
                                                            {/* )
                                                        } */}
                                                    </td>
                                                </tr>


                                            )
                                        })
                                    }
                                </tbody>
                            </table>
                            <button type='button' className='btn btn-warning'>
                                Customized Lists
                            </button>
                        </div>
                    </div>
                </div>

            </div>
     
    </>
  )
}

export default ViewCustomEvent