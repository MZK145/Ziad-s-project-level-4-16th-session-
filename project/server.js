import "dotenv/config";
import http from "http";
import app from "./app.js";
import { initSockets } from "./sockets/index.js";

const PORT = process.env.PORT || 3000;

// Create HTTP server and attach Socket.io
const server = http.createServer(app);
initSockets(server);

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
