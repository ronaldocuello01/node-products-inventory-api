import { Router } from "express";

import { MemoryAlertRepository } from "../repositories/memory/MemoryAlertRepository";
import { AlertService } from "../services/AlertService";
import { AlertController } from "../controllers/AlertController";

const router = Router();

const repository = new MemoryAlertRepository();

const service = new AlertService(repository);

const controller = new AlertController(service);

router.post("/", controller.create);

router.get("/", controller.findAll);

router.get("/:id", controller.findById);

export default router;
