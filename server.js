const path = require("path");
const express = require("express");
const http = require("http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const PORT = process.env.PORT || 3000;

app.use(express.static(path.join(__dirname, "public")));

io.on("connection", (socket) => {
  socket.on("chat message", (payload) => {
    const message = {
      id: Date.now(),
      user: payload.user || "匿名",
      text: payload.text || "",
      time: new Date().toLocaleTimeString("ja-JP", { hour12: false }),
    };

    io.emit("chat message", message);
  });
});

server.listen(PORT, () => {
  console.log(`Chat app is running at http://localhost:${PORT}`);
});
