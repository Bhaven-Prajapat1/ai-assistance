const express = require("express");
const cookiesParser = require("cookie-parser");
const chatRoutes = require("./routes/chat.route");

const app = express();


app.use(express.json());
app.use(cookiesParser());

app.use("/api/chat", chatRoutes);

module.exports = app;
