const bcrypt = require("bcrypt");
const db = require("../config/mysql");

exports.page = (req,res)=>{
  res.send(`
    <form method="POST" action="/crypto/register">
      <input name="username"/>
      <input name="password" type="password"/>
      <button>Register</button>
    </form>
  `);
};

exports.register = async (req,res)=>{

  const hash = await bcrypt.hash(req.body.password,10);

  await db.execute(
    "INSERT INTO users(username,password,role) VALUES(?,?,?)",
    [req.body.username, hash, "user"]
  );

  res.send("User securely registered");
};
