const db = require("../config/mysql");

exports.loginPage = (req, res) => {
  res.send(`
    <form method="POST" action="/auth/login">
      <input name="username" placeholder="username"/>
      <input name="password" placeholder="password"/>
      <button>Login</button>
    </form>
  `);
};

exports.login = (req, res) => {
  const { username, password } = req.body;

  const query = `SELECT * FROM users WHERE username='${username}' AND password='${password}'`;

  db.query(query, (err, result) => {

    if (err) {
      // intentionally leak error (security misconfiguration)
      return res.send(err.sqlMessage);
    }

    if(result.length > 0){
      req.session.user = result[0];
      res.send("Logged in as " + result[0].username);
    } else {
      res.send("Login failed");
    }
  });
};

exports.profile = (req, res) => {

  const userId = req.query.id;

  const query = `SELECT * FROM users WHERE id=${userId}`;

  db.query(query, (err, result) => {

    if(err){
      return res.send(err.sqlMessage);
    }

    if(result.length > 0){
      res.send(result[0]);
    } else {
      res.send("User not found");
    }
  });
};
exports.bruteforce = (req, res) => {
  res.send("Unlimited login attempts allowed. No rate limiting implemented.");
};
