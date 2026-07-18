// socket.js
// The Socket.io connection and all socket event handlers live here.
// No DOM updates, no fetch calls. Just socket logic.

let fanSocket = null;
let modSocket = null;


// ---- Fan connection (/fans namespace) ----

// Connect to the /fans namespace using the JWT issued by POST /join.
// Moderators also call this so they can see the live chat.
//
// callbacks:
//   onConnected()           - socket connected successfully
//   onConnectError(message) - server rejected the connection
//   onDisconnect()          - connection dropped
//   onHistory(messages)     - last 50 messages sent on join
//   onNewMessage(msg)       - a new message arrived in real time
//   onPresence(users)       - online user list updated
//   onMessagesCleared()     - mod wiped all messages
//
export function connectAsFan(token, callbacks) {
  fanSocket = io("/fans", {
    auth: { token },
  });

  fanSocket.on("connect", () => {
    console.log("Connected to /fans namespace:", fanSocket.id);
    callbacks.onConnected();
  });

  fanSocket.on("connect_error", (err) => {
    console.error("Connection refused:", err.message);
    callbacks.onConnectError(err.message);
  });

  fanSocket.on("disconnect", () => {
    console.log("Disconnected from /fans namespace");
    callbacks.onDisconnect();
  });

  fanSocket.on("chatHistory", (history) => {
    callbacks.onHistory(history);
  });

  fanSocket.on("newMessage", (msg) => {
    callbacks.onNewMessage(msg);
  });

  fanSocket.on("presenceUpdate", (users) => {
    callbacks.onPresence(users);
  });

  fanSocket.on("messagesCleared", () => {
    callbacks.onMessagesCleared();
  });
}

export function sendMessage(text) {
  if (!fanSocket) return;
  fanSocket.emit("sendMessage", { text });
}

export function disconnectFan() {
  if (!fanSocket) return;
  fanSocket.disconnect();
  fanSocket = null;
}


// ---- Moderator connection (/moderator namespace) ----

// The mod also connects here separately so they can emit clearMessages.
// This is the justification for the /moderator namespace existing at all -
// a regular fan token cannot connect here even if they try.
//
export function connectAsMod(token) {
  modSocket = io("/moderator", {
    auth: { token },
  });

  modSocket.on("connect", () => {
    console.log("Connected to /moderator namespace:", modSocket.id);
  });

  modSocket.on("connect_error", (err) => {
    console.error("Mod namespace connection refused:", err.message);
  });
}

// Tell the server to clear all messages in MongoDB and notify all fans.
export function clearMessages() {
  if (!modSocket) return;
  modSocket.emit("clearMessages");
}

export function disconnectMod() {
  if (!modSocket) return;
  modSocket.disconnect();
  modSocket = null;
}
