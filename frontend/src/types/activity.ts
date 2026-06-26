  export interface Activity {
  _id: string;
  actorId: string;
  actorName: string;
  type: string;
  entityId: string;
  metadata: Record<string, unknown>;
  createdAt: string;
}

export interface ActivityResponse {
  success: boolean;
  data: {
    activities: Activity[];
    nextCursor: string | null;
    hasMore: boolean;
  };
}