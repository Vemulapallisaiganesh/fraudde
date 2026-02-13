'use client';

import { useEffect, useState } from 'react';
import type { Transaction, Stats } from '@/types';
import { generateMockTransaction } from '@/lib/mock-data';
import { getFraudScore } from '@/app/actions/fraud';
import { useToast } from '@/hooks/use-toast';
import { Header } from './Header';
import { StatsCards } from './StatsCards';
import { LiveTransactionsTable } from './LiveTransactionsTable';
import { FraudAnalysisChart } from './FraudAnalysisChart';

const SIMULATION_INTERVAL = 3000; // in milliseconds
const MAX_TRANSACTIONS = 50;

export function DashboardClient() {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [stats, setStats] = useState<Stats>({
    totalTransactions: 0,
    flaggedTransactions: 0,
    totalValue: 0,
    fraudulentValue: 0,
  });
  const [isSimulating, setIsSimulating] = useState(true);
  const { toast } = useToast();

  useEffect(() => {
    if (!isSimulating) return;

    const intervalId = setInterval(async () => {
      const mockTransaction = generateMockTransaction();
      const scoreData = await getFraudScore(mockTransaction);

      const newTransaction: Transaction = {
        ...mockTransaction,
        ...scoreData,
        time: new Date(mockTransaction.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' }),
      };

      setTransactions((prev) => [newTransaction, ...prev.slice(0, MAX_TRANSACTIONS - 1)]);
      
      setStats((prev) => {
        const newTotalValue = prev.totalValue + newTransaction.amount;
        const newFraudulentValue = newTransaction.isFraudulent
          ? prev.fraudulentValue + newTransaction.amount
          : prev.fraudulentValue;

        return {
          totalTransactions: prev.totalTransactions + 1,
          flaggedTransactions: newTransaction.isFraudulent ? prev.flaggedTransactions + 1 : prev.flaggedTransactions,
          totalValue: newTotalValue,
          fraudulentValue: newFraudulentValue,
        };
      });

      if (newTransaction.isFraudulent) {
        toast({
          variant: "destructive",
          title: "High-Risk Transaction Flagged",
          description: `Transaction ${newTransaction.transactionId.slice(-6)} for $${newTransaction.amount.toFixed(2)} is potentially fraudulent.`,
        });
      }
    }, SIMULATION_INTERVAL);

    return () => clearInterval(intervalId);
  }, [isSimulating, toast]);

  return (
    <div className="flex flex-col w-full">
      <Header 
        stats={stats} 
        isSimulating={isSimulating}
        onToggleSimulation={() => setIsSimulating(!isSimulating)}
      />
      <main className="flex-1 p-4 md:p-6 lg:p-8 space-y-8">
        <StatsCards stats={stats} />
        <div className="grid gap-8 lg:grid-cols-5">
          <div className="lg:col-span-3">
            <LiveTransactionsTable transactions={transactions} />
          </div>
          <div className="lg:col-span-2">
            <FraudAnalysisChart transactions={transactions} />
          </div>
        </div>
      </main>
    </div>
  );
}
