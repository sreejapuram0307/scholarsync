const express = require("express");
const router = express.Router();
const controller = require("../controllers/scholarshipController");

router.post("/add", controller.addScholarship);
router.get("/active", controller.getActiveScholarships);

module.exports = router;
