import React from "react";
import type { Activity } from "../types/activity";

interface Props {
  activity: Activity;
}

const ActivityCard = ({ activity }: Props) => {
  return (
    <div
      style={{
        border: "1px solid #ddd",
        borderRadius: "8px",
        padding: "15px",
        marginBottom: "12px",
      }}
    >
      <h3>{activity.actorName}</h3>

      <p>
        <strong>Activity:</strong> {activity.type}
      </p>

      <p>
        <strong>Entity:</strong> {activity.entityId}
      </p>

      <small>
        {new Date(activity.createdAt).toLocaleString()}
      </small>
    </div>
  );
};

export default React.memo(ActivityCard);