import { addContact ,allFeedbacks,EventDetails } from "../controller/common_controller.js"; //write.js explicitly
import express from "express"

const commonRoute=express.Router()//Router will give all the authorities to create routes to commonRoute

commonRoute.post("/addContact",addContact);

commonRoute.post("/addContact",addContact)
commonRoute.get("/allFeedbacks",allFeedbacks);
commonRoute.get("/getEventDetails",EventDetails)


export default commonRoute //commonRoute has all the routes