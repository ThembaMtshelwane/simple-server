// src/server.ts
import app from "./app.js"; // <-- Note the .js extension
import { config } from "dotenv";

config(); // Load variables from .env

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server listening on port  ${PORT}`);
});
