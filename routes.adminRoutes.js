const express = require("express");
const db = require("../db");
const { auth, adminOnly, masterOnly } = require("../middleware/authMiddleware");

const router = express.Router();

// só admin+
router.get("/users", auth, adminOnly, (req,res)=>{

  db.all("SELECT id,username,role FROM users",(err,rows)=>{
    res.json(rows);
  });

});

// só MASTER pode deletar
router.delete("/user/:id", auth, masterOnly, (req,res)=>{

  db.run("DELETE FROM users WHERE id=?",[req.params.id]);

  res.json({ok:true});

});

module.exports = router;