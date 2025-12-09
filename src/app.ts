// src/app.ts
import express, { Request, Response } from "express";

const app = express();

app.use(express.json());

// Example Root Route (replace with your router)
app.get("/", (req: Request, res: Response) => {
  res.send({ message: "Server is running!" });
});

export default app; // Use default export
