import Activity from "../models/activity.model";
import { IActivity } from "../interfaces/activity.interface";

export class ActivityService {
  static async createActivity(data: IActivity) {
    return await Activity.create(data);
  }

  static async getActivities(
    tenantId: string,
    cursor?: string,
    limit: number = 20
  ) {
    const filter: any = {
      tenantId,
    };

    if (cursor) {
      filter.createdAt = {
        $lt: new Date(cursor),
      };
    }

    const activities = await Activity.find(filter)
      .sort({ createdAt: -1 })
      .limit(limit)
      .select(
        "_id actorId actorName type entityId metadata createdAt"
      );

    const nextCursor =
      activities.length > 0
        ? activities[activities.length - 1].createdAt
        : null;

    return {
      activities,
      nextCursor,
      hasMore: activities.length === limit,
    };
  }
}