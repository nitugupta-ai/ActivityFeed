import { Router } from "express";
import { ActivityController } from "../controllers/activity.controller";
import { tenantMiddleware } from "../middleware/activity.middleware";
import { errorHandler } from "../middleware/error.middleware";

const router = Router();

router.use(tenantMiddleware);
// router.use(errorHandler);

router.post("/", ActivityController.createActivity);

router.get("/", ActivityController.getActivities);


router.post("/seed", ActivityController.seedActivities);


export default router;