const MongoUser = require("../models/userMongo");

exports.page = (req, res) => {
  res.send(`
    <h3>NoSQL Login</h3>
    <form method="POST" action="/injection/login">
      <input name="username" placeholder="username"/>
      <input name="password" placeholder="password"/>
      <button>Login</button>
    </form>
  `);
};

exports.login = async (req, res) => {

  let username = req.body.username;
  let password = req.body.password;

  try {
    username = JSON.parse(username);
  } catch(e){}

  try {
    password = JSON.parse(password);
  } catch(e){}

  const user = await MongoUser.findOne({
    username: username,
    password: password
  });

  if(user){
    res.send("Logged in as " + user.username);
  } else {
    res.send("Login failed");
  }
};
