export type Transaction = {
  transactionId: string;
  userId: string;
  amount: number;
  merchant: string;
  timestamp: string;
  transactionType: 'purchase' | 'withdrawal' | 'transfer' | 'payment';
  location: string;
  // from AI
  fraudRiskScore?: number;
  isFraudulent?: boolean;
  reasoning?: string;
  explanation?: string;
  // for chart
  time: string;
};

export type Stats = {
  totalTransactions: number;
  flaggedTransactions: number;
  totalValue: number;
  fraudulentValue: number;
};
