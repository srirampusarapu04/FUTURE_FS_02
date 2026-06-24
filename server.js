// server.js

require("dotenv").config();
const mysql = require("mysql2");
const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// MySQL Connection
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME
});

db.connect((err) => {
    if (err) {
        console.log("❌ MySQL Connection Failed:", err);
        return;
    }

    console.log("✅ MySQL Connected Successfully");
});

/* ==========================
   HOME ROUTE
========================== */
app.get("/", (req, res) => {
    res.json({
        message: "CRM Backend Server Running Successfully"
    });
});

/* ==========================
   CREATE NEW LEAD
========================== */
app.post("/api/leads", (req, res) => {

    console.log(req.body);

    const { name, email, phone, source, message, status } = req.body;

    if (!name || !email || !phone) {
        return res.status(400).json({
            success: false,
            message: "Name, Email and Phone are required"
        });
    }

    const sql = `
        INSERT INTO leads (name, email, phone, source, message, status)
        VALUES (?, ?, ?, ?, ?, ?)
    `;

    db.query(
        sql,
        [name, email, phone, source, message, status],
        (err, result) => {

            if (err) {
                console.log(err);

                return res.status(500).json({
                    success: false,
                    message: "Error saving lead"
                });
            }

            res.status(201).json({
                success: true,
                message: "Lead saved successfully"
            });
        }
    );
});

/* ==========================
   GET ALL LEADS
========================== */
app.get("/api/leads", (req, res) => {

    const sql = "SELECT * FROM leads";

    db.query(sql, (err, results) => {

        if (err) {
            console.log(err);

            return res.status(500).json({
                success: false,
                message: "Error fetching leads"
            });
        }

        res.status(200).json({
            success: true,
            count: results.length,
            data: results
        });
    });
});

/* ==========================
   START SERVER
========================== */
app.listen(PORT, () => {
    console.log(`🚀 CRM Server running on http://localhost:${PORT}`);
});