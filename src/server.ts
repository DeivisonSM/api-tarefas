import express from "express";
import taskRoutes from "./routes/task.routes.ts";

const app = express();

app.use(express.json());

app.use("/tasks", taskRoutes);

app.listen(3333, () => {
    console.log("Servidor rodando na porta 3333");
});