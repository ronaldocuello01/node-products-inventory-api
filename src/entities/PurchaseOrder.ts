import { OrderStatus } from "../enums/OrderStatus";

export interface PurchaseOrderItem {
    productId: string;
    quantity: number;
}

export class PurchaseOrder {

    id: string;
    supplierId: string;
    items: PurchaseOrderItem[];
    status: OrderStatus;
    createdAt: Date;
    updatedAt: Date;

    constructor(
        id: string,
        supplierId: string,
        items: PurchaseOrderItem[],
        status: OrderStatus = OrderStatus.PENDING
    ) {

        this.id = id;
        this.supplierId = supplierId;
        this.items = items;
        this.status = status;
        this.createdAt = new Date();
        this.updatedAt = new Date();

    }

}
