import { Request, Response, NextFunction } from "express";
import { ActivityService } from "../services/activity.service";
import Activity from "../models/activity.model";
import { activitySchema } from "../validators/activity.validator";

export class ActivityController {

  /**
   * Seed Database
   */
  static async seedActivities(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const activities = [];

      for (let i = 1; i <= 25; i++) {
        activities.push({
          tenantId: "company-1",
          actorId: `user-${i}`,
          actorName: `User ${i}`,
          type: ["LOGIN", "CREATE", "UPDATE", "DELETE"][i % 4],
          entityId: `entity-${1000 + i}`,
          metadata: {
            department: ["Engineering", "HR", "Sales", "Finance"][i % 4],
            status: i % 2 === 0 ? "Success" : "Pending",
          },
        });
      }

      const result = await Activity.insertMany(activities);

      return res.status(201).json({
        success: true,
        count: result.length,
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * POST /activities
   */
  static async createActivity(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      activitySchema.parse(req.body);
      const activity = await ActivityService.createActivity({...req.body,tenantId: req.tenantId!,});

      return res.status(201).json({
        success: true,
        message: "Activity created successfully",
        data: activity,
      });
    } catch (error) {
      next(error);
    }
  }

  /**
   * GET /activities
   */
  static async getActivities(
    req: Request,
    res: Response,
    next: NextFunction
  ) {
    try {
      const tenantId = req.tenantId!;

      const cursor = req.query.cursor as string | undefined;
      const limit = Number(req.query.limit) || 20;

      const result = await ActivityService.getActivities(
        req.tenantId!,
        cursor,
        limit
    );

    return res.status(200).json({
        success: true,
        data: result
    });
    } catch (error) {
      next(error);
    }
  }
}