import { v4 as uuid } from "uuid";

import { Product } from "../entities/Product";
import { CreateProductDTO } from "../dto/CreateProductDTO";


import { IProductRepository } from "../repositories/interfaces/IProductRepository";
import { AppError } from "../utils/AppError";

export class ProductService {

    constructor(
        private readonly repository: IProductRepository
    ) { }

    create(dto: CreateProductDTO): Product {

        if (!dto.name.trim()) {
            throw new AppError("Product name is required.");
        }

        if (!dto.sku.trim()) {
            throw new AppError("SKU is required.");
        }

        if (dto.minimumStock < 0) {
            throw new AppError("Minimum stock cannot be negative.");
        }

        if (dto.currentStock < 0) {
            throw new AppError("Current stock cannot be negative.");
        }

        if (this.existsBySku(dto.sku)) {
            throw new AppError("A product with this SKU already exists.");
        }

        if (!dto.supplierId.trim()) {
            throw new AppError("A Supplier is required.");
        }

        const product = new Product(
            uuid(),
            dto.name,
            dto.sku,
            dto.minimumStock,
            dto.currentStock,
            dto.supplierId
        );

        return this.repository.create(product);

    }

    findAll(): Product[] {

        return this.repository.findAll();

    }

    findById(id: string): Product {

        const product = this.repository.findById(id);

        if (!product) {
            throw new AppError("Product not found.", 404);
        }

        return product;

    }

    updateStock(
        id: string,
        quantity: number
    ): Product {

        const product = this.findById(id);

        if (quantity < 0) {
            throw new AppError("Stock cannot be negative.");
        }

        product.currentStock = quantity;

        return this.repository.update(product);

    }

    exists(id: string): boolean {

        return this.repository.findById(id) !== undefined;

    }

    existsBySku(sku: string): boolean {

        return this.repository.findBySku(sku) !== undefined;

    }

}