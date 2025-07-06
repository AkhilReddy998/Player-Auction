// server.ts (Live Bidding Socket Server)

import express from "express";
import http from "http";
import { Server } from "socket.io";
import cors from "cors";

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

app.use(cors());

interface Player {
  id: string;
  name: string;
  basePrice: number;
}

let currentPlayer: Player | null = null;
let currentBid: number = 0;

io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  // Send current player if available
  if (currentPlayer) {
    socket.emit("player", currentPlayer);
    socket.emit("bid-update", currentBid);
  }

  socket.on("place-bid", (amount: number) => {
    if (amount > currentBid) {
      currentBid = amount;
      io.emit("bid-update", currentBid);
    }
  });

  socket.on("next-player", (player: Player) => {
    currentPlayer = player;
    currentBid = player.basePrice;
    io.emit("player", currentPlayer);
    io.emit("bid-update", currentBid);
  });

  socket.on("end-bid", () => {
    io.emit("end-bid");
    currentPlayer = null;
    currentBid = 0;
  });

  socket.on("disconnect", () => {
    console.log("User disconnected:", socket.id);
  });
});

const PORT = process.env.SOCKET_PORT || 5001;
server.listen(PORT, () => {
  console.log(`Live bidding server running on port ${PORT}`);
});
