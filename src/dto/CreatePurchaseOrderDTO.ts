export interface PurchaseOrderItemDTO {
    productId: string;
    quantity: number;
}

export interface CreatePurchaseOrderDTO {
    supplierId: string;
    items: PurchaseOrderItemDTO[];
}
