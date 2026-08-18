import mongoose from "mongoose"

//making structure
const customizationSchema=new mongoose.Schema({ //making object of the schema class given inside mongoose



userEmail:{
    type:String,
    required:true,
   
},

itemName:{
    type:String,
   required:true,
},

templateName:{
    type:String,
    required:true,
   
},
itemImage:{
    type:String,
//    required:true,

},

itemLink:{
    type:String,
//    required:true,


},
status:{
    type:String,
   required:true,

   
},

userName:{
    type:String,
//    required:true,

   
}

})
const Customization=mongoose.model("Customization",customizationSchema) //name of the model is Admin




export default Customization

