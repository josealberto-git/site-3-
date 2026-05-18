const jwt = require("jsonwebtoken");

const SECRET = "super_secret_key_123";

function auth(req,res,next){

  const token = req.headers.authorization;

  if(!token) return res.json({error:"Sem token"});

  try{

    const decoded = jwt.verify(token.split(" ")[1], SECRET);

    req.user = decoded;

    next();

  }catch(e){
    res.json({error:"Token inválido"});
  }

}

function adminOnly(req,res,next){

  if(req.user.role === "cliente"){
    return res.json({error:"Sem permissão"});
  }

  next();
}

function masterOnly(req,res,next){

  if(req.user.role !== "master"){
    return res.json({error:"Acesso negado (somente master)"});
  }

  next();
}

module.exports = { auth, adminOnly, masterOnly };