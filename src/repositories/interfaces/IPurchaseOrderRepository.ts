import { PurchaseOrder } from "../../entities/PurchaseOrder";

export interface IPurchaseOrderRepository {

    create(order: PurchaseOrder): PurchaseOrder;

    findAll(): PurchaseOrder[];

    findById(id: string): PurchaseOrder | undefined;

    update(order: PurchaseOrder): PurchaseOrder;

}
