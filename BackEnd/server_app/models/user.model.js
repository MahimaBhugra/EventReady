import mongoose from "mongoose"

//making structure
const userRegisterationSchema=new mongoose.Schema({ //making object of the schema class given inside mongoose

userName:{
    type:String,
    required:true

},
userPass:{
    type:String,
    required:true
},

phone:{
    type:String,
    required:true
},

userEmail:{
    type:String,
    required:true,
   unique:true
  

},


city:{
    type:String,
    required:true
},



Gender:{
    type:String,
    required:true,
},




userAddress:{
    type:String,
    required:true
},

userPic:{type:String ,required:true},
//default and required cannot be used simultaneously

date:{
    type:String,
    default:() => new Date().toISOString().split('T')[0]
},

})
const User=mongoose.model("User",userRegisterationSchema) //name of the model is User

export default User

