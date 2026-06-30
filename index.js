const express = require("express");
require("dotenv").config();

const app = express();
const port = process.env.PORT || 4000

app.get("/", (req, res) => {
    res.send("hey wasi this side");
});

app.get("/home", (req, res) => {
    res.send("<h1>wasi khan home page</h1>");
});

app.listen(port, () => {
    console.log(`Example app is listening on port ${port}`);
});