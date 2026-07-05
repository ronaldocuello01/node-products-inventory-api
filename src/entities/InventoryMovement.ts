import { AdjustmentType } from "../enums/AdjustmentType";

export class InventoryMovement {
    id: string;
    productId: string;
    type: AdjustmentType;
    quantity: number;
    reason: string;
    createdAt: Date;

    constructor(
        id: string,
        productId: string,
        type: AdjustmentType,
        quantity: number,
        reason: string
    ) {

        this.id = id;
        this.productId = productId;
        this.type = type;
        this.quantity = quantity;
        this.reason = reason;
        this.createdAt = new Date();

    }
}