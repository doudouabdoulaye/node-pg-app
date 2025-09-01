import pkg from "pg";
const { Pool } = pkg;

export const pool = new Pool({
  user: "doudou",
  host: "localhost",
  database: "taskmanager",
  password: "Fariss@2025",
  port: 5432,
});
