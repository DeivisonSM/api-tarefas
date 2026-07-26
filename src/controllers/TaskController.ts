import type { Request, Response } from "express";
import { taskService } from "../services/TaskService.ts";

class TaskController {
    create(req: Request, res: Response) {
        const { title } = req.body;
        const task = taskService.create(title);

        return res.status(201).json(task);
    }

    list(req: Request, res: Response) {
        const completed = req.query.completed;

        if (completed === undefined) {
            return res.json(taskService.list());
        }

        if (completed !== "true" && completed !== "false") {
            return res.status(400).json({
                message: "O parâmetro 'completed' deve ser 'true' ou 'false'."
            });
        }

        return res.json(taskService.list(completed === "true"));
    }

    findById(req: Request, res: Response) {
        const id = Number(req.params.id);
        const task = taskService.findById(id);

        if (!task) {
            return res.status(404).json({
                message: "Task não encontrada"
            });
        }

        return res.json(task);
    }

    update(req: Request, res: Response) {
        const id = Number(req.params.id);
        const { title, completed } = req.body;
        const task = taskService.update(id, title, completed);

        if (!task) {
            return res.status(404).json({
                message: "Task não encontrada"
            });
        }

        return res.json(task);
    }

    delete(req: Request, res: Response) {
        const id = Number(req.params.id);
        const deleted = taskService.delete(id);

        if (!deleted) {

            return res.status(404).json({
                message: "Task não encontrada"
            });
        }

        return res.sendStatus(204);
    }
}

export const taskController = new TaskController();