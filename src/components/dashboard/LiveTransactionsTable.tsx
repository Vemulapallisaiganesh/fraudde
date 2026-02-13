"use client"

import { useState } from "react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from "@/components/ui/dialog";
import { ScrollArea } from "@/components/ui/scroll-area";
import { AlertCircle, Bot, Loader2 } from "lucide-react";
import { getFraudExplanation } from "@/app/actions/fraud";
import type { Transaction } from "@/types";

type LiveTransactionsTableProps = {
  transactions: Transaction[];
};

export function LiveTransactionsTable({ transactions }: LiveTransactionsTableProps) {
  const [selectedTransaction, setSelectedTransaction] = useState<Transaction | null>(null);
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isExplanationLoading, setIsExplanationLoading] = useState(false);

  const handleViewDetails = (transaction: Transaction) => {
    setSelectedTransaction(transaction);
    setExplanation(null); // Reset explanation on new dialog open
  };

  const handleFetchExplanation = async () => {
    if (!selectedTransaction || !selectedTransaction.isFraudulent) return;
    setIsExplanationLoading(true);
    try {
      const result = await getFraudExplanation({
        transactionId: selectedTransaction.transactionId,
        amount: selectedTransaction.amount,
        merchant: selectedTransaction.merchant,
        location: selectedTransaction.location,
        timestamp: selectedTransaction.timestamp,
        riskScore: selectedTransaction.fraudRiskScore!,
        riskFactors: [selectedTransaction.reasoning || 'Unspecified risk factor'],
      });
      setExplanation(result.explanation);
    } catch (error) {
      setExplanation("Failed to load detailed explanation.");
    } finally {
      setIsExplanationLoading(false);
    }
  };

  const getRiskColor = (score: number) => {
    if (score > 80) return "text-destructive";
    if (score > 50) return "text-yellow-500";
    return "text-green-500";
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle>Live Transaction Feed</CardTitle>
        </CardHeader>
        <CardContent>
          <ScrollArea className="h-[480px]">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Transaction</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-center">Risk</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {transactions.length > 0 ? transactions.map((tx) => (
                  <TableRow key={tx.transactionId} className={tx.isFraudulent ? "bg-destructive/10" : ""}>
                    <TableCell>
                      <div className="font-medium">{tx.merchant}</div>
                      <div className="text-sm text-muted-foreground">{tx.location}</div>
                    </TableCell>
                    <TableCell>${tx.amount.toFixed(2)}</TableCell>
                    <TableCell className={`text-center font-bold ${getRiskColor(tx.fraudRiskScore ?? 0)}`}>
                      {tx.fraudRiskScore?.toFixed(0)}
                    </TableCell>
                    <TableCell className="text-right">
                      {tx.isFraudulent ? (
                        <Button variant="destructive" size="sm" onClick={() => handleViewDetails(tx)}>
                          <AlertCircle className="mr-2 h-4 w-4" />
                          Review
                        </Button>
                      ) : (
                        <Badge variant="secondary">Cleared</Badge>
                      )}
                    </TableCell>
                  </TableRow>
                )) : (
                  <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                      Waiting for transactions...
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </ScrollArea>
        </CardContent>
      </Card>

      <Dialog open={!!selectedTransaction} onOpenChange={(open) => !open && setSelectedTransaction(null)}>
        <DialogContent className="sm:max-w-[480px]">
          <DialogHeader>
            <DialogTitle>Transaction Details</DialogTitle>
            <DialogDescription>
              Transaction ID: {selectedTransaction?.transactionId}
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-4 py-4">
            <div className="grid grid-cols-2 gap-2 text-sm">
                <div><span className="font-medium">Amount:</span> ${selectedTransaction?.amount.toFixed(2)}</div>
                <div><span className="font-medium">Merchant:</span> {selectedTransaction?.merchant}</div>
                <div><span className="font-medium">Location:</span> {selectedTransaction?.location}</div>
                <div><span className="font-medium">User ID:</span> {selectedTransaction?.userId}</div>
                <div className="col-span-2"><span className="font-medium">Timestamp:</span> {selectedTransaction && new Date(selectedTransaction.timestamp).toLocaleString()}</div>
            </div>
            
            <Card className="bg-muted/50">
                <CardHeader className="pb-2">
                    <CardTitle className="text-base flex items-center gap-2">
                        <Bot className="w-5 h-5" /> AI Analysis
                    </CardTitle>
                </CardHeader>
                <CardContent>
                    <p className="text-sm font-semibold">
                      Risk Score: <span className="font-bold text-destructive">{selectedTransaction?.fraudRiskScore?.toFixed(0)}</span>
                    </p>
                    <p className="text-sm text-muted-foreground mt-1">
                      <span className="font-semibold text-foreground">Initial Reason:</span> {selectedTransaction?.reasoning}
                    </p>
                    {explanation ? (
                      <div className="mt-4 border-t pt-4">
                         <p className="text-sm font-semibold text-foreground">Detailed Explanation:</p>
                         <p className="text-sm text-muted-foreground mt-1">{explanation}</p>
                      </div>
                    ) : (
                        <Button onClick={handleFetchExplanation} disabled={isExplanationLoading} size="sm" className="mt-4 w-full">
                            {isExplanationLoading ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Bot className="mr-2 h-4 w-4"/>}
                            {isExplanationLoading ? "Generating..." : "Generate Detailed Explanation"}
                        </Button>
                    )}
                </CardContent>
            </Card>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedTransaction(null)}>Close</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
