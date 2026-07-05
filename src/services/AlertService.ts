import { v4 as uuid } from "uuid";

import { AppError } from "../utils/AppError";

import { StockAlert } from "../entities/StockAlert";
import { Product } from "../entities/Product";

import { CreateAlertDTO } from "../dto/CreateAlertDTO";

import { AlertStatus } from "../enums/AlertStatus";

import { IAlertRepository } from "../repositories/interfaces/IAlertRepository";

export class AlertService {

    constructor(
        private readonly repository: IAlertRepository
    ) {}

    create(dto: CreateAlertDTO): StockAlert {

        if (!dto.productId.trim()) {
            throw new AppError("Product is required.");
        }

        if (dto.quantity <= 0) {
            throw new AppError("Quantity must be greater than zero.");
        }

        const alert = new StockAlert(
            uuid(),
            dto.productId,
            dto.quantity,
            AlertStatus.ACTIVE
        );

        return this.repository.create(alert);

    }

    findAll(): StockAlert[] {

        return this.repository.findAll();

    }

    findById(id: string): StockAlert {

        const alert = this.repository.findById(id);

        if (!alert) {
            throw new AppError("Alert not found.", 404);
        }

        return alert;

    }

    exists(id: string): boolean {

        return this.repository.findById(id) !== undefined;

    }

    /**
     * Se ejecuta cada vez que se registra un InventoryMovement.
     * Abre una alerta si el stock cae al minimo o por debajo,
     * y cierra la alerta activa si el stock se recupera por encima del minimo.
     */
    checkStock(product: Product): void {

        const activeAlert = this.repository.findActiveByProductId(product.id);

        if (product.currentStock <= product.minimumStock) {

            if (!activeAlert) {

                const alert = new StockAlert(
                    uuid(),
                    product.id,
                    product.currentStock,
                    AlertStatus.ACTIVE
                );

                this.repository.create(alert);

            }

            return;

        }

        if (activeAlert) {

            activeAlert.status = AlertStatus.CLOSED;
            activeAlert.closedAt = new Date();

            this.repository.update(activeAlert);

        }

    }

}