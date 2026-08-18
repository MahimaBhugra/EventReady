import express from "express"
import { allContacts ,allFeedbacks,createEvent} from "../controller/admin_controller.js"
import {adminLogin} from "../controller/admin_controller.js"
import upload from '../middleware/multerConfig.js';

const adminRoute=express.Router()
adminRoute.post("/adminLogin",adminLogin)



adminRoute.get("/allContacts",allContacts)

adminRoute.get("/allFeedbacks", allFeedbacks)
adminRoute.post('/events', upload.any(), createEvent);



export default adminRoute