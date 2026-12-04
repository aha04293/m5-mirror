const express = require("express");
const app = express();
const port = process.env.PORT || 8080;

app.get("/", (req, res) => res.send("nodejs-ex served from mirror\n"));
app.get("/health", (req, res) => res.send("ok\n"));

app.listen(port, () => console.log(`listening on ${port}`));
