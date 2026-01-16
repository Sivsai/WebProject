import pkg from "pg";
const { Pool } = pkg;
import { env } from "../config/env.js";
const pool = new Pool({

  host: env.db.host,
  port: env.db.port,
  user: env.db.user,
  password: env.db.password,
  database: env.db.database
});

pool.connect()
  .then(client => {
    console.log("Connected to PostgreSQL");
    client.release();
  })
  .catch(err => {
    console.error("Failed to connect to DB", err);
    process.exit(1);
  });


export default pool;
