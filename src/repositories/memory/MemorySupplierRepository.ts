import { db } from "../../database/memory";
import { Supplier } from "../../entities/Supplier";
import { ISupplierRepository } from "../interfaces/ISupplierRepository";

export class MemorySupplierRepository implements ISupplierRepository {

    create(supplier: Supplier): Supplier {

        db.suppliers.push(supplier);

        return supplier;
    }

    findAll(): Supplier[] {

        return db.suppliers;

    }

    findById(id: string): Supplier | undefined {

        return db.suppliers.find(p => p.id === id);

    }

    update(supplier: Supplier): Supplier {

        const index = db.suppliers.findIndex(p => p.id === supplier.id);

        db.suppliers[index] = supplier;

        return supplier;

    }

}