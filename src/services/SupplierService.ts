import { v4 as uuid } from "uuid";

import { AppError } from "../utils/AppError";
import { ISupplierRepository } from "../repositories/interfaces/ISupplierRepository";
import { CreateSupplierDTO } from "../dto/CreateSupplierDTO";
import { Supplier } from "../entities/Supplier";

export class SupplierService {

    constructor(
        private readonly repository: ISupplierRepository
    ) { }

    create(dto: CreateSupplierDTO): Supplier {

        if (!dto.name.trim()) {
            throw new AppError("Supplier name is required.");
        }

        if (!dto.email.trim()) {
            throw new AppError("A Email is required.");
        }

        if (!dto.phone.trim()) {
            throw new AppError("A Phone is required.");
        }

        const supplier = new Supplier(
            uuid(),
            dto.name,
            dto.email,
            dto.phone
        );

        return this.repository.create(supplier);

    }

    findAll(): Supplier[] {

        return this.repository.findAll();

    }

    findById(id: string): Supplier {

        const supplier = this.repository.findById(id);

        if (!supplier) {
            throw new AppError("Supplier not found.", 404);
        }

        return supplier;

    }

    exists(id: string): boolean {

        return this.repository.findById(id) !== undefined;

    }


}