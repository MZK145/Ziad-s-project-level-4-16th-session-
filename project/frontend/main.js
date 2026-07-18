// main.js
// Entry point. Wires button clicks to API calls and socket logic.
// Holds the only app state: token and username.
// Does not touch the DOM directly - delegates everything to ui.js.

import * as api    from "./api.js";
import * as socket from "./socket.js";
import * as ui     from "./ui.js";

// ---- App state ----

let token    = null;
let username = null;


// ---- Fan: Join the Chat ----

// The fan just types their name and clicks Join.
// No password needed - the server issues a JWT with role: "fan".
document.getElementById("joinBtn").addEventListener("click", async () => {
  ui.clearAuthError();

  const result = await api.join(ui.getUsernameInput());

  if (!result.ok) {
    ui.showAuthError(result.data.error || "Could not join");
    return;
  }

  token    = result.data.token;
  username = ui.getUsernameInput();

  ui.showChatScreen();
  connectToChat();
});


// ---- Admin: Moderator Login ----

// The mod types the ADMIN_PASSWORD from the .env file.
// The server issues a JWT with role: "moderator".
// We then connect to BOTH namespaces:
//   /fans      - so the mod can see the live chat like everyone else
//   /moderator - so the mod can emit clearMessages
document.getElementById("adminBtn").addEventListener("click", async () => {
  ui.clearAuthError();

  const result = await api.adminLogin(ui.getAdminPasswordInput());

  if (!result.ok) {
    ui.showAuthError(result.data.error || "Wrong password");
    return;
  }

  token    = result.data.token;
  username = "Moderator";

  ui.showChatScreen();
  ui.enableModControls();   // show the Clear button and mod badge
  connectToChat();          // connect to /fans to see messages
  socket.connectAsMod(token); // connect to /moderator for mod actions
});


// ---- Logout ----

document.getElementById("logoutBtn").addEventListener("click", () => {
  socket.disconnectFan();
  socket.disconnectMod();
  token    = null;
  username = null;
  ui.clearMessages();
  ui.renderPresence([]);
  ui.setInputEnabled(false);
  ui.showAuthScreen();
});


// ---- Send message ----

document.getElementById("sendBtn").addEventListener("click", handleSend);

document.getElementById("messageInput").addEventListener("keydown", (e) => {
  if (e.key === "Enter") handleSend();
});

function handleSend() {
  const text = ui.getMessageInputValue();
  if (!text) return;
  socket.sendMessage(text);
  ui.clearMessageInput();
}


// ---- Clear messages (mod only) ----

document.getElementById("clearBtn").addEventListener("click", () => {
  socket.clearMessages();
});


// ---- Connect to /fans namespace ----

// Used by both fans and the moderator.
function connectToChat() {
  socket.connectAsFan(token, {

    onConnected() {
      ui.setInputEnabled(true);
    },

    onConnectError(message) {
      ui.addSystemMessage("Could not connect: " + message);
    },

    onDisconnect() {
      ui.setInputEnabled(false);
      ui.addSystemMessage("Disconnected from chat.");
    },

    onHistory(history) {
      ui.addSystemMessage("-- Chat history --");
      history.forEach((msg) => {
        ui.addMessage(msg.sender, msg.text, msg.timestamp, username);
      });
      ui.addSystemMessage("-- Live --");
      ui.scrollToBottom();
    },

    onNewMessage(msg) {
      ui.addMessage(msg.sender, msg.text, msg.timestamp, username);
      ui.scrollToBottom();
    },

    onPresence(users) {
      ui.renderPresence(users);
    },

    onMessagesCleared() {
      // Mod cleared the chat - wipe the screen for everyone
      ui.clearMessages();
      ui.addSystemMessage("Chat was cleared by the moderator.");
    },

  });
}
