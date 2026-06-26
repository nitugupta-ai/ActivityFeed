import api from "../api/axios";
import type { Activity, ActivityResponse } from "../types/activity";

export const getActivities = async (
  cursor?: string
): Promise<ActivityResponse> => {
  const response = await api.get("/activities", {
    params: {
      cursor,
      limit: 10,
    },
  });

  return response.data;
};

export const createActivity = async (activity: {
  actorName: string;
  type: string;
  entityId: string;
}): Promise<Activity> => {
  const response = await api.post("/activities", {
    actorId: crypto.randomUUID(),
    actorName: activity.actorName,
    type: activity.type,
    entityId: activity.entityId,
    metadata: {},
  });

  // Return only the created activity
  return response.data.data;
};