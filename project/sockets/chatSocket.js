import Message from "../models/Message.js";

const onlineUsers = new Map();
const ROOM = "egypt-vs-newzealand";

export function setupChatSocket(fansNamespace) {
  fansNamespace.on("connection", async (socket) => {
    const { username } = socket.user;

    socket.join(ROOM);
    onlineUsers.set(socket.id, username);
    fansNamespace.to(ROOM).emit("presenceUpdate", [...onlineUsers.values()]);

    const history = await Message.find({ room: ROOM })
      .sort({ timestamp: 1 })
      .limit(50);

    // Send history to new joiner only
    socket.emit("chatHistory", history);

    // Handle new messages
    socket.on("sendMessage", async (data) => {
      const message = await Message.create({
        sender: username,
        text: data.text,
        room: ROOM,
      });
      fansNamespace.to(ROOM).emit("newMessage", message);
    });

    socket.on("disconnect", () => {
      onlineUsers.delete(socket.id);
      fansNamespace.to(ROOM).emit("presenceUpdate", [...onlineUsers.values()]);
    });
  });
}
