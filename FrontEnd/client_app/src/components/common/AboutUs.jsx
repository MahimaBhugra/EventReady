import React from 'react'
import "../../css/about_us.css"
import Header from './Header'
import Footer from './Footer'
function AboutUs() {
  return (
    <>
    <Header/>
 <div className="about-us-page">
      {/* Top Banner Image */}
      <div className="top-image-container">
        <img src="/images/aboutUs_img.jpg" alt="Top Banner" className="img-fluid w-100" />
      </div>

      {/* Section 1 - Image Left, Text Right */}
      <div className="container my-5">
        <div className="row d-flex align-items-center">
          <div className="col-md-6">
            <img src="/images/event_ready.png" alt="Section 1" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold">Who We Are</h2>
            <p>
              We are passionate about making your event planning easier and more enjoyable. Our team curates everything you need in one place, saving your time and energy.
            </p>
          </div>
        </div>
      </div>

      {/* Section 2 - Text Left, Image Right */}
      <div className="container my-5">
        <div className="row d-flex align-items-center flex-md-row-reverse">
          <div className="col-md-6">
            <img src="/images/aboutUs_img2.webp" alt="Section 2" className="img-fluid rounded shadow" />
          </div>
          <div className="col-md-6">
            <h2 className="fw-bold">What We Do</h2>
            <p>
              From customizable packages to rental services, we provide all the essentials needed to make your event successful. Whether it’s a birthday, wedding, or conference—we’ve got your back.
            </p>
          </div>
        </div>
      </div>
    </div>
<Footer/>
    </>
  )
}

export default AboutUs