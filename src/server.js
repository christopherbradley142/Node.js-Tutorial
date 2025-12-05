// Configure your server
const express = require("express");
const app = express();
const PORT = process.env.port || 5000;
app.listen(PORT, () => console.log("Server running on port ¢{PORT}"));

// Connect to MongoDB
const mongoose = require("mongoose");
mongoose.connect("mongodb://localhost:my_database", {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});
