// test-db.js
import mysql from "mysql2/promise";
import dotenv from "dotenv";

dotenv.config();

const main = async () => {
  try {
    const pool = await mysql.createPool({
      host: process.env.DB_HOST,
      port: process.env.DB_PORT,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD,
      database: process.env.DB_NAME,
    });

    const [rows] = await pool.query(
      "SELECT DATABASE() AS base, @@hostname AS servidor"
    );
    console.log(rows);
    process.exit(0);
  } catch (err) {
    console.error("❌ Error al conectar:", err.message);
    process.exit(1);
  }
};

main();
