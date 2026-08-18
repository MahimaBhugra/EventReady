import contact from "../models/contact.model.js"
import Admin from "../models/admin.model.js"
import Feedback from "../models/feedback.model.js"
import Event from "../models/eventTemplate.model.js"







export const adminLogin = async (request, response) => {
    const adminData = request.body

    const { email, password } = adminData


    try {

        const adminObject = await Admin.findOne({ email: email }) //it will search for one object and it returns a single object
        if (adminObject !== null) {
            if (adminObject.password === password) {
                console.log("id matched.");


                return response.json({ "message": "Hello Mahima", "status": "Success", "token": adminObject.email })
            }
            else {
                return response.json({ "message": "Invalid Password" })
            }
        }
        else {
            // console.log("id not matched");

            return response.json({ "message": "email does not exist" });


        }
    } catch (err) {
        console.log("Error: ", err.message);
    }
}

//------------Feedbacks Listing Code------------
export const allFeedbacks = async (request, response) => {

    try {
        //select * from contact it will return all the rows
        const feedbackDocs = await Feedback.find(); //it will return all the documents(contactDocs is an array that will contain all the objects)
        console.log(feedbackDocs);
        response.json({ "Feedbacks": feedbackDocs });


    }

    catch (err) {

        console.log(err.message)
    }


}

export const allContacts = async (request, response) => {
    try {
        //select * from contact it will return all the rows
        const contactDocs = await contact.find() //it will return all the documents(contactDocs is an array that will contain all the objects)
        console.log(contactDocs);
        response.json({ "contactQuery": contactDocs })


    }

    catch (err) {

        console.log(err.message)
    }


}


export const createEvent = async (req, res) => {
    try {
      console.log("=== Incoming Form Data ===");
      console.log("Text Fields:", req.body);
      console.log("Uploaded Files:", req.files);
  
      const { name, category, description } = req.body;
  
      // Parse items array from body
      const parsedItems = Array.isArray(req.body.items)
        ? req.body.items
        : JSON.parse(req.body.items); // in case it comes as a JSON string
   
      // Map uploaded images using their fieldnames
      const imageMap = {};
      req.files.forEach(file => {
        imageMap[file.fieldname] = file.filename; // fieldname like 'items[0][image]'
      });
  
      const items = parsedItems.map((item, index) => ({
        name: item.name,
        priority: item.priority,
        itemLink: item.itemLink,
        image: imageMap[`items[${index}][image]`] || ''
      }));
  
      // Debug
      console.log("✅ Final items:", items);
  
      // Save to DB
      const newEvent = new Event({
        name,
        category,
        description,
        items
      });
  
      await newEvent.save();
  
      res.status(201).json({ message: 'Event created successfully', event: newEvent });
    } catch (err) {
      console.error("🚨 Error in createEvent controller:", err.message);
      res.status(500).json({ error: err.message });
    }
  };