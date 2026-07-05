import { Request, Response, NextFunction } from "express";
import { ProductService } from "../services/ProductService";


interface ProductParams {
    id: string;
}

export class ProductController {

    constructor(
        private readonly productService: ProductService
    ) {}
    

    create = (
        req: Request,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const product = this.productService.create(req.body);
            return res.status(201).json(product);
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
            const products = this.productService.findAll();
            return res.json(products);
        } catch (error) {
            next(error);
        }
    };

    findById = (
        req: Request<ProductParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const product = this.productService.findById(req.params.id);
            return res.json(product);
        } catch (error) {
            next(error);
        }
    };

    updateStock = (
        req: Request<ProductParams>,
        res: Response,
        next: NextFunction
    ) => {
        try {
            const product = this.productService.updateStock(
                req.params.id,
                req.body.quantity
            );
            return res.json(product);
        } catch (error) {
            next(error);
        }
    };
}