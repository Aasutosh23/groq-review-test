import express from "express";
import { userRoutes } from "./routes/user.routes.js";

const app = express();

app.use(express.json());
app.use("/api/users", userRoutes);

app.get("/health", (_req, res) => {
  res.json({ status: "ok" });
});

const port = Number(process.env.PORT) || 3001;

app.listen(port, () => {
  console.log(`Groq review test server running on port ${port}`);
});
