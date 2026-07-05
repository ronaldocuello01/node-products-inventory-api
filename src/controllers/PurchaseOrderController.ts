import { Request, Response, NextFunction } from "express";
import { PurchaseOrderService } from "../services/PurchaseOrderService";


interface PurchaseOrderParams {
    id: string;
}

export class PurchaseOrderController {

    constructor(
        private readonly purchaseOrderService: PurchaseOrderService
    ) {}


    create = (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const order = this.purchaseOrderService.create(req.body);
            return res.status(201).json(order);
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
            const orders = this.purchaseOrderService.findAll();
            return res.json(orders);
        } catch (error) {
            next(error);
        }
    };

    findById = (
        req: Request<PurchaseOrderParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const order = this.purchaseOrderService.findById(req.params.id);
            return res.json(order);
        } catch (error) {
            next(error);
        }
    };

    approve = (
        req: Request<PurchaseOrderParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const order = this.purchaseOrderService.approve(req.params.id);
            return res.json(order);
        } catch (error) {
            next(error);
        }
    };

    reject = (
        req: Request<PurchaseOrderParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const order = this.purchaseOrderService.reject(req.params.id);
            return res.json(order);
        } catch (error) {
            next(error);
        }
    };

    receive = (
        req: Request<PurchaseOrderParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const order = this.purchaseOrderService.receive(req.params.id);
            return res.json(order);
        } catch (error) {
            next(error);
        }
    };

}
