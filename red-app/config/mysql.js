const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "9Rohan",
  database: "owasp"
});

db.connect();

module.exports = db;
