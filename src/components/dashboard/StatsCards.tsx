import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { DollarSign, CreditCard, ShieldAlert, Percent } from "lucide-react";
import type { Stats } from "@/types";

type StatsCardsProps = {
  stats: Stats;
};

export function StatsCards({ stats }: StatsCardsProps) {
  const { totalTransactions, flaggedTransactions, totalValue, fraudulentValue } = stats;
  const fraudRate = totalTransactions > 0 ? (flaggedTransactions / totalTransactions) * 100 : 0;
  const fraudValueRate = totalValue > 0 ? (fraudulentValue / totalValue) * 100 : 0;

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Total Volume</CardTitle>
          <DollarSign className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            ${totalValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
          <p className="text-xs text-muted-foreground">
            {totalTransactions.toLocaleString()} total transactions
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Fraudulent Value</CardTitle>
          <ShieldAlert className="h-4 w-4 text-destructive" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold text-destructive">
            ${fraudulentValue.toLocaleString('en-US', { maximumFractionDigits: 0 })}
          </div>
          <p className="text-xs text-muted-foreground">
             {fraudValueRate.toFixed(2)}% of total volume
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Flagged Transactions</CardTitle>
          <CreditCard className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">
            +{flaggedTransactions.toLocaleString()}
          </div>
          <p className="text-xs text-muted-foreground">
            out of {totalTransactions.toLocaleString()} transactions
          </p>
        </CardContent>
      </Card>
      <Card>
        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
          <CardTitle className="text-sm font-medium">Fraud Rate</CardTitle>
          <Percent className="h-4 w-4 text-muted-foreground" />
        </CardHeader>
        <CardContent>
          <div className="text-2xl font-bold">{fraudRate.toFixed(2)}%</div>
          <p className="text-xs text-muted-foreground">
            Based on transaction count
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
