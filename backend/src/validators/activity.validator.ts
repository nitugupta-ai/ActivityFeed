import { z } from "zod";

export const activitySchema = z.object({
  actorId: z.string().min(1, "Actor ID is required"),

  actorName: z.string().min(1, "Actor Name is required"),

  type: z.enum(["LOGIN", "CREATE", "UPDATE", "DELETE"]),

  entityId: z.string().min(1, "Entity ID is required"),

  metadata: z.record(z.string(), z.any()).optional(),
});