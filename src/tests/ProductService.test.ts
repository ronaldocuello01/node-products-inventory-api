import { ProductService } from "../services/ProductService";
import { MemoryProductRepository } from "../repositories/memory/MemoryProductRepository";
import { db } from "../database/memory";
// import { beforeEach, describe, it } from "node:test";
import { AppError } from "../utils/AppError";

describe("ProductService", () => {

    let repository: MemoryProductRepository;
    let service: ProductService;

    beforeEach(() => {

        db.products.length = 0;

        repository = new MemoryProductRepository();

        service = new ProductService(repository);

    });

    describe("create()", () => {

        it("should create a product", () => {

            const product = service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 10,
                currentStock: 30,
                supplierId: "SUP001"
            });

            expect(product.name).toBe("Mouse");
            expect(product.sku).toBe("MOU001");
            expect(product.currentStock).toBe(30);

            expect(db.products.length).toBe(1);

        });

        it("should not allow duplicated sku", () => {

            service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 5,
                currentStock: 10,
                supplierId: "SUP001"
            });

            expect(() => {

                service.create({
                    name: "Keyboard",
                    sku: "MOU001",
                    minimumStock: 5,
                    currentStock: 20,
                    supplierId: "SUP001"
                });

            }).toThrow(AppError);

        });

        it("should not allow negative stock", () => {

            expect(() => {

                service.create({
                    name: "Mouse",
                    sku: "MOU001",
                    minimumStock: 5,
                    currentStock: -1,
                    supplierId: "SUP001"
                });

            }).toThrow(AppError);

        });

    });

    describe("findAll()", () => {

        it("should return all products", () => {

            service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 5,
                currentStock: 10,
                supplierId: "SUP001"
            });

            service.create({
                name: "Keyboard",
                sku: "KEY001",
                minimumStock: 5,
                currentStock: 15,
                supplierId: "SUP001"
            });

            const products = service.findAll();

            expect(products.length).toBe(2);

        });

    });

    describe("findById()", () => {

        it("should return product by id", () => {

            const created = service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 5,
                currentStock: 10,
                supplierId: "SUP001"
            });

            const product = service.findById(created.id);

            expect(product.id).toBe(created.id);

        });

        it("should throw when product does not exist", () => {

            expect(() => {

                service.findById("invalid-id");

            }).toThrow(AppError);

        });

    });

    describe("updateStock()", () => {

        it("should update stock", () => {

            const created = service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 5,
                currentStock: 10,
                supplierId: "SUP001"
            });

            const updated = service.updateStock(created.id, 100);

            expect(updated.currentStock).toBe(100);

        });

        it("should not allow negative stock", () => {

            const created = service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 5,
                currentStock: 10,
                supplierId: "SUP001"
            });

            expect(() => {

                service.updateStock(created.id, -10);

            }).toThrow(AppError);

        });

    });

    describe("exists()", () => {

        it("should return true when product exists", () => {

            const created = service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 5,
                currentStock: 10,
                supplierId: "SUP001"
            });

            expect(service.exists(created.id)).toBe(true);

        });

        it("should return false when product does not exist", () => {

            expect(service.exists("123")).toBe(false);

        });

    });

    describe("existsBySku()", () => {

        it("should return true when sku exists", () => {

            service.create({
                name: "Mouse",
                sku: "MOU001",
                minimumStock: 5,
                currentStock: 10,
                supplierId: "SUP001"
            });

            expect(service.existsBySku("MOU001")).toBe(true);

        });

        it("should return false when sku does not exist", () => {

            expect(service.existsBySku("ABC")).toBe(false);

        });

    });

});