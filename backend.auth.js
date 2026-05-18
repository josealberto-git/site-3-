const jwt = require("jsonwebtoken");

const SECRET = "super_secret_key_123";

function generateToken(user){
  return jwt.sign(
    {
      id: user.id,
      username: user.username,
      role: user.role
    },
    SECRET,
    { expiresIn: "2h" }
  );
}

function verifyToken(token){
  return jwt.verify(token, SECRET);
}

module.exports = { generateToken, verifyToken };