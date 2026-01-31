const express = require("express");
const router = express.Router();
const controller = require("../controllers/injectionController");

router.get("/", controller.page);
router.post("/login", controller.login);

module.exports = router;
