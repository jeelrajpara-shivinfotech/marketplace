export type OfferStatus =
  | "pending"
  | "assigned"
  | "rejected"
  | "completed"
  | "cancelled"
  | "deleted";

export interface OfferData extends Record<string, unknown> {
  id: string;
  projectId?: string;
  projectName: string;
  customer: string;
  offerPrice: string;
  status: OfferStatus;
  date: string;
}

export interface OfferCountData {
  pending: number;
  assigned: number;
  rejected: number;
  completed: number;
  cancelled: number;
  all: number;
  deleted: number;
}
