import mongoose from "mongoose"

//making structure
const userlistSchema=new mongoose.Schema({ //making object of the schema class given inside mongoose



eventName:{
    type:String,
    required:true,
   
},

eventDescription:{
    type:String,
  
},

userEmail:{
    type:String,
    required:true
}


})
const UserList=mongoose.model("UserList",userlistSchema) //name of the model is Admin




export default UserList

