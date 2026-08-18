
// import "../../css/footer.css"
// import "../../css/custom_style.css"
// import "../../css/common_header.css"
// function Footer()
// {

//     return(
//         <>

//        <div className="footer">
//                 <p className="pFooter">2025 | All rights reserved | Website Design by <span className="spanFooter">Mahima Bhugra</span></p>
//        </div>
       
//         </>
//     )
// }

// export default Footer
import { Link } from "react-router-dom"
import '../../css/footer.css'

const Footer = () => {
    return (
        <>
            <footer className="footer bg-gradient">
                <div className="footer-container">
                    <div className="footer-brand">
                        <h2>Event Ready</h2>
                        <p>Helping You Carry the Magic Into Every Moment.</p>
                    </div>
                    <div className="footer-links">
                        <h3>Quick Links</h3>
                        <ul>
                           
                            <li><Link to="/aboutus">About Us</Link></li>
                            <li><Link to="/contact">Contact</Link></li>
                        </ul>
                    </div>
                    <div className="footer-social">
                        <h3>Follow Us</h3>
                        <ul className="social-icons">
                           
                            <li><Link to="#"><i className="fab fa-facebook"></i> Facebook</Link></li>
                            <li><Link to="#"><i className="fab fa-instagram"></i> Instagram</Link></li>
                        </ul>
                    </div>
                   
                </div>
                <div className="footer-bottom">
                    <h2>© 2025 Event Ready. All Rights Reserved.</h2>
                </div>
            </footer>


        </>
    )
}
export default Footer