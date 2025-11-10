const mongoose = require("mongoose")
const userModel = mongoose.Schema({
    name:String,
    email:{type:String,unique:true},
    password:String,
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    }
})

const loginmodel = mongoose.model("loginmodel",userModel)
module.exports = {loginmodel}