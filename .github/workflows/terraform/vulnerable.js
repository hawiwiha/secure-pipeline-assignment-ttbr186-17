const { exec } = require("child_process");

function runCommand(userInput) {
  exec("ls " + userInput);
}

function calculate(expression) {
  return eval(expression);
}

module.exports = { runCommand, calculate };