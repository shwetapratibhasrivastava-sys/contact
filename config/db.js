import mongoose from "mongoose";


const connectDb=async()=>{
   if(!process.env.MONGO_URI){
    return console.log("MongoDb is not accessible")
   }
   try {
    await mongoose.connect(process.env.MONGO_URI)
    console.log("MongoDb connected....")
   } catch (error) {
    console.log(error.message)
   }
}

export default connectDb