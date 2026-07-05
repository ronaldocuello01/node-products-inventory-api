import { v4 as uuid } from "uuid";

import { PurchaseOrder } from "../entities/PurchaseOrder";
import { OrderStatus } from "../enums/OrderStatus";
import { AdjustmentType } from "../enums/AdjustmentType";

import { CreatePurchaseOrderDTO } from "../dto/CreatePurchaseOrderDTO";

import { IPurchaseOrderRepository } from "../repositories/interfaces/IPurchaseOrderRepository";
import { ISupplierRepository } from "../repositories/interfaces/ISupplierRepository";
import { IProductRepository } from "../repositories/interfaces/IProductRepository";

import { InventoryService } from "./InventoryService";

import { AppError } from "../utils/AppError";

export class PurchaseOrderService {

    constructor(
        private readonly repository: IPurchaseOrderRepository,
        private readonly supplierRepository: ISupplierRepository,
        private readonly productRepository: IProductRepository,
        private readonly inventoryService: InventoryService
    ) {}

    create(dto: CreatePurchaseOrderDTO): PurchaseOrder {

        if (!dto.supplierId?.trim()) {
            throw new AppError("Supplier is required.");
        }

        if (!this.supplierRepository.findById(dto.supplierId)) {
            throw new AppError("Supplier not found.", 404);
        }

        if (!dto.items || dto.items.length === 0) {
            throw new AppError("The order must have at least one item.");
        }

        for (const item of dto.items) {

            if (!item.productId?.trim()) {
                throw new AppError("Product is required for every item.");
            }

            if (!item.quantity || item.quantity <= 0) {
                throw new AppError("Quantity must be greater than zero.");
            }

            if (!this.productRepository.findById(item.productId)) {
                throw new AppError(`Product ${item.productId} not found.`, 404);
            }

        }

        const order = new PurchaseOrder(
            uuid(),
            dto.supplierId,
            dto.items.map(item => ({
                productId: item.productId,
                quantity: item.quantity
            })),
            OrderStatus.PENDING
        );

        return this.repository.create(order);

    }

    findAll(): PurchaseOrder[] {

        return this.repository.findAll();

    }

    findById(id: string): PurchaseOrder {

        const order = this.repository.findById(id);

        if (!order) {
            throw new AppError("Purchase order not found.", 404);
        }

        return order;

    }

    approve(id: string): PurchaseOrder {

        const order = this.findById(id);

        if (order.status !== OrderStatus.PENDING) {
            throw new AppError("Only pending orders can be approved.");
        }

        order.status = OrderStatus.APPROVED;
        order.updatedAt = new Date();

        return this.repository.update(order);

    }

    reject(id: string): PurchaseOrder {

        const order = this.findById(id);

        if (order.status !== OrderStatus.PENDING) {
            throw new AppError("Only pending orders can be rejected.");
        }

        order.status = OrderStatus.REJECTED;
        order.updatedAt = new Date();

        return this.repository.update(order);

    }

    /**
     * Recibe la orden: por cada item genera un InventoryMovement de tipo ENTRY,
     * lo que a su vez actualiza el stock del producto y abre/cierra alertas.
     */
    receive(id: string): PurchaseOrder {

        const order = this.findById(id);

        if (order.status !== OrderStatus.APPROVED) {
            throw new AppError("Only approved orders can be received.");
        }

        for (const item of order.items) {

            this.inventoryService.adjust({
                productId: item.productId,
                type: AdjustmentType.ENTRY,
                quantity: item.quantity,
                reason: `Purchase order ${order.id} received.`
            });

        }

        order.status = OrderStatus.RECEIVED;
        order.updatedAt = new Date();

        return this.repository.update(order);

    }

}
