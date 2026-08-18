import { addFeedback ,registerUser, userLogin ,editProfile,userProfile,displayTemplate,customizedItems,userCustomizedItems,deleteCustomItem,loginTemplate,templateCards,getChecklist,userLists,listCards , checkUserLists,addName,deleteUserChecklist} from "../controller/user_controller.js"; //write.js explicitly
import express from "express"
import { image_upload } from "../middleware/doc_upload_middleware.js";

const userRoute=express.Router()//Router will give all the authorities to create routes to commonRoute

userRoute.post("/addFeedback",addFeedback)
userRoute.post("/userRegisteration",image_upload,registerUser)
userRoute.post("/userLogin",userLogin)
userRoute.get("/userProfile",userProfile)
userRoute.put("/UserEditProfile",editProfile)
 userRoute.get("/displayTemplate",displayTemplate)
userRoute.post("/userCustomization",customizedItems)
userRoute.get("/getCustomItems",userCustomizedItems)
userRoute.delete("/deleteCustomItem",deleteCustomItem)
userRoute.get("/loginTemplate",loginTemplate)
userRoute.get("/showTemplateCards",templateCards)
userRoute.get("/getChecklist",getChecklist)
userRoute.post("/userLists",userLists)
userRoute.get("/getListCards",listCards)
userRoute.get("/checkUserList",checkUserLists)
userRoute.put("/addName",addName)
userRoute.delete("/deleteUserChecklist",deleteUserChecklist)


export default userRoute //commonRoute has all the routes

