import mysql from "mysql2/promise";

// One shared connection pool (kept across hot reloads in development)
const g = globalThis;
export const pool =
  g._pool ||
  (g._pool = mysql.createPool({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT || 3306),
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 5,
    dateStrings: true, // dates come back as "2026-08-10" text
    charset: "utf8mb4",
  }));
