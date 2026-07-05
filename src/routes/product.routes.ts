import { Router } from "express";

import { ProductService } from "../services/ProductService";

import { MemoryProductRepository } from "../repositories/memory/MemoryProductRepository";
import { ProductController } from "../controllers/ProductController";

const router = Router();

const repository = new MemoryProductRepository();

const service = new ProductService(repository);

const controller = new ProductController(service);

router.post("/", controller.create);

router.get("/", controller.findAll);

router.get("/:id", controller.findById);

router.patch("/:id/stock", controller.updateStock);

export default router;