const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const authRoutes = require("./routes/auth");
const expenseRoutes = require("./routes/expense");
const aiRoutes = require("./routes/ai");

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const Port = process.env.PORT || 5000;

app.get("/", (req, res) => {
  res.send(`App is Running`);
});

app.use("/api/auth", authRoutes);
app.use("/api/expense", expenseRoutes);
app.use("/api/ai", aiRoutes);

connectDB();

app.listen(Port, () => {
  console.log(`App is listening on Port ${Port}`);
});
