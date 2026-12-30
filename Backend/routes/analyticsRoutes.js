const express = require("express");
const router = express.Router();    

const {protect} = require("../middleware/authmiddl.js");
const {admin} = require("../middleware/adminMiddle.js");
const {getAdminStats} = require("../controllers/analyticsController.js");

console.log("Protect:", typeof protect, protect);
console.log("Admin:", typeof admin, admin);
console.log("getAdminStats:", typeof getAdminStats, getAdminStats);

router.get("/", protect, admin, getAdminStats);


module.exports = router;
