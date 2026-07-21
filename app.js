// app.use("/students", studentRoutes);     
// // now because of this each student route will start from /students

// app.use(express.json());
// // we added middleware  -  express
// // when client send json it convert it into json object.


const express = require("express");
const dotenv = require("dotenv");

// Load environment variables
dotenv.config();

// Connect to database
require("./config/db");

const app = express();

// Middleware
app.use(express.json());

// Test Route
app.get("/", (req, res) => {
    res.send("Server is Running...");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
