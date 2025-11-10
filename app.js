const express=require("express");
require("./DB/Connection.js")
const server=express();
server.use(express.json());
const model1=require("./Model/Usermodel.js")
const default1=require("./Default/Default.js")

const cors = require("cors")
server.use(cors())
default1()
// server.use("/api")
server.get("/getProduct",async(req,res)=>{
    try{
        const data1=await model1.find({})
        res.json(data1)
    }
    catch(err){

        res.json(err.message)

    }
})
server.use("/admin",require("./Router/Router.js"))
server.use("/user",require("./Router/Loginroute.js"))
server.listen(8067,()=>{
      console.log("server run at: http://localhost:8067");

})