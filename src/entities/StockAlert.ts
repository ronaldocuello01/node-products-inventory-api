import { AlertStatus } from "../enums/AlertStatus";

export class StockAlert {
    id: string;
    productId: string;
    quantity: number;
    status: AlertStatus;
    createdAt: Date;
    closedAt: Date | null = null;


    constructor(
        id: string,
        productId: string,
        quantity: number,
        status: AlertStatus
    ) {

        this.id = id;
        this.productId = productId;
        this.quantity = quantity;
        this.status = status;
        this.createdAt = new Date();

    }
}