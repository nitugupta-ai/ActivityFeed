import { Schema, model } from "mongoose";
import { IActivity } from "../interfaces/activity.interface";

const activitySchema = new Schema<IActivity>(
  {
    tenantId: {
      type: String,
      required: true,
      index: true,
    },

    actorId: {
      type: String,
      required: true,
    },

    actorName: {
      type: String,
      required: true,
    },

    type: {
      type: String,
      required: true,
    },

    entityId: {
      type: String,
      required: true,
    },

    metadata: {
      type: Schema.Types.Mixed,
      default: {},
    },
  },
  {
    timestamps: true,
  }
);

activitySchema.index({
  tenantId: 1,
  createdAt: -1,
});

export default model<IActivity>("Activity", activitySchema);