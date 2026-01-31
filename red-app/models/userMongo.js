const mongoose = require("../config/mongo");

const UserSchema = new mongoose.Schema({
  username: String,
  password: String,
  role: String
});

module.exports = mongoose.model("MongoUser", UserSchema);
