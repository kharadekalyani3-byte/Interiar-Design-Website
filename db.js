const mysql = require("mysql2");

const db = mysql.createConnection({
  host: "bfxvvjfbwd1yfjeyh54e-mysql.services.clever-cloud.com",
  user: "uwsqobllthrxg79p",
  password: "h4qsRV53WWKSSeUFXaoK",
  database: "bfxvvjfbwd1yfjeyh54e"
});

db.connect(err => {
  if (err) throw err;
  console.log("MySQL Connected");
});

module.exports = db;
