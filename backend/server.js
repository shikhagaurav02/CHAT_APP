import express from 'express'
import mongoose from 'mongoose'
import dotenv from 'dotenv'
import cors from 'cors'

dotenv.config();

const app=express();

app.use(cors());
app.use(express.json());

const PORT=process.env.PORT

app.get("/",(req,res)=>{
    res.send("<h1>Welcome to chatapp</h1>") 
})


mongoose
.connect(process.env.MONGO_URI)
.then(()=>console.log("MongoDB connected"))
.catch((error)=>console.log(error));


app.listen(process.env.PORT,()=>{
    console.log(`server is running on ${PORT}`);
    
});

