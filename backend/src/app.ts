import express from "express";
import cors from "cors";
import activityRoutes from "./routes/activity.routes";
import { errorHandler } from "./middleware/error.middleware";

const app = express();

app.use(cors());

app.use(express.json());
app.use(errorHandler);

app.use("/activities", activityRoutes);

export default app;