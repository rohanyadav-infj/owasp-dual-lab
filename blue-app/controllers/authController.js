const bcrypt = require("bcrypt");
const db = require("../config/mysql");

exports.page = (req, res) => {
  res.send(`
    <h3>Secure Login</h3>
    <form method="POST" action="/auth/login">
      <input name="username"/>
      <input name="password" type="password"/>
      <button>Login</button>
    </form>
  `);
};

exports.login = async (req, res) => {

  const [rows] = await db.execute(
    "SELECT * FROM users WHERE username=?",
    [req.body.username]
  );

  if(rows.length === 0) return res.send("Invalid credentials");

  const valid = await bcrypt.compare(req.body.password, rows[0].password);

  if(!valid) return res.send("Invalid credentials");

  req.session.user = rows[0];
  res.send("Secure login success");
};
