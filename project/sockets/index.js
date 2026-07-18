import { Server } from "socket.io";
import { verifyToken } from "../middleware/auth.js";
import { setupChatSocket } from "./chatSocket.js";
import Message from "../models/Message.js";

const ROOM = "egypt-vs-newzealand";

export function initSockets(server) {
  const io = new Server(server, { cors: { origin: "*" } });

  const fansNamespace = io.of("/fans");
  const modNamespace  = io.of("/moderator");

  // JWT middleware for /fans
  fansNamespace.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      const decoded = verifyToken(token);
      if (decoded.role !== "fan" && decoded.role !== "moderator")
        return next(new Error("unauthorized"));
      socket.user = decoded;
      next();
    } catch {
      next(new Error("unauthorized"));
    }
  });

  setupChatSocket(fansNamespace);

  // JWT middleware for /moderator
  modNamespace.use((socket, next) => {
    try {
      const token = socket.handshake.auth.token;
      const decoded = verifyToken(token);
      if (decoded.role !== "moderator") return next(new Error("unauthorized"));
      socket.user = decoded;
      next();
    } catch {
      next(new Error("unauthorized"));
    }
  });

  // Moderator actions
  modNamespace.on("connection", (socket) => {
    console.log("Mod connected:", socket.id);

    socket.on("clearMessages", async () => {
      await Message.deleteMany({ room: ROOM });
      fansNamespace.to(ROOM).emit("messagesCleared");
    });
  });
}
