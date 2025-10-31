import dotenv from "dotenv";
import app from "./app.js";
import dbConnect from "./db/dbConnect.js";

dotenv.config({
  path: "./.env",
});

const PORT = process.env.PORT || 3000;

dbConnect()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error("Failed to connect to the database:", error);
    process.exit(1);
  });
