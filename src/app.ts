import express from "express";

import routes from "./config/routes";
import { errorHandler } from "./utils/errorHandler";

const app = express();

app.use(express.json());

app.use(routes);

app.use(errorHandler);

export default app;
