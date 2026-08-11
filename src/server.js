import express from "express";
import router from "./routes/MovieRoutes.js";
import authRouter from "./routes/authRoutes.js";
import movieRoutes from "./routes/watchlistRoutes.js";
import { config } from "dotenv";
import { connectDb, disconnectDb } from "./config/db.js";


config();
connectDb();

const app = express()
const PORT = process.env.PORT || 5001;

//Body parser middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

//routes
app.use("/movie", router);
app.use("/auth", authRouter);
app.use("/watchlist", movieRoutes)

// Health check endpoint
app.get("/health", (req, res) => {
    res.json({ status: "OK", message: "Movie Watchlist API is running" })
})

const server = app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`)
})

//handle unhandled rejection (e,g database)
process.on("unhandledRejection", (err) => {
    console.error(`Unhandled Rejection: ${err.message}`)
    server.close(async () => {
        await disconnectDb();
        process.exit(1);
    })
})

//handle uncaught exception (e.g. syntax error)
process.on("uncaughtException", (err) => {
    console.error(`Uncaught Exception: ${err.message}`)
    server.close(async () => {
        await disconnectDb();
        process.exit(1);
    })
})

//graceful shutdown
process.on("SIGTERM", () => {
    console.log("SIGTERM received")
    server.close(async () => {
        await disconnectDb();
        process.exit(0);
    })
})