import { Router } from "express";

import productRoutes from "../routes/product.routes";
import supplierRoutes from "../routes/supplier.routes";
import inventoryRoutes from "../routes/inventory.routes";
import alertRoutes from "../routes/alert.routes";
import purchaseRoutes from "../routes/purchase.routes";

const router = Router();

router.use("/products", productRoutes);
router.use("/suppliers", supplierRoutes);
router.use("/inventory-movements", inventoryRoutes);
router.use("/alerts", alertRoutes);
router.use("/orders", purchaseRoutes);

export default router;
