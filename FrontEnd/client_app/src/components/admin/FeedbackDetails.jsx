import React from 'react'

function FeedbackDetails({ feedbackArray }) {
    return (
        <>
        <h1 className="text-center">All Feedbacks</h1>
        <div className='d-flex justify-content-evenly'>
            {
                feedbackArray.map((item) => {

                    return (
                        <div className="card" style={{ width: '18rem',border:"none" ,marginLeft:"15px",marginRight:"50px"}}>
                            {/* <img src="..." className="card-img-top" alt="..." /> */}
                            <div className="card-body">
                                <h5 className="card-title">{item.remark}</h5>
                                <p className="card-text">-{item.uname}</p>

                            </div>
                        </div>


                    )
                
                }
                
                )
            }
            </div>





        </>
    )
}

export default FeedbackDetails