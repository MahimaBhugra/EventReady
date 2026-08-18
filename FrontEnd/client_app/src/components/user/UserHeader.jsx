import React from 'react'
import { Link} from 'react-router-dom'
import "../../css/user_header.css"

import { useNavigate } from 'react-router-dom'

const UserHeader = () => {
    const navigate = useNavigate()
    const logout = () => {
        const tokenEmail = localStorage.getItem("key")
        if(!tokenEmail || tokenEmail == null)
            navigate('/UserLogin')
        else{
            localStorage.removeItem("key")  // is restrict the user to navigate again after logout
            navigate('/UserLogin')
        }
        
    }
  return (
    <>
     
<div>
        <nav className="navbar navbar-expand-lg fixed-top bg-black bg-gradient navbar-dark">
          <div className="container-fluid">
           <Link className="navbar-brand mx-auto" to="/"><i className="fas fa-user-circle" /> EventApp</Link>
                      <button className="navbar-toggle bg-black bg-gradient me-2" style={{ border: 'none' }} type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarMenu" aria-controls="sidebarMenu">
                        <span className="navbar-toggler-icon" />
                      </button>
                    </div>
        </nav>
        <div className="offcanvas offcanvas-end bg-gradient" tabIndex={-1} id="sidebarMenu" aria-labelledby="sidebarMenuLabel">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title text-black" id="sidebarMenuLabel"><i className="fas fa-user" /> Welcome, User!</h5>
            <button type="button" className="btn-close btn-close-black" data-bs-dismiss="offcanvas" aria-label="Close" />
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link text-black" to="/UserHome"><i className="fas fa-home" /> Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-black" to="/UserEditProfile"><i className="fas fa-user-edit" /> Edit Profile</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-black" to="/feedback"><i className="fas fa-comments" /> Feedback</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-black" to="/myLists"><i className="fas fa-list" /> My Lists</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link text-black" to="/viewSharedLists"><i className="fas fa-share-alt"></i> View Shared Lists</Link>
              </li>
             
             
              <li className="nav-item">
                <button type="button" className="btn btn-dark bg-gradient" onClick={logout}><i className="fas fa-sign-out-alt" /> Logout</button>
              </li>
             
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default UserHeader
