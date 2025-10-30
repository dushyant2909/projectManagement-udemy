import dotenv from "dotenv";
import app from "./app.js";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 3000;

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
