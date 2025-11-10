const mongoose=require("mongoose")
const db="mongodb+srv://redux:1234@cluster0.fwv4t0x.mongodb.net/redux?appName=Cluster0"
mongoose.connect(db,{}).then(()=>console.log("connection start")).catch((e)=>console.log("db error",e.messsage))
