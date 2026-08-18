import React from 'react'
import { FaQuoteLeft, FaUserCircle } from 'react-icons/fa';
import "../../css/feedback_display.css"
function FeedbackDetails({ feedbackArray }) {
    return (
        <>
            <div className='text-center feedback-outer-card' style={{ marginTop: '30px' }}>
                <h2 className="display-5 fw-bold text-gradient feedback-heading" >Voices from Our Community</h2>
                <p className="lead text-muted">Real experiences from people who used our services.</p>

             <div className='d-flex flex-row flex-wrap align-items-center justify-content-center'>
                    {
                        feedbackArray.map((item, index) => {
                            return (
                                <div className="card d-flex feedback-card rounded-top col-12 col-lg-2 col-md-4 col-sm-6" key={index}>
                                    {/* <img src="..." className="card-img-top" alt="..." /> */}
                                    <div className="card-body">
                                        <div className='d-flex flex-row align-items-center' style={{margin: '0px 12px'}}>
                                            <span>
                                                <i className="fas fa-user-circle user-icon"></i>
                                            </span>
                                            <p className="card-text card-username" style={{fontSize:"20px"}}> {item.uname}</p>
                                            
                                        </div>
                                        <br />
                                        <h6 className="card-text card-review text-center">{item.rating}</h6>
                                        <h6 className="card-text"><i class="fas fa-quote-left me-2"></i>{item.remark}</h6>
                                      
                                        
                                    </div>
                                    <div className='card-border rounded-bottom'></div>
                                </div>
                            )
                        })
                    }
                </div>



            </div>

        </>
    )
}

export default FeedbackDetails