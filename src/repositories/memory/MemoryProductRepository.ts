import { db } from "../../database/memory";
import { Product } from "../../entities/Product";
import { IProductRepository } from "../interfaces/IProductRepository";

export class MemoryProductRepository implements IProductRepository {

    create(product: Product): Product {

        db.products.push(product);

        return product;
    }

    findAll(): Product[] {

        return db.products;

    }

    findById(id: string): Product | undefined {

        return db.products.find(p => p.id === id);

    }

    findBySku(sku: string): Product | undefined {

        return db.products.find(p => p.sku === sku);

    }

    update(product: Product): Product {

        const index = db.products.findIndex(p => p.id === product.id);

        db.products[index] = product;

        return product;

    }

}