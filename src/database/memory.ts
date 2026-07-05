import { InventoryMovement } from "../entities/InventoryMovement";
import { Product } from "../entities/Product";
import { PurchaseOrder } from "../entities/PurchaseOrder";
import { StockAlert } from "../entities/StockAlert";
import { Supplier } from "../entities/Supplier";

export const db = {
    suppliers: [] as Supplier[],
    products: [] as Product[],
    inventoryMovements: [] as InventoryMovement[],
    purchaseOrders:[] as PurchaseOrder[],
    stockAlerts:[] as StockAlert[]
}