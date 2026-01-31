const express = require("express");
const router = express.Router();
const controller = require("../controllers/ssrfController");

router.get("/", controller.page);
router.get("/fetch", controller.fetch);

module.exports = router;
