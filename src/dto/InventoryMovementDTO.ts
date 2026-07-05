import { AdjustmentType } from "../enums/AdjustmentType";

export interface InventoryMovementDTO {
    productId: string;
    type: AdjustmentType;
    quantity: number;
    reason: string;
}