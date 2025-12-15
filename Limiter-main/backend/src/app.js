const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/user", require("./routes/user.routes"));
app.use("/api/usage", require("./routes/usage.routes"));

module.exports = app;
