import { Button } from "@/components/ui/button";
import { Play, Pause } from "lucide-react";
import type { Stats } from "@/types";
import { SidebarTrigger } from "@/components/ui/sidebar";

type HeaderProps = {
  stats: Stats;
  isSimulating: boolean;
  onToggleSimulation: () => void;
};

export function Header({ isSimulating, onToggleSimulation }: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6 py-4">
      <SidebarTrigger className="lg:hidden" />
      <div className="flex-1">
        <h1 className="text-2xl font-bold tracking-tight">Real-Time Fraud Analysis</h1>
        <p className="text-muted-foreground">Live transaction monitoring and anomaly detection</p>
      </div>
      <div className="flex items-center gap-4">
        <Button onClick={onToggleSimulation} variant="outline" size="sm">
          {isSimulating ? <Pause className="mr-2 h-4 w-4" /> : <Play className="mr-2 h-4 w-4" />}
          {isSimulating ? 'Pause' : 'Start'} Simulation
        </Button>
      </div>
    </header>
  );
}
