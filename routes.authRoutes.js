const express = require("express");
const bcrypt = require("bcrypt");
const db = require("../db");
const { generateToken } = require("../auth");

const router = express.Router();

router.post("/login", (req,res)=>{

  const { username, password } = req.body;

  db.get(
    "SELECT * FROM users WHERE username=?",
    [username],
    async (err,user)=>{

      if(!user) return res.json({error:"User não existe"});

      const ok = await bcrypt.compare(password,user.password);

      if(!ok) return res.json({error:"Senha inválida"});

      const token = generateToken(user);

      res.json({
        token,
        user:{
          username:user.username,
          role:user.role
        }
      });

    }
  );

});

module.exports = router;