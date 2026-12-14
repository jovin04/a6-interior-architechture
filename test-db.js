const mysql = require("mysql2/promise");
(async () => {
  try {
    const c = await mysql.createConnection({ host: process.env.DB_HOST, port: process.env.DB_PORT || 3306, user: process.env.DB_USER, password: process.env.DB_PASSWORD, database: process.env.DB_NAME });
    const [rows] = await c.query("SHOW TABLES");
    console.log("Connected. Tables:", rows);
  } catch (e) { console.log("Failed:", e.code, e.message); }
  process.exit();
})();