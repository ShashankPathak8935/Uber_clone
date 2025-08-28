const dotenv = require("dotenv");
dotenv.config();
const express = require("express");
const cors = require("cors");
const app = express();
app.use(cors());
const connectToDb = require("./db/db");
connectToDb();
const userRoutes = require("./routes/user.routes");

app.get("/", (req, res, next) => {
  res.send("hello world");
});
app.use(express.json());
app.use(express.urlencoded({extended:true}));
app.use("/users", userRoutes);

module.exports = app;
