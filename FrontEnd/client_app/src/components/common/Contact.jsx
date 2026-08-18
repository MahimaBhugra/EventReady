import Header from "./Header.jsx"
import "../../css/contact.css"
import "../../css/custom_style.css"
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faLocationDot, faEnvelope, faPhone,faPaperPlane } from '@fortawesome/free-solid-svg-icons';
import { faLinkedin, faTwitter, faInstagram } from '@fortawesome/free-brands-svg-icons';
// import axios from "axios"
import Query from "./Query.jsx"
import Footer from "./Footer.jsx"

function Contact() {


    return (
        <>
            <div style={{ backgroundColor: "#A94A4A", height: "50px", display: "flex", marginBottom: "10px" }}>
                <marquee direction="right" scrollamount="5">
                <FontAwesomeIcon icon={faPhone} className="icons" />
                    <span className="PhoneNo" >+91-9305777113(Enquiry)</span>

                    <FontAwesomeIcon icon={faEnvelope} className="icons" />
                    <span className="PhoneNo">mahima.bhugra04@gmail.com</span>
                </marquee>
            </div>
            <Header />

            <div className="headings">
                <h2>Contact <span className="US">US</span></h2>
                <h2>Get In Touch</h2>
            </div>

            <div className="ContactDetails">

                <div className="LocationDiv">

                    <p>
                        <FontAwesomeIcon icon={faLocationDot} className="icons" size="xl" />
                        <span className="contact-para">38/1 Chandar Nagar Alambagh,Lucknow(226005)</span>
                    </p>

                    <p>
                        <FontAwesomeIcon icon={faEnvelope} className="icons" size="xl" />
                        <span className="contact-para">mahima.bhugra04@gmail.com</span>
                    </p>

                    <p>
                        <FontAwesomeIcon icon={faPhone} className="icons" size="xl" />
                        <span className="contact-para">6389891082 | 9305777113 | 9580391066</span>
                    </p>

                    <p>
                        <FontAwesomeIcon icon={faPaperPlane} className="icons" size="xl" />
                        <span className="contact-para">www.EventReady.com</span>
                    </p>

                    <p style={{ fontSize: "25px" }}>Follow Us On</p>
                

                <p>
                    <FontAwesomeIcon icon={faLinkedin} className="brandicons" size="xl" />

                    <FontAwesomeIcon icon={faTwitter} className="brandicons" size="xl" />
                    <FontAwesomeIcon icon={faInstagram} className="brandicons" size="xl" />

                </p>

                </div>

                <div className="Query">
                <Query/>
                </div>

            </div>

            <Footer/>



        </>
    )
}

export default Contact 