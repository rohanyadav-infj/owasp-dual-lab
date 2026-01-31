const express = require("express");
const router = express.Router();
const controller = require("../controllers/cryptoController");

router.get("/", controller.page);
router.post("/register", controller.register);

module.exports = router;
