import { config } from "dotenv";
config()
import app from "./src/app.js";
import connectToDb from "./src/config/database.js";


const PORT =process.env.PORT
connectToDb()

app.listen(PORT,()=>{
    try{
        console.log(`server is running on Port no.${PORT}`)
    }catch(err){
        console.log(err)
    }
})