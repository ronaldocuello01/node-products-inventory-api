import { Request, Response, NextFunction } from "express";
import { SupplierService } from "../services/SupplierService";


interface SupplierParams {
    id: string;
}

export class SupplierController {

    constructor(
        private readonly supplierService: SupplierService
    ) {}
    

    create = (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const supplier = this.supplierService.create(req.body);
            return res.status(201).json(supplier);
        } catch (error) {
            next(error);
        }
    };

    findAll = (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const suppliers = this.supplierService.findAll();
            return res.json(suppliers);
        } catch (error) {
            next(error);
        }
    };

    findById = (
        req: Request<SupplierParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const supplier = this.supplierService.findById(req.params.id);
            return res.json(supplier);
        } catch (error) {
            next(error);
        }
    };

}