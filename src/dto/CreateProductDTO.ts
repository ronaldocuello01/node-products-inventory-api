export interface CreateProductDTO {
    name: string;
    sku: string;
    minimumStock: number;
    currentStock: number;
    supplierId: string;
}