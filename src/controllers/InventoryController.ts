import { Request, Response, NextFunction } from "express";
import { InventoryService } from "../services/InventoryService";


interface InventoryParams {
    id: string;
}

export class InventoryController {

    constructor(
        private readonly inventoryService: InventoryService
    ) {}
    

    create = (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const inventory = this.inventoryService.adjust(req.body);
            return res.status(201).json(inventory);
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
            const inventories = this.inventoryService.findAll();
            return res.json(inventories);
        } catch (error) {
            next(error);
        }
    };

    findById = (
        req: Request<InventoryParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const inventory = this.inventoryService.findById(req.params.id);
            return res.json(inventory);
        } catch (error) {
            next(error);
        }
    };

}