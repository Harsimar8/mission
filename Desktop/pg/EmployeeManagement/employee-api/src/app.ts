import express from "express";
import prisma from "./prisma/prisma";
import authRoutes from "./auth/auth.routes";
import profileRoutes from "./profile/profile.routes";
import {errorMiddleware} from "./middleware/error.middleware";
import path from "path";


const app = express();

app.use(express.json());
app.use(
  "/uploads",
  express.static(path.join(process.cwd(), "uploads"))
);


app.get("/users", async (req, res) => {
    const users = await prisma.user.findMany();
    res.json(users);
});



app.get("/", (req, res) => {
    res.json({
        message: "Employee API is running 🚀"
    });
});

app.use("/auth", authRoutes);
app.use("/profile", profileRoutes);
app.use(errorMiddleware);


export default app;