const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");

router.get("/", controller.loginPage);
router.post("/login", controller.login);

module.exports = router;


router.get("/profile", controller.profile);
router.get("/bruteforce", controller.bruteforce);
