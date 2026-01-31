const mongoose = require("../config/mongo");

const UserSchema = new mongoose.Schema({
  username: { type: String, required: true },
  password: { type: String, required: true },
  role: { type: String, default: "user" }
});

module.exports = mongoose.model("SecureUser", UserSchema);
