// ui.js
// All DOM updates live here. No fetch calls, no socket logic.
// Every other file calls these functions instead of touching the DOM directly.

// ---- Grab all elements once ----

const authScreen         = document.getElementById("authScreen");
const chatScreen         = document.getElementById("chatScreen");
const authError          = document.getElementById("authError");
const messages           = document.getElementById("messages");
const presenceList       = document.getElementById("presenceList");
const onlineCount        = document.getElementById("onlineCount");
const messageInput       = document.getElementById("messageInput");
const sendBtn            = document.getElementById("sendBtn");
const clearBtn           = document.getElementById("clearBtn");
const modBadge           = document.getElementById("modBadge");


// ---- Screen switching ----

export function showAuthScreen() {
  chatScreen.style.display = "none";
  authScreen.style.display = "block";
}

export function showChatScreen() {
  authScreen.style.display = "none";
  chatScreen.style.display = "flex";
}


// ---- Mod controls ----

// Call this after a moderator logs in to reveal the Clear button and badge.
export function enableModControls() {
  clearBtn.style.display = "block";
  modBadge.style.display = "block";
}


// ---- Auth feedback ----

export function showAuthError(msg) {
  authError.style.color = "#e74c3c";
  authError.textContent = msg;
}

export function clearAuthError() {
  authError.textContent = "";
}


// ---- Input helpers ----

export function getUsernameInput() {
  return document.getElementById("usernameInput").value.trim();
}

export function getAdminPasswordInput() {
  return document.getElementById("adminPasswordInput").value;
}

export function getMessageInputValue() {
  return messageInput.value.trim();
}

export function clearMessageInput() {
  messageInput.value = "";
}

export function setInputEnabled(enabled) {
  messageInput.disabled = !enabled;
  sendBtn.disabled      = !enabled;
  if (enabled) messageInput.focus();
}


// ---- Messages ----

export function addMessage(sender, text, timestamp, currentUsername) {
  const div     = document.createElement("div");
  div.className = "message " + (sender === currentUsername ? "mine" : "theirs");

  const time = new Date(timestamp).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  div.innerHTML = `
    <div class="sender">${sender}</div>
    <div class="bubble">${escapeHtml(text)}</div>
    <div class="time">${time}</div>
  `;

  messages.appendChild(div);
}

export function addSystemMessage(text) {
  const div       = document.createElement("div");
  div.className   = "system-msg";
  div.textContent = text;
  messages.appendChild(div);
}

export function clearMessages() {
  messages.innerHTML = "";
}

export function scrollToBottom() {
  messages.scrollTop = messages.scrollHeight;
}


// ---- Presence list ----

export function renderPresence(users) {
  presenceList.innerHTML  = "";
  onlineCount.textContent = users.length + " online";

  users.forEach((user) => {
    const li       = document.createElement("li");
    li.textContent = user;
    presenceList.appendChild(li);
  });
}


// ---- Security ----

function escapeHtml(text) {
  const div = document.createElement("div");
  div.appendChild(document.createTextNode(text));
  return div.innerHTML;
}
