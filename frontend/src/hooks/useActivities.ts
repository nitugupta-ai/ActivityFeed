import { useState, useEffect, useCallback } from "react";
import type { Activity } from "../types/activity";
import {
  getActivities,
  createActivity,
} from "../services/activity.service";

interface CreateActivityPayload {
  actorName: string;
  type: string;
  entityId: string;
}

export const useActivities = () => {
  const [activities, setActivities] = useState<Activity[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [cursor, setCursor] = useState<string | null>(null);
  const [hasMore, setHasMore] = useState(true);

  const [filter, setFilter] = useState("ALL");

  /**
   * Fetch Activities
   */
  const fetchActivities = useCallback(async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const response = await getActivities(cursor ?? undefined);

      setActivities((prev) => [
        ...prev,
        ...response.data.activities,
      ]);

      setCursor(response.data.nextCursor);

      setHasMore(response.data.hasMore);
    } catch (err) {
      console.error(err);
      setError("Failed to load activities.");
    } finally {
      setLoading(false);
    }
  }, [cursor, hasMore, loading]);

  /**
   * Optimistic Create Activity
   */
  const addActivity = async (
    formData: CreateActivityPayload
  ) => {
    const tempId = `temp-${Date.now()}`;

    const optimisticActivity: Activity = {
      _id: tempId,
      actorId: crypto.randomUUID(),
      actorName: formData.actorName,
      type: formData.type,
      entityId: formData.entityId,
      metadata: {},
      createdAt: new Date().toISOString(),
    };

    // Optimistic UI
    setActivities((prev) => [
      optimisticActivity,
      ...prev,
    ]);

    try {
      const savedActivity = await createActivity({
        actorName: formData.actorName,
        type: formData.type,
        entityId: formData.entityId,
      });

      setActivities((prev) =>
        prev.map((activity) =>
          activity._id === tempId
            ? savedActivity
            : activity
        )
      );
    } catch (err) {
      console.error(err);

      // Rollback
      setActivities((prev) =>
        prev.filter(
          (activity) => activity._id !== tempId
        )
      );

      alert("Failed to create activity.");
    }
  };

  /**
   * Initial Load
   */
  useEffect(() => {
    fetchActivities();
  }, [fetchActivities]);

  /**
   * Filter Activities
   */
  const filteredActivities =
    filter === "ALL"
      ? activities
      : activities.filter(
          (activity) => activity.type === filter
        );

  return {
    activities: filteredActivities,
    loading,
    error,
    hasMore,
    fetchActivities,
    addActivity,
    filter,
    setFilter,
  };
};