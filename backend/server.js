import express from "express";
import cors from "cors";
import chatRoutes from "./routes/chatRoutes.js";
import quizRoutes from "./routes/quizRoutes.js";
const app = express();

// Allow the frontend to communicate with the backend
app.use(cors());

// Allow the server to receive JSON data
app.use(express.json());

// Chat API route
app.use("/api/chat", chatRoutes);

// Quiz API route
app.use("/api/quiz", quizRoutes);

// Simple test route
app.get("/", (req, res) => {
    res.json({
        message: "Cleopatra backend is running!"
    });
});

// Start the server
app.listen(4000, () => {
    console.log("Cleopatra API running at http://localhost:4000");
});