import { db } from "../../database/memory";
import { StockAlert } from "../../entities/StockAlert";
import { AlertStatus } from "../../enums/AlertStatus";
import { IAlertRepository } from "../interfaces/IAlertRepository";

export class MemoryAlertRepository implements IAlertRepository {

    create(alert: StockAlert): StockAlert {

        db.stockAlerts.push(alert);

        return alert;
    }

    findAll(): StockAlert[] {

        return db.stockAlerts;

    }

    findById(id: string): StockAlert | undefined {

        return db.stockAlerts.find(a => a.id === id);

    }

    findActiveByProductId(productId: string): StockAlert | undefined {

        return db.stockAlerts.find(
            a => a.productId === productId && a.status === AlertStatus.ACTIVE
        );

    }

    update(alert: StockAlert): StockAlert {

        const index = db.stockAlerts.findIndex(a => a.id === alert.id);

        db.stockAlerts[index] = alert;

        return alert;

    }

}
