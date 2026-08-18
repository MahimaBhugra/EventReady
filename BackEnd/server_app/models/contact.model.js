import mongoose from "mongoose"

//making structure
const contactSchema=new mongoose.Schema({ //making object of the schema class given inside mongoose

userName:{
    type:String,
    required:true

},

userEmail:{
    type:String,
    required:true
},

userQuery:{
    type:String,
    required:true
},

//default and required cannot be used simultaneously
date:{
    type:String,
    default:() => new Date().toISOString().split('T')[0]
},

})
const contact=mongoose.model("contact",contactSchema) //name of the model is contact

export default contact

