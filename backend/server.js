const express = require("express");
const mongoose = require("mongoose");
const dotenv = require("dotenv");
const cors = require("cors");

const itemRoutes = require("./routes/itemRoutes");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

// Main API route
app.use("/api/items", itemRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("FindIt API is Running Successfully");
});

// Connect to MongoDB
mongoose
    .connect(process.env.MONGODB_URI)
    .then(() => {
        console.log("MongoDB Connected Successfully");

        const PORT = process.env.PORT || 5000;

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    })
    .catch((error) => {
        console.error("MongoDB Connection Failed:", error.message);
    });