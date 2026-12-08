export type FittingStatus =
  | 'PENDING'
  | 'SUBMITTING'
  | 'PROCESSING'
  | 'COMPLETED'
  | 'FAILED'
  | 'SUBMISSION_UNKNOWN';

export interface Fitting {
  id: string;
  storeId: string;
  status: FittingStatus;
  garmentCount: number;
  prompt: string | null;
  estimatedCostUsd: number;
  failureReason: string | null;
  resultUrl: string | null;
  createdAt: string;
  updatedAt: string;
}
