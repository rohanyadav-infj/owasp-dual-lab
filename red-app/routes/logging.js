const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.send("Login attempts are NOT being logged. Monitoring disabled.");
});

module.exports = router;
