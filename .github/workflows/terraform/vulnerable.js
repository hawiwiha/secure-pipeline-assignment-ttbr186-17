const crypto = require("crypto");

// Strong, salted password hashing instead of MD5
function hashPassword(password, salt) {
  return crypto.scryptSync(password, salt, 64).toString("hex");
}

// Plain arithmetic instead of eval on user input
function add(a, b) {
  return Number(a) + Number(b);
}

module.exports = { hashPassword, add };