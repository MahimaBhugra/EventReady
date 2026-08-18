import React from 'react'
import "../../css/icons.css"
function Icons() {
  return (
   <>
 <div className="icons-container">
  <div className="icons-info">
  <span className='custom-span'><i className='fas fa-bars fa-lg'></i></span>
    <div className="info">
      <h5>Custom Lists</h5>
      <span>create your own custom packing list</span>
    </div>
  </div>  
  <div className="icons-info">
  <span className='custom-span'><i className='fas fa-users fa-lg' ></i></span>
    <div className="info">
      <h5>Group Packing</h5>
      <span>pack with your friends and family</span>
    </div>
  </div>
  <div className="icons-info">
  <span className='custom-span'><i className='fas fa-image fa-lg'></i></span>
    <div className="info">
      <h5>Templates</h5>
      <span>choose from various templates</span>
    </div>
  </div> 
</div>

</>



  )
}

export default Icons