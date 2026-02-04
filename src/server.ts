import "dotenv/config";
import app from "./app.js";
import { createServer } from "http";
import { setupSocket } from "./socket.js";

const PORT = process.env.PORT || 3000;
const httpServer = createServer(app);

setupSocket(httpServer);

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});