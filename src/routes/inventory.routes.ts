import { Router } from "express";

import { InventoryController } from "../controllers/InventoryController";

import { InventoryService } from "../services/InventoryService";
import { AlertService } from "../services/AlertService";

import { MemoryInventoryRepository } from "../repositories/memory/MemoryInventoryRepository";
import { MemoryProductRepository } from "../repositories/memory/MemoryProductRepository";
import { MemoryAlertRepository } from "../repositories/memory/MemoryAlertRepository";

const router = Router();

/*
|--------------------------------------------------------------------------
| Repositories
|--------------------------------------------------------------------------
*/

const inventoryRepository = new MemoryInventoryRepository();
const productRepository = new MemoryProductRepository();
const alertRepository = new MemoryAlertRepository();

/*
|--------------------------------------------------------------------------
| Services
|--------------------------------------------------------------------------
*/

const alertService = new AlertService(alertRepository);

const inventoryService = new InventoryService(
    inventoryRepository,
    productRepository,
    alertService
);

/*
|--------------------------------------------------------------------------
| Controllers
|--------------------------------------------------------------------------
*/

const inventoryController = new InventoryController(
    inventoryService
);

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

router.post("/", inventoryController.create);

router.get("/", inventoryController.findAll);

router.get("/:id", inventoryController.findById);

export default router;