export interface Proposal {
  id: string;
  location: string;
  author: string;
  summary: string;
  imageUrl: string;
  dystopianImageUrl: string;
  tempReduction: number;
  netApproval: number;
  userVote: 'up' | 'down' | null;
  replies: Reply[];
}

export interface Reply {
  id: string;
  author: string;
  content: string;
  timestamp: string;
}

export interface Metrics {
  hmScore: number;
  tempDrop: number;
  costEstimate: number;
}
