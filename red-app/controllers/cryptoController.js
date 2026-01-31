const db = require("../config/mysql");
const crypto = require("crypto");

exports.page = (req, res) => {
  res.send(`
    <h3>Crypto Lab</h3>

    <form method="POST" action="/crypto/register">
      <input name="username" placeholder="username"/>
      <input name="password" placeholder="password"/>
      <button>Register</button>
    </form>
  `);
};

exports.register = (req, res) => {

  const { username, password } = req.body;

  // 🔥 Weak token generation
  const token = crypto.randomBytes(4).toString("hex");

  // 🔥 Plaintext password storage
  const query = `INSERT INTO users(username,password,role) 
                 VALUES('${username}','${password}','user')`;

  db.query(query, (err) => {

    if(err){
      return res.send(err.sqlMessage);
    }

    res.send(`
      User created.<br>
      Password stored in plaintext.<br>
      Weak token generated: ${token}
    `);
  });
};
