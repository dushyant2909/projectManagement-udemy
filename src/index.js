import dotenv from "dotenv";
import express from "express";
import logger from "../logger.js";
import morgan from "morgan";

dotenv.config({
  path: "./.env",
});

const app = express();
const PORT = process.env.PORT || 3000;


const morganFormat = ":method :url :status :response-time ms";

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

app.get("/", (req, res) => {
  res.send("Welcome to project");
});

app.get("/health", (req, res) => {
  console.log("Health check endpoint called");
  res.send("Ok");
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
