import React from 'react'
import "../../css/choose_us.css"
function ChooseUs() {
    return (
        <>
            <div className="container my-5">
                <div className="row align-items-center">
                    {/* Left content */}
                    <div className="col-md-6">
                        <h2 className="mb-4 choose-us-heading">Why Choose Us?</h2>
                        <ul className="list-unstyled">
                            <li className="mb-3">
                                ✅ <strong>Group Packing:</strong> Easily collaborate and organize event needs for your entire group.
                            </li>
                            <li className="mb-3">
                                ✅ <strong>Easy Customization:</strong> Personalize your checklist with a few simple clicks.
                            </li>
                            <li className="mb-3">
                                ✅ <strong>Ready to Use Templates:</strong> Save time with professionally designed templates for every occasion.
                            </li>
                        </ul>
                    </div>

                    {/* Right image */}
                    <div className="col-md-6 text-center">
                        <img
                            src="images/event_ready.png"
                            alt="Why Choose Us"
                            className="img-fluid rounded-4 shadow"
                            style={{ maxHeight: "400px" }}
                        />
                    </div>
                </div>
            </div>


        </>
    )
}

export default ChooseUs