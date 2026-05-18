const express = require("express");
const cors = require("cors");
const http = require("http");
const { Server } = require("socket.io");

const authRoutes = require("./routes/authRoutes");
const adminRoutes = require("./routes/adminRoutes");

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: { origin: "*" }
});

app.use(cors());
app.use(express.json());

// 🔥 SOCKET (NOTIFICAÇÕES EM TEMPO REAL)
io.on("connection", (socket) => {
  console.log("Usuário conectado");

  socket.on("support_message", (msg) => {
    io.emit("notification", {
      type: "support",
      message: msg
    });
  });
});

// 🌐 ROTAS
app.use("/auth", authRoutes);
app.use("/admin", adminRoutes);

// 🧠 TESTE
app.get("/", (req, res) => {
  res.send("🚀 API rodando com JWT + Socket + Admin");
});

// 🚀 START SERVER
server.listen(3000, () => {
  console.log("🔥 Servidor rodando em http://localhost:3000");
});