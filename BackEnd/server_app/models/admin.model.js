import mongoose from "mongoose"

//making structure
const adminSchema=new mongoose.Schema({ //making object of the schema class given inside mongoose



email:{
    type:String,
    required:true
},

password:{
    type:String,
    required:true
},

})
const Admin=mongoose.model("Admin",adminSchema) //name of the model is Admin




export default Admin

