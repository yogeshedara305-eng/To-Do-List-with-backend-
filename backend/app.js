const express=require("express")
const path=require("path")
const cookieParser=require("cookie-parser")
const { connections } = require("./models/database");
const validatetor=require("validator")
const { validdata } = require("./utilities/validator");
const app=express()
const { usermodle } = require("./config/schema");
app.use(cookieParser())
app.use(express.json())
app.use(express.static(path.join(__dirname, "../fortend")));
app.post("/storedata",async(req,res)=>{
        try{
            validdata(req)
            const data=await new usermodle({
                message:req.body.text
            }

            )
            await data.save()
            res.status(200).json({
                message:req.body.message
            })
        }
        catch(err){
            console.log(err.message)
            res.status(400).json({error:err.message})
        }
})
app.get("/getdata",async(req,res)=>{
    const data=await usermodle.find({})
    res.json(data)
})
connections().then(()=>{
    console.log("database is connected")
    app.listen(3000,()=>{
        console.log("server is connected at 3000")
    })
})