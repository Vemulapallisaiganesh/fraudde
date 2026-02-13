"use client"

import { useMemo } from 'react';
import { Bar, BarChart, XAxis, YAxis, Tooltip } from "recharts"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartContainer,
  ChartTooltipContent,
} from "@/components/ui/chart"
import type { Transaction } from "@/types";

type FraudAnalysisChartProps = {
  transactions: Transaction[];
};

const CHART_TIME_BUCKETS = 10;

export function FraudAnalysisChart({ transactions }: FraudAnalysisChartProps) {
  const chartData = useMemo(() => {
    if (transactions.length === 0) return [];

    const timeBuckets = new Map<string, { safe: number, fraud: number }>();
    
    // We only want to chart the most recent transactions to show a trend
    const recentTransactions = transactions.slice(0, 30).reverse();

    recentTransactions.forEach(tx => {
      if (!timeBuckets.has(tx.time)) {
        timeBuckets.set(tx.time, { safe: 0, fraud: 0 });
      }
      const bucket = timeBuckets.get(tx.time)!;
      if (tx.isFraudulent) {
        bucket.fraud += 1;
      } else {
        bucket.safe += 1;
      }
    });

    const data = Array.from(timeBuckets.entries())
      .map(([time, counts]) => ({ time, ...counts }))
      .slice(-CHART_TIME_BUCKETS);

    return data;
  }, [transactions]);

  const chartConfig = {
    safe: {
      label: "Safe",
      color: "hsl(var(--chart-1))",
    },
    fraud: {
      label: "Fraud",
      color: "hsl(var(--chart-2))",
    },
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Transaction Analysis</CardTitle>
        <CardDescription>Safe vs. Fraudulent Transactions Over Time</CardDescription>
      </CardHeader>
      <CardContent>
        {transactions.length > 0 ? (
          <ChartContainer config={chartConfig} className="h-[400px] w-full">
            <BarChart accessibilityLayer data={chartData} margin={{ top: 20, right: 20, bottom: 5, left: 0 }}>
              <XAxis dataKey="time" tickLine={false} axisLine={false} tickMargin={8} fontSize={12} />
              <YAxis allowDecimals={false} />
              <Tooltip cursor={false} content={<ChartTooltipContent />} />
              <Bar dataKey="safe" fill="var(--color-safe)" radius={4} stackId="a" />
              <Bar dataKey="fraud" fill="var(--color-fraud)" radius={4} stackId="a" />
            </BarChart>
          </ChartContainer>
        ) : (
           <div className="h-[400px] flex items-center justify-center text-muted-foreground">
             No data to display.
           </div>
        )}
      </CardContent>
    </Card>
  )
}
