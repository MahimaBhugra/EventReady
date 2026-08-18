import mongoose from "mongoose"


const DB_URL=process.env.DB_URL

const dbConnect=async()=>{


    try{
       const connection= await mongoose.connect(DB_URL)
       console.log("connection established with database")
    }

    catch(error)
    {
        console.log(error.message)
    }
}

export default dbConnect

