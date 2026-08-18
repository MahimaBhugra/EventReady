import React from 'react'

function ContactDetails({ contactArray }) {
    return (
        <>
            <h1 className='mt-5'>Contact Listings</h1>
            <table className='table table-bordered table-striped'>
                <thead>
                    <tr>
                        <th>Name</th>
                        <th>Email</th>
                        <th>Query</th>

                    </tr>
                </thead>

                <tbody>
                    {
                        contactArray.map((item) => {

                            return (
                            <tr key={item._id}>
                                <td>{item.userName}</td>
                                <td>{item.userEmail}</td>
                                <td>{item.userQuery}</td>

                            </tr>)

                        })
                    }

                </tbody>

            </table>

        </>
    )
}

export default ContactDetails
