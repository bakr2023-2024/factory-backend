import express, {
  type NextFunction,
  type Request,
  type Response,
} from "express";
import { HttpException } from "./utils/exceptions";
import authRouter from "./modules/auth/auth.route";
import itemRouter from "./modules/item/item.route";
import variantRouter from "./modules/variant/variant.route";
import supplierRouter from "./modules/supplier/supplier.route";
import customerRouter from "./modules/customer/customer.route";
import importRouter from "./modules/import/import.route";
import exportRouter from "./modules/export/export.route";
import importItemRouter from "./modules/importItem/importItem.route";
import exportItemRouter from "./modules/exportItem/exportItem.route";
import seasonRouter from "./modules/season/season.route";
import weekRouter from "./modules/week/week.route";
import productionDayRouter from "./modules/productionDay/productionDay.route";
import productionEntryRouter from "./modules/productionEntry/productionEntry.route";
import productionBatchRouter from "./modules/productionBatch/productionBatch.route";
import consumptionRouter from "./modules/consumption/consumption.route";
import customerReturnRouter from "./modules/customerReturn/customerReturn.route";
import customerReturnItemRouter from "./modules/customerReturnItem/customerReturnItem.route";
import supplierReturnRouter from "./modules/supplierReturn/supplierReturn.route";
import supplierReturnItemRouter from "./modules/supplierReturnItem/supplierReturnItem.route";
import stockMovementRouter from "./modules/stockMovement/stockMovement.route";
import reportRouter from "./modules/report/report.route";
import laborerRouter from "./modules/laborer/laborer.route";
import rateRouter from "./modules/rate/rate.route";
import attendanceRouter from "./modules/attendance/attendance.route";
import loanRouter from "./modules/loan/loan.route";
import loanPaymentRouter from "./modules/loanPayment/loanPayment.route";
import paymentRouter from "./modules/payment/payment.route";
import expenseRouter from "./modules/expense/expense.route";
import { ErrorDetail } from "./utils/types/types";
import { authentication } from "./middleware/auth.middleware";
import cors from "cors";
const app = express();
app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());
app.use("/auth", authRouter);
app.use("/items", authentication, itemRouter);
app.use("/variants", authentication, variantRouter);
app.use("/suppliers", authentication, supplierRouter);
app.use("/customers", authentication, customerRouter);
app.use("/imports", authentication, importRouter);
app.use("/exports", authentication, exportRouter);
app.use("/importItems", authentication, importItemRouter);
app.use("/exportItems", authentication, exportItemRouter);
app.use("/seasons", authentication, seasonRouter);
app.use("/weeks", authentication, weekRouter);
app.use("/productionDays", authentication, productionDayRouter);
app.use("/productionEntries", authentication, productionEntryRouter);
app.use("/productionBatches", authentication, productionBatchRouter);
app.use("/consumptions", authentication, consumptionRouter);
app.use("/customerReturns", authentication, customerReturnRouter);
app.use("/customerReturnItems", authentication, customerReturnItemRouter);
app.use("/supplierReturns", authentication, supplierReturnRouter);
app.use("/supplierReturnItems", authentication, supplierReturnItemRouter);
app.use("/stockMovements", authentication, stockMovementRouter);
app.use("/reports", authentication, reportRouter);
app.use("/laborers", authentication, laborerRouter);
app.use("/rates", authentication, rateRouter);
app.use("/attendances", authentication, attendanceRouter);
app.use("/loans", authentication, loanRouter);
app.use("/loanPayments", authentication, loanPaymentRouter);
app.use("/payments", authentication, paymentRouter);
app.use("/expenses", authentication, expenseRouter);
app.get("/", (req: Request, res: Response) =>
  res.json({ message: "Welcome to factory backend" }),
);
app.use(
  (err: HttpException, req: Request, res: Response, next: NextFunction) => {
    const json: { message: string; stack?: string; cause?: ErrorDetail[] } = {
      message: err.message || "Internal Server Error",
    };
    if (process.env["MODE"] == "DEV") json.stack = err.stack;
    if (err.cause) json.cause = err.cause;
    return res.status(err.statusCode || 500).json(json);
  },
);

export default app;
