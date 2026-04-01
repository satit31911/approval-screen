export type ApprovalStatus = 'P' | 'A' | 'R';

export interface ApprovalDocument {
  id: number;
  title: string;
  reason: string;
  status: string;
  isSelected: boolean;
}