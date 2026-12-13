import { app } from "./app.js";
import { env } from "./config/env.js";
import { connectToDatabase } from "./db/connect.js";

const server = app.listen(env.port, () => {
  console.info(`Cyber Alpha Security API listening on http://localhost:${env.port}`);
});

void connectToDatabase().catch((error: unknown) => {
  console.error("MongoDB connection failed:", error);
});

function shutdown() {
  server.close(() => process.exit(0));
}

process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
