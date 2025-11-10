const products=require("../Model/Usermodel")

const Data=require("../API/Reduxapi")





const data=async()=>{

    await products.deleteMany({})

    await products.insertMany(Data)



}

module.exports=data