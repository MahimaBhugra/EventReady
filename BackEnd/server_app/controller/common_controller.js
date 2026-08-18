//for all the common tasks roles independent of each other
import contact from "../models/contact.model.js";
import Event from "../models/eventTemplate.model.js";
import Feedback from "../models/feedback.model.js";


export const EventDetails = async (request, response) => {

    try {
        const EventDocs =await Event.find()
        // return response.send({
        //     "message":"success",
        //     "cards":EventDocs,
        // })
        console.log(EventDocs);
        return response.json({
           
            "Cards": EventDocs
        })

    }
    catch (error) {
        console.log("Error :",error.message);
    }
}


export const allFeedbacks = async (request, response) => {
    try {
        //select * from contact it will return all the rows
        const feedbackDocs = await Feedback.find().sort({ date: -1 }).limit(4); //it will return all the documents(contactDocs is an array that will contain all the objects)
        console.log(feedbackDocs);
        response.json({ "Feedbacks": feedbackDocs })


    }

    catch (err) {

        console.log(err.message)
    }
}

export const addContact = async (request, response) => {

    //send is built-in function

    //data receiving from frontend(react contact.js)

    const contactObject = request.body
    console.log(contactObject)
    //object destructuring
    const { userName, userEmail, userQuery } = contactObject


    try {
        const contactDoc = new contact({ userName, userEmail, userQuery })
        await contactDoc.save()//it will store data into the contact collection
        // response.send("contact added successfully")
        response.status(201).json({ "message": "Thank you for contacting us" })//created succesfully status
    }
    catch (err) {
        console.log(err)
    }

}

