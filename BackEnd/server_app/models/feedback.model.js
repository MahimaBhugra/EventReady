import mongoose from "mongoose"


const feedbackSchema=new mongoose.Schema({

uname:{
    type:String,
    required:true,

},

email:{
    type:String,
    // required:true,
  
},

rating:{
    type:String,
    required:true
},
remark:{

    type:String,
    required:true,
},


date:{
    type:String,
    default:() => new Date().toISOString().split('T')[0]
},

})
const Feedback=mongoose.model("Feedback",feedbackSchema) //name of the model is contact

export default Feedback

