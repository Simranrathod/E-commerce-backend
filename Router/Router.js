const express=require("express")
const router =express.Router();
const{Addadmin,getAdmin,updateAdmin,deleteadmin}=require("../Controller/Admincontroller");
router.get("/get",getAdmin)
router.post("/add",Addadmin)
router.put("/update/:id",updateAdmin)
router.delete("/delete/:id",deleteadmin)

module.exports=router;