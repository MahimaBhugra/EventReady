import Event from "../models/eventTemplate.model.js";
import Feedback from "../models/feedback.model.js";
import User from "../models/user.model.js";
import Customization from "../models/customization.model.js";
import UserList from "../models/userlist.model.js";


export const deleteUserChecklist = async (request, response) => {
   const {deleteid,eventname}=request.query
    console.log("inside controller")
    try {


        const item = await UserList.findOneAndDelete({_id:deleteid});
        const deletedDoc = await Customization.deleteMany({ templateName: eventname });
        console.log(item)
        response.status(200).json({ "message": "Checklist deleted successfully" })
    } catch (error) {
        response.status(500).send("Error deleting item");
    }


}

export const addName = async (request, response) => {
    const { itemId, userName } = request.body

    console.log("received id : ", itemId)
    console.log("receive userName: ", userName)
    // try {

    //     const filterCondition = { _id: itemId }//{modelName:brought from frontend}
    //     const modifiedData = { $set: { userName:userName} }
    //     const updateStatus = await Customization.updateOne(filterCondition, modifiedData)
    //     return response.status(200).json({"message": "name added successfully","status" : "success"});
    // } catch (err) {
    //     response.status(500).json({ status: "error", message: err.message });
    // }
    try {
        await Customization.findByIdAndUpdate(itemId, { userName });
        response.json({ status: "success" });
    } catch (err) {
        response.status(500).json({ status: "error", message: err.message });
    }
}


export const checkUserLists = async (req, res) => {
    const { userEmail, eventName } = req.query;
    try {
        const exists = await UserList.findOne({ userEmail, eventName });
        res.json({ exists: !!exists });
    } catch (err) {
        res.status(500).json({ error: "Server error" });
    }


}


export const listCards = async (request, response) => {

    const email = request.query.email
    try {
        const EventDocs = await UserList.find({ userEmail: email })
        // return response.send({
        //     "message":"success",
        //     "cards":EventDocs,
        // })
        console.log(EventDocs);
        if (EventDocs != null) {
            return response.json({

                "Cards": EventDocs
            })
        } else {
            return response.json({ "message": "No Customizations Found" })
        }

    }
    catch (error) {
        console.log("Error :", error.message);
    }
}

export const userLists = async (request, response) => {
    const eventData = request.body
    console.log(eventData)
    const { eventName, eventDescription, userEmail } = eventData;

    // console.log(itemData);
    try {
        const eventDoc = new UserList({
            eventName,
            eventDescription,
            userEmail

        })
        // const userObj = await User.findOne({ userEmail: userEmail })

        await eventDoc.save()
        response.status(201).json({
            "message": "success",
            "status": "success"
        })



    }
    catch (err) {

        console.error("Error:", err.message);
        response.status(500).json({ error: "Server Error" });


    }

}


export const getChecklist = async (req, res) => {
    console.log("inside get checklist controller")

    const id = req.query.template_id
    console.log("id recieved:", id)

    try {
        const items = await Event.findById(id)
        console.log(items)

        res.status(200).json({
            "message": "Item Found Successfully",
            "template": items
        })
    }
    catch (err) {
        console.log(err.message)
    }
}




export const templateCards = async (request, response) => {
    const { category } = request.query;
    console.log("Category received:", category);

    try {
        const eventDocs = await Event.find({ category });

        return response.json({
            message: "Category found",
            Cards: eventDocs,
            status: "Success"
        });
    }
    catch (error) {
        console.log(error);
        return response.status(500).json({ message: "Internal Server Error" });
    }
}

export const loginTemplate = async (request, response) => {
    console.log("inside login template controller")
    try {
        const id = request.query.template_id
        console.log(id)
        const item = await Event.findById(id);
        console.log(item)
        response.status(200).json({
            "message": "Item Found Successfully",
            "template": item
        })
    } catch (error) {
        response.status(500).send("Error finding item");
    }
}

export const deleteCustomItem = async (request, response) => {
    console.log("inside controller")
    try {
        const id = request.query.deleteid
        console.log(id)
        const item = await Customization.findByIdAndDelete(id);
        console.log(item)
        response.status(200).json({ "message": "Item deleted successfully" })
    } catch (error) {
        response.status(500).send("Error deleting item");
    }

}

export const userCustomizedItems = async (request, response) => {
    const { email, EventName } = request.query;
    console.log("received email", email)
    console.log("received event", EventName)

    try {
        const items = await Customization.find({ userEmail: email, templateName: EventName });
        response.status(200).json(items);
    } catch (err) {
        response.status(500).json({ message: "Something went wrong", error: err });
    }
}

export const customizedItems = async (request, response) => {
    const itemData = request.body
    console.log(itemData)
    const { userEmail, itemName, templateName, itemImage, itemLink, status, userName } = itemData;

    console.log(itemData);
    try {
        const customizationDoc = new Customization({
            userEmail,
            itemName,
            templateName,
            itemImage,
            itemLink,
            status,
            userName,

        })
        await customizationDoc.save()
        response.status(201).json({ "message": "ITEM ADDED SUCCESSFULLY" })
    }
    catch (err) {

        console.error("Error:", err.message);
        response.status(500).json({ error: "Server Error" });
    }
}

export const addFeedback = async (request, response) => {

    // response.send("<h1>your feedback is valuable for us!</h1>")
    const feedbackObject = request.body;
    console.log(feedbackObject)
    //object destructuring
    const { uname, email, rating, remark } = feedbackObject;


    try {
        const feedbackDoc = new Feedback({ uname, email, rating, remark })
        await feedbackDoc.save()//it will store data into the contact collection
        response.status(201).json({ "message": "Thank you for your feedback" })//created succesfully status
    }
    catch (err) {
        console.log(err)
    }

}

export const displayTemplate = async (request, response) => {
    const userObject = request.body
    const { name, category, description } = userObject
    const { id } = request.query
    console.log(id)
    try {

        const eventDoc = await Event.findOne({ category: id })
        // return response.json(
        //     {
        //         "message": "Found Category" + eventDoc.category,
        //         "templateData": eventDoc,
        //         "Status": "Success",

        //     }
        // )

        if (eventDoc !== null) {
            return response.json({
                "message": "Category found: " + eventDoc.category,
                "templateData": eventDoc,
                "status": "Success"
            })
        }
        else {
            return response.json({
                "message": "Event not found",
                "status": "Error"
            })
        }
    }
    catch (error) {
        console.log(error)
    }

}


// export const userProfile=async(request,response)=>{


// }
export const editProfile = async (request, response) => {

    const userObject = request.body
    const { phone, city, userAddress } = userObject
    const { email } = request.query
    // console.log(`email is ${email}`)
    // console.log(`phone is ${phone}`)
    // console.log(`address is ${address}`)

    // console.log(`city is ${city}`)
    // response.send("data send")

    try {
        const filterCondition = { userEmail: email }//{modelName:brought from frontend}
        const modifiedData = { $set: { phone: phone, city: city, userAddress: userAddress } }
        const updateStatus = await User.updateOne(filterCondition, modifiedData)//it will return the status of updated object(findOneAndUpdate will return the updated object)
        console.log(`updated status is ${updateStatus}`)
        response.json({ "updateStatus": updateStatus })
    }
    catch (e) {
        console.log(e.message)
    }


}



export const userProfile = async (req, res) => {

    // first method
    // const {email} = req.query //it returns an object


    // second method
    const userEmail = req.query //when we use params we write req.query instead of body
    console.log(userEmail)

    const { email } = userEmail
    // console.log(`Email is ${email}`) 

    try {
        const userObject = await User.findOne({ userEmail: email })  // Select * from User where email = email(xyz@gmail.com)

        return res.status(200).json({ userObject })
    }
    catch (err) {
        console.log(err.message)
    }
}

//userLogin code
export const userLogin = async (request, response) => {
    const userData = request.body

    const { userEmail, userPass } = userData

    try {

        const userObject = await User.findOne({ userEmail: userEmail }) //it will search for one object and it returns a single object
        if (userObject !== null) {
            if (userObject.userPass === userPass) {
                console.log("id matched.");


                return response.json({ "message": "Hello " + userObject.userName, "status": "Success", "token": userObject.userEmail })
            }
            else {
                return response.json({ "message": "Invalid Password" })
            }
        }
        else {
            // console.log("id not matched");

            return response.json({ "message": "email does not exist" })


        }
    } catch (err) {
        console.log("Error: ", err.message)
    }
}


export const registerUser = async (request, response) => {
    try {

        const pic = request.file.filename //it return uploaded file name
        console.log(pic);

        const registerationData = request.body

        const { userName, userPass, phone, userEmail, city, Gender, userAddress } = registerationData;

        console.log(registerationData);

        const userDoc = new User({
            userName: userName,
            userPass: userPass,
            phone: phone,
            userEmail: userEmail,
            city: city,
            Gender: Gender,
            userAddress: userAddress,
            userPic: pic

        })

        await userDoc.save()
        response.status(201).json({ "message": "Registration done successfully" })
    }
    catch (err) {

        console.error("Error:", err.message);
        response.status(500).json({ error: "Server Error" });


    }

}







