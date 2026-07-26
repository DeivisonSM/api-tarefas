import type { Task } from "../models/Task.ts";

class TaskService {
    private tasks: Task[] = [];

    create(title: string) {
        const task: Task = {
            id: Math.floor(Math.random() * 100000),
            title,
            completed: false
        };

        this.tasks.push(task);

        return task;
    }

    list(completed?: boolean) {
        if (completed === undefined) {
            return this.tasks;
        }
        return this.tasks.filter(task => task.completed === completed);
    }

    findById(id: number) {
        return this.tasks.find(task => task.id === id);
    }

    update(id: number, title?: string, completed?: boolean) {
        const task = this.findById(id);

        if (!task) {
            return null;
        }

        if (title !== undefined) {
            task.title = title;
        }

        if (completed !== undefined) {
            task.completed = completed;
        }

        return task;
    }

    delete(id: number) {
        const index = this.tasks.findIndex(task => task.id === id);

        if (index === -1) {
            return false;
        }

        this.tasks.splice(index, 1);

        return true;
    }
}

export const taskService = new TaskService();