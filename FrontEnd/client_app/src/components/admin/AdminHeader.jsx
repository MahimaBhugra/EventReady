import React from 'react'
import { Link, useNavigate } from 'react-router-dom'

const AdminHeader = () => {
    const navigate = useNavigate()
    const logout = () => {
        const tokenEmail = localStorage.getItem("key")
        if(!tokenEmail || tokenEmail == null)
            navigate('/AdminLogin')
        else{
            localStorage.removeItem("key")  // is restrict the user to navigate again after logout
            navigate('/AdminLogin')
        }
        
    }
  return (
    <>
      <div>
        <nav className="navbar navbar-dark fixed-top  bg-black bg-gradient navbar-dark" style={{backgroundColor: "brown"}}>
          <div className="container-fluid">
            <button className="navbar-toggle bg-black bg-gradient" type="button" data-bs-toggle="offcanvas" data-bs-target="#sidebarMenu" aria-controls="sidebarMenu" style={{border:"none"}}>
              <span className="navbar-toggler-icon"/>
            </button>

            <a className="navbar-brand mx-auto" to="#"><i className="fas fa-user-circle" />Event Ready</a>
          </div>
        </nav>
        <div className="offcanvas offcanvas-end " style={{backgroundColor: "brown"}} tabIndex={-1} id="sidebarMenu" aria-labelledby="sidebarMenuLabel">
          <div className="offcanvas-header">
            <h5 className="offcanvas-title" id="sidebarMenuLabel"><i className="fas fa-user" /> Welcome, Mahima!</h5>
            <button type="button" className="btn-close btn-close-white" data-bs-dismiss="offcanvas" aria-label="Close" />
          </div>
          <div className="offcanvas-body">
            <ul className="navbar-nav">
              <li className="nav-item">
                <Link className="nav-link text-black" to="/AdminHome"><i className="fas fa-home" /> Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-black" to="/allContacts"><i className="fas fa-phone" />All Contacts</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-black" to="/allFeedbacks"><i className="fas fa-comments" /> All Feedbacks</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link text-black" to="/createEvent"><i className="fas fa-tasks" /> Event Templates</Link>
              </li>
              <li className="nav-item">
                <button type="button" className="btn btn-dark bg-gradient" onClick={logout}><i className="fas fa-sign-out-alt" />Logout</button>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </>
  )
}

export default AdminHeader