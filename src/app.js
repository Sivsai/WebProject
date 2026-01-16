import express from "express";
import authRoutes from "./routes/auth.routes.js";
import adminRoutes from "./routes/admin.routes.js";
import { errorMiddleware } from "./middleware/error.middleware.js";
import { logger } from "./utils/logger.js";
const app = express();

app.use(logger);
app.use(express.json());
app.use("/api/v1/auth", authRoutes);
app.use("/api/v1/admin", adminRoutes);
app.use(errorMiddleware);

export default app;
