const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors:{ origin:"*" }
});

io.on("connection",(socket)=>{

  console.log("Usuário conectado");

  socket.on("newSupport",(data)=>{
    io.emit("notification",{
      type:"support",
      message:data
    });
  });

});

server.listen(3000);