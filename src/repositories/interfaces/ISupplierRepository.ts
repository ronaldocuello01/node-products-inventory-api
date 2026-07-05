import { Supplier } from "../../entities/Supplier";

export interface ISupplierRepository {

    create(supplier: Supplier): Supplier;

    findAll(): Supplier[];

    findById(id: string): Supplier | undefined;

    update(supplier: Supplier): Supplier;

}