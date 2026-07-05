import { Router } from "express";

import { MemorySupplierRepository } from "../repositories/memory/MemorySupplierRepository";
import { SupplierService } from "../services/SupplierService";
import { SupplierController } from "../controllers/SupplierController";

const router = Router();

const repository = new MemorySupplierRepository();

const service = new SupplierService(repository);

const controller = new SupplierController(service);

router.post("/", controller.create);

router.get("/", controller.findAll);

router.get("/:id", controller.findById);

export default router;