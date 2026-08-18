import { Link } from "react-router-dom"
import "../../css/custom_style.css"
import "../../css/common_header.css"
const Header = () => {
    return (
        <>

            <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
                <div className="container-fluid">
                    <Link className="navbar-brand" to="/"><img src="/images/Logo.jpg" alt="" style={{ width: "40px", height: "40px", borderRadius: "50%" }} /> Event Ready</Link>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon" />
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav me-auto mb-2 mb-lg-0">
                            {/* <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/"><i className="fas fa-home fa-lg"></i></Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/Aboutus">AboutUs</Link>
                            </li>


                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li> */}

                            {/* <li className="nav-item">
                                <Link className="nav-link" to="/feedback">Feedback</Link>
                            </li> */}
                            {/* <li className="nav-item dropdown">
                                <Link className="nav-link dropdown-toggle" to="#" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                                    Events
                                </Link>
                                <ul className="dropdown-menu">
                                    <li><Link className="dropdown-item" to="#">Birthday</Link></li>
                                    <li><Link className="dropdown-item" to="#">Conference</Link></li>
                                    <li><Link className="dropdown-item" to="#">Puja</Link></li>
                                    <li><Link className="dropdown-item" to="#">Wedding</Link></li>
                                </ul>
                            </li> */}

                            {/* <li className="nav-item ">
                                    <Link className="nav-link" to="/EventTemplates">View Templates</Link>
                                </li>


                            <li className="nav-item ">
                                    <Link className="nav-link" to="/UserLogin">Login</Link>
                                </li>

                             

                                <li className="nav-item">
                                    <Link className="nav-link" to="/User_Registeration">Register</Link>
                                </li> */}





                        </ul>

                        <ul className="navbar-nav me-5 mb-2 mb-lg-0">
                            <li className="nav-item">
                                <Link className="nav-link active" aria-current="page" to="/"><i className="fas fa-home fa-lg"></i></Link>
                            </li>

                            <li className="nav-item">
                                <Link className="nav-link" to="/Aboutus">AboutUs</Link>
                            </li>


                            <li className="nav-item">
                                <Link className="nav-link" to="/contact">Contact</Link>
                            </li>


                            <li className="nav-item ">
                                <Link className="nav-link" to="/UserLogin">Login</Link>
                            </li>


                            <li className="nav-item">
                                <Link className="nav-link" to="/User_Registeration">Register</Link>
                            </li>
                        </ul>

                    </div>
                </div>
            </nav>

        </>
    )


}

export default Header