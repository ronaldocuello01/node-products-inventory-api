import { Product } from "../../entities/Product";

export interface IProductRepository {

    create(product: Product): Product;

    findAll(): Product[];

    findById(id: string): Product | undefined;

    findBySku(sku: string): Product | undefined;

    update(product: Product): Product;

}