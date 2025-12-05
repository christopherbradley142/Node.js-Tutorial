// 1. Configure your server
const express = require("express");
const app = express();
const PORT = process.env.port || 5000;
app.listen(PORT, () => console.log("Server running on port ¢{PORT}"));

// 2. Connect to MongoDB
const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:my_database", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

// 3. Create API-Endpoints
app.get("api/data", (req, res) => {
  // Fetch Data from MongoDB
  res.json({ message: "Data fetched successfully" });
});
