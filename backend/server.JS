const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");
const connectDB = require("./db");

dotenv.config();
const app = express();

// Connect to MongoDB
connectDB();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use("/api/auth", require("./routes/auth"));
app.use("/api/courses", require("./routes/courses"));
app.use("/api/admin", require("./routes/admin"));

app.get("/", (req, res) => {
  res.send("Server + MongoDB Connected");
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
