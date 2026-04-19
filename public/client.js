const serverUrl =
  typeof window.__CHAT_SERVER__ === "string" && window.__CHAT_SERVER__.trim().length > 0
    ? window.__CHAT_SERVER__.trim()
    : undefined;

const socket = serverUrl ? io(serverUrl, { transports: ["websocket", "polling"] }) : io();

const form = document.getElementById("chat-form");
const userInput = document.getElementById("user");
const messageInput = document.getElementById("message");
const messages = document.getElementById("messages");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const text = messageInput.value.trim();
  if (!text) return;

  socket.emit("chat message", {
    user: userInput.value.trim(),
    text,
  });

  messageInput.value = "";
  messageInput.focus();
});

socket.on("chat message", (message) => {
  const item = document.createElement("li");
  item.className = "message-item";
  item.textContent = `[${message.time}] ${message.user}: ${message.text}`;
  messages.appendChild(item);
  messages.scrollTop = messages.scrollHeight;
});
