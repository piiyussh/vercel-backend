const express = require("express");
const cors = require("cors");

const pasteRoutes = require("./routes/pasteRoutes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/paste", pasteRoutes);

module.exports = app;
