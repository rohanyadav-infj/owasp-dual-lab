const mysql = require("mysql2");

const pool = mysql.createPool({
  host: "localhost",
  user: "root",
  password: "9Rohan",   
  database: "owasp_secure",
  waitForConnections: true
});

module.exports = pool.promise();
