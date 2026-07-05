import { Request, Response, NextFunction } from "express";
import { AlertService } from "../services/AlertService";


interface AlertParams {
    id: string;
}

export class AlertController {

    constructor(
        private readonly AlertService: AlertService
    ) {}
    

    create = (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const stockAlerts = this.AlertService.create(req.body);
            return res.status(201).json(stockAlerts);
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
            const alerts = this.AlertService.findAll();
            return res.json(alerts);
        } catch (error) {
            next(error);
        }
    };

    findById = (
        req: Request<AlertParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const alert = this.AlertService.findById(req.params.id);
            return res.json(alert);
        } catch (error) {
            next(error);
        }
    };

}