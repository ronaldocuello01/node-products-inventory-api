import { Router } from "express";

import { PurchaseOrderController } from "../controllers/PurchaseOrderController";

import { PurchaseOrderService } from "../services/PurchaseOrderService";
import { InventoryService } from "../services/InventoryService";
import { AlertService } from "../services/AlertService";

import { MemoryPurchaseOrderRepository } from "../repositories/memory/MemoryPurchaseOrderRepository";
import { MemorySupplierRepository } from "../repositories/memory/MemorySupplierRepository";
import { MemoryProductRepository } from "../repositories/memory/MemoryProductRepository";
import { MemoryInventoryRepository } from "../repositories/memory/MemoryInventoryRepository";
import { MemoryAlertRepository } from "../repositories/memory/MemoryAlertRepository";

const router = Router();

/*
|--------------------------------------------------------------------------
| Repositories
|--------------------------------------------------------------------------
*/

const purchaseOrderRepository = new MemoryPurchaseOrderRepository();
const supplierRepository = new MemorySupplierRepository();
const productRepository = new MemoryProductRepository();
const inventoryRepository = new MemoryInventoryRepository();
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

const purchaseOrderService = new PurchaseOrderService(
    purchaseOrderRepository,
    supplierRepository,
    productRepository,
    inventoryService
);

/*
|--------------------------------------------------------------------------
| Controllers
|--------------------------------------------------------------------------
*/

const purchaseOrderController = new PurchaseOrderController(
    purchaseOrderService
);

/*
|--------------------------------------------------------------------------
| Routes
|--------------------------------------------------------------------------
*/

router.post("/", purchaseOrderController.create);

router.get("/", purchaseOrderController.findAll);

router.get("/:id", purchaseOrderController.findById);

router.patch("/:id/approve", purchaseOrderController.approve);

router.patch("/:id/reject", purchaseOrderController.reject);

router.patch("/:id/receive", purchaseOrderController.receive);

export default router;
