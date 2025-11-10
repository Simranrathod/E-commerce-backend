const Admin=require("../Model/Usermodel")
const bcrypt=require("bcrypt");
const Addadmin=async(req,res)=>{
    const{name,price,rating,review,desc,img,subcategory,category}=req.body
    try{
        const newAdmin=new Admin({name,price,rating,review,desc,img,subcategory,category});
        await newAdmin.save()
        res.status(200).json(newAdmin)
    }
    catch(err)
    {
    res.status(500).json({ error: err.message });
    }
}
// <---------------------------------------------------->
const getAdmin=async(req,res)=>{
    try{
        const admin=await admin.find()
          return res.status(200).json({
            message:"user fetched sucessful",
            admin

    })}
     catch (err) {
    res.status(500).json({ error: err.message });
  }
}
// <-------------------------------->
    const updateAdmin=async(req,res)=>{
      const {id}=req.params;
       const{name,price,rating,review,desc,img,subcategory,category}=req.body;
       try{
        const updateadmin=await Admin.findByIdAndUpdate(id,{name,price,rating,review,desc,img,subcategory,category} ,{new:true});
       
       if(!updateadmin){
        return res.status(404).json({
          message:"user not found"
        })
       }
       return res.status(200).json({
        message:"update successful",
        updateadmin
       })
      }
      catch(err)
      {
        return res.status(500).json({error:err.message})
      }

    }
// <---------------------------------------->
const deleteadmin=async(req,res)=>{
  const {id}=req.params
  try{
    const deleteadmin=await Admin.findByIdAndDelete(id);
    if(!deleteadmin)
    {
      return res.status(404).json({
        message:"user not found"
      });
    }
    return res.status(200).jso({message:"employee delete succesfully"})
  }
  catch(err)
  {
    res.status(500).json({error:err.message})
  }
}

module.exports={Addadmin,getAdmin,updateAdmin,deleteadmin}