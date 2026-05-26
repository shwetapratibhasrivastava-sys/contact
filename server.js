import express from "express"
import cors from "cors"
import dotenv from "dotenv"
import connectDb from "./config/db.js"
import route from "./routes/contactRoute.js"

dotenv.config()

const app=express()
 
connectDb()

app.use(cors())
app.use(express.json())

app.get("/",(req,res)=>{
    res.json("api is running")
})
app.use("/api/contact",route)

const PORT=process.env.PORT||5000

app.listen(PORT,()=>{
    console.log(`SERVER IS LISTENING ON PORT ${PORT}`)
})