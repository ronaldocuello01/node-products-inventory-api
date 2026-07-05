import { v4 as uuid } from "uuid";

import { InventoryMovement } from "../entities/InventoryMovement";
import { AdjustmentType } from "../enums/AdjustmentType";

import { InventoryMovementDTO } from "../dto/InventoryMovementDTO";

import { IInventoryRepository } from "../repositories/interfaces/IInventoryRepository";
import { IProductRepository } from "../repositories/interfaces/IProductRepository";

import { AlertService } from "./AlertService";

import { AppError } from "../utils/AppError";

export class InventoryService {

    constructor(
        private readonly inventoryRepository: IInventoryRepository,
        private readonly productRepository: IProductRepository,
        private readonly alertService: AlertService
    ) {}

    adjust(dto: InventoryMovementDTO): InventoryMovement {

        const product = this.productRepository.findById(dto.productId);

        if (!product) {
            throw new AppError("Product not found.", 404);
        }

        if (dto.quantity <= 0) {
            throw new AppError("Quantity must be greater than zero.");
        }

        if (dto.type === AdjustmentType.EXIT) {

            if (product.currentStock < dto.quantity) {

                const missing = dto.quantity - product.currentStock;

                throw new AppError(
                    `Insufficient stock. Missing ${missing} units.`
                );

            }

            product.currentStock -= dto.quantity;

        } else {

            product.currentStock += dto.quantity;

        }

        this.productRepository.update(product);

        const movement = new InventoryMovement(
            uuid(),
            dto.productId,
            dto.type,
            dto.quantity,
            dto.reason
        );

        this.inventoryRepository.adjust(movement);

        this.alertService.checkStock(product);

        return movement;

    }

    findAll(): InventoryMovement[] {

        return this.inventoryRepository.findAll();

    }

    findById(id: string): InventoryMovement {

        const movement = this.inventoryRepository.findById(id);

        if (!movement) {
            throw new AppError("Inventory movement not found.", 404);
        }

        return movement;

    }

}