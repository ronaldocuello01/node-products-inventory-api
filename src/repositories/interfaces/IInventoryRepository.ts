import { InventoryMovement } from "../../entities/InventoryMovement";


export interface IInventoryRepository {

    adjust(inventory: InventoryMovement): InventoryMovement;

    findAll(): InventoryMovement[];

    findById(id: string): InventoryMovement | undefined;

    update(inventory: InventoryMovement): InventoryMovement;

}