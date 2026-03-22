import mongoose from "mongoose";

async function connectToDb() {
    await mongoose.connect(process.env.MONGO_URI)
    try{
        console.log("connected TO the DataBase...")
    }catch(err){
        console.log(err)
    }
}

export default connectToDb