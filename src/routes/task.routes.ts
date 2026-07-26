import { Router } from "express";
import { taskController } from "../controllers/TaskController.ts";

const router = Router();

router.post("/", taskController.create);
router.get("/", taskController.list);
router.get("/:id", taskController.findById);
router.put("/:id", taskController.update);
router.delete("/:id", taskController.delete);

export default router;