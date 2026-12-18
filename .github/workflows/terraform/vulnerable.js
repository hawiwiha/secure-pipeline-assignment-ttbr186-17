const express = require("express");
const childProcess = require("child_process");
const crypto = require("crypto");

const app = express();

// Command injection: user input goes straight into a shell command
app.get("/run", (req, res) => {
  childProcess.exec("ls " + req.query.dir, (err, out) => {
    res.send(out);
  });
});

// Cross-site scripting: user input written straight into the response
app.get("/hello", (req, res) => {
  res.send("<h1>Hello " + req.query.name + "</h1>");
});

// Code injection: eval on user input
app.get("/calc", (req, res) => {
  res.send(String(eval(req.query.expr)));
});

// Weak hashing algorithm
function hashPassword(password) {
  return crypto.createHash("md5").update(password).digest("hex");
}

module.exports = { app, hashPassword };