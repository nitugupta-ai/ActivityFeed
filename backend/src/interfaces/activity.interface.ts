export interface IActivity {
  tenantId: string;
  actorId: string;
  actorName: string;
  type: string;
  entityId: string;
  metadata: Record<string, unknown>;
  createdAt?: Date;
  updatedAt?: Date;
}