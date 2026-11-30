// Entry point of the Express API
const express = require("express");
const cors = require("cors");
const { waitForDb } = require("./config/db");

const app = express();
app.use(cors());         // allow the React app (different port) to call this API
app.use(express.json()); // parse JSON request bodies

// Routes
app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/products", require("./routes/productRoutes"));
app.use("/api/orders", require("./routes/orderRoutes"));

app.get("/", (req, res) => res.json({ message: "Shop API is running" }));

const PORT = process.env.PORT || 5000;

// Wait for MySQL first, then start listening
waitForDb()
  .then(() => app.listen(PORT, () => console.log(`Server running on port ${PORT}`)))
  .catch((err) => {
    console.error(err.message);
    process.exit(1);
  });
