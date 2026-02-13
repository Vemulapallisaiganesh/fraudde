import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";

export default function TransactionsPage() {
    return (
        <div className="flex flex-col w-full">
            <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
                 <div className="flex-1">
                    <h1 className="text-2xl font-bold tracking-tight">Transactions</h1>
                    <p className="text-muted-foreground">View all past transactions.</p>
                </div>
            </header>
            <main className="flex-1 p-4 md:p-6 lg:p-8">
                <Card>
                    <CardHeader>
                        <CardTitle>All Transactions</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p>A table of all transactions will be displayed here.</p>
                    </CardContent>
                </Card>
            </main>
        </div>
    );
}
