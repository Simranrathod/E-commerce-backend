const express = require('express');
const router = express.Router();
const {saveUser,login,logout,verifyAdmin} = require('../Controller/Logincontroller')

router.post("/save",saveUser);
router.post("/login",login);
router.post("/logout",logout);
router.get("/admin-only",verifyAdmin)

module.exports = router;