const User = require("./models/userMongo");

User.create([
  { username: "admin", password: "admin", role: "admin" },
  { username: "user", password: "user", role: "user" }
]).then(() => {
  console.log("Mongo users added");
  process.exit();
});
