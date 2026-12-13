import cors from "cors";
import express from "express";
import helmet from "helmet";
import { env } from "./config/env.js";
import { coursesRouter } from "./routes/courses.js";
import { healthRouter } from "./routes/health.js";

export const app = express();

app.disable("x-powered-by");
app.use(helmet());
app.use(cors({ origin: env.clientOrigin }));
app.use(express.json({ limit: "1mb" }));

app.use("/api/health", healthRouter);
app.use("/api/courses", coursesRouter);

app.use((error: unknown, _request: express.Request, response: express.Response, _next: express.NextFunction) => {
  console.error(error);
  response.status(500).json({ error: "An unexpected server error occurred." });
});
