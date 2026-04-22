import express from "express";
import authRoutes from "./routes/authRoutes.js";
import chatRoutes from "./routes/chat.routes.js";

const app = express();
const port = 3000;

app.use(express.json());

app.use("/api/auth", authRoutes);
app.use("/api/chat", chatRoutes);

app.listen(port, () => {
    console.log(`Server running on port ${port}`);
});