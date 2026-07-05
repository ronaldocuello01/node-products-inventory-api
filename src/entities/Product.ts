export class Product {

    id: string;
    name: string;
    sku: string;
    minimumStock: number;
    currentStock: number;
    supplierId: string;
    createdAt: Date;

    constructor(
        id: string,
        name: string,
        sku: string,
        minimumStock: number,
        currentStock: number,
        supplierId: string
    ) {

        this.id = id;
        this.name = name;
        this.sku = sku;
        this.minimumStock = minimumStock;
        this.currentStock = currentStock;
        this.supplierId = supplierId;
        this.createdAt = new Date();

    }

}