// app.js
const express = require("express");
const pool = require("./db/db");
require("dotenv").config();
const categoryRoutes = require("./routes/categoryRoutes");
const itemRoutes = require("./routes/itemRoutes");

const app = express();
app.use(express.json());

app.set("view engine", "ejs");
app.use(express.urlencoded({ extended: true }));
// Route: Test database connection
app.use('/', categoryRoutes);
app.use('/categories/:categoryId/items', itemRoutes);

// Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
