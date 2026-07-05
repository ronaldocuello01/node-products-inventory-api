import { db } from "../../database/memory";
import { PurchaseOrder } from "../../entities/PurchaseOrder";
import { IPurchaseOrderRepository } from "../interfaces/IPurchaseOrderRepository";

export class MemoryPurchaseOrderRepository implements IPurchaseOrderRepository {

    create(order: PurchaseOrder): PurchaseOrder {

        db.purchaseOrders.push(order);

        return order;
    }

    findAll(): PurchaseOrder[] {

        return db.purchaseOrders;

    }

    findById(id: string): PurchaseOrder | undefined {

        return db.purchaseOrders.find(o => o.id === id);

    }

    update(order: PurchaseOrder): PurchaseOrder {

        const index = db.purchaseOrders.findIndex(o => o.id === order.id);

        db.purchaseOrders[index] = order;

        return order;

    }

}
