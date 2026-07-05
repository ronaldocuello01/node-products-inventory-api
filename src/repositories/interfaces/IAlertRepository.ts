import { StockAlert } from "../../entities/StockAlert";

export interface IAlertRepository {

    create(alert: StockAlert): StockAlert;

    findAll(): StockAlert[];

    findById(id: string): StockAlert | undefined;

    findActiveByProductId(productId: string): StockAlert | undefined;

    update(alert: StockAlert): StockAlert;

}
