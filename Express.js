const express = require("express");
const { Pool } = require("pg");

const app = express();
app.use(express.json());

// const pool = new Pool({
//     user: "suadmin",
//     password: "Invensis@123",
//     host: "10.80.5.127",
//     port: 6432,
//     database: "test",
// });

pool
    .query(
        `
  CREATE TABLE IF NOT EXISTS users (
    id SERIAL PRIMARY KEY,
    email VARCHAR(100) UNIQUE NOT NULL,
    full_name VARCHAR(100) NOT NULL,
    password VARCHAR(255) NOT NULL,
    created_at TIMESTAMP DEFAULT NOW()
  )
`,
    )
    .then((data) => console.log("data"))
    .catch((err) => console.error("Table error:", err.message));

// app.post("/data", async (req, res) => {
//     const { email, full_name, password, roles } = req.body;
//     const result = await pool.query(
//         "INSERT INTO users (email, full_name, password, roles) VALUES ($1, $2, $3, $4) RETURNING *",
//         [email, full_name, password, roles],
//     );
//     res.json(result.rows[0]);
// });

app.get("/datas", async (req, res) => {
    const result = await pool.query("SELECT * FROM public.datas");
    console.log(result);
    res.json(result.rows);

});

app.listen(3000, () => console.log("Server on port 3000"));
