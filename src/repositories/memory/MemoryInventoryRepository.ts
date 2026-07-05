import { db } from "../../database/memory";
import { InventoryMovement } from "../../entities/InventoryMovement";
import { IInventoryRepository } from "../interfaces/IInventoryRepository";

export class MemoryInventoryRepository implements IInventoryRepository {

    adjust(supplier: InventoryMovement): InventoryMovement {

        db.inventoryMovements.push(supplier);

        return supplier;
    }

    findAll(): InventoryMovement[] {

        return db.inventoryMovements;

    }

    findById(id: string): InventoryMovement | undefined {

        return db.inventoryMovements.find(p => p.id === id);

    }

    update(supplier: InventoryMovement): InventoryMovement {

        const index = db.inventoryMovements.findIndex(p => p.id === supplier.id);

        db.inventoryMovements[index] = supplier;

        return supplier;

    }

}