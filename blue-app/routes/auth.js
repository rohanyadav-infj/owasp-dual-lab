const express = require("express");
const router = express.Router();
const controller = require("../controllers/authController");
const limiter = require("../middleware/rateLimiter");

router.get("/", controller.page);
router.post("/login", limiter, controller.login);

module.exports = router;
