import express from "express";
import logger from "../logger.js";
import morgan from "morgan";
import cors from "cors";
import dotenv from "dotenv";

dotenv.config({
  path: "./.env",
});

const morganFormat = ":method :url :status :response-time ms";

const app = express();

app.use(
  morgan(morganFormat, {
    stream: {
      write: (message) => {
        const logObject = {
          method: message.split(" ")[0],
          url: message.split(" ")[1],
          status: message.split(" ")[2],
          responseTime: message.split(" ")[3],
        };
        logger.info(JSON.stringify(logObject));
      },
    },
  }),
);

// Basic Configration
app.use(
  express.json({
    limit: "16kb",
  }),
);
// To have url encoded data
app.use(express.urlencoded({ extended: true, limit: "16kb" }));
app.use(express.static("public"));

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

import healthCheckRoute from "./routes/healthCheckRoute.js";

app.use("/api/v1/healthCheck", healthCheckRoute);

export default app;
