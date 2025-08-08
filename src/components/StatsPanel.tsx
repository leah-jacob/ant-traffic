import { useEffect, useState } from 'react';
import { Card } from '@/components/ui/card';

interface Ant {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  trail: { x: number; y: number }[];
}

interface StatsPanelProps {
  ants: Ant[];
}

export const StatsPanel = ({ ants }: StatsPanelProps) => {
  const [totalViolations, setTotalViolations] = useState(0);
  const [uptime, setUptime] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setUptime(prev => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simulate violations increasing
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        setTotalViolations(prev => prev + 1);
      }
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const totalAnts = ants.length;
  const averageSpeed = ants.length > 0 
    ? ants.reduce((sum, ant) => sum + ant.speed, 0) / ants.length 
    : 0;
  const fastestAnt = ants.reduce((fastest, ant) => 
    ant.speed > fastest.speed ? ant : fastest, 
    ants[0] || { id: 0, speed: 0 }
  );
  
  const formatUptime = (seconds: number) => {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const stats = [
    {
      label: "ANTS DETECTED",
      value: totalAnts.toString(),
      color: "text-primary"
    },
    {
      label: "AVG SPEED",
      value: `${averageSpeed.toFixed(1)} px/s`,
      color: "text-traffic-green"
    },
    {
      label: "FASTEST ANT",
      value: `#${fastestAnt?.id || 0}`,
      color: "text-traffic-yellow"
    },
    {
      label: "VIOLATIONS",
      value: totalViolations.toString(),
      color: "text-traffic-red"
    },
    {
      label: "SYSTEM UPTIME",
      value: formatUptime(uptime),
      color: "text-primary-glow"
    },
    {
      label: "EFFICIENCY",
      value: `${Math.max(0, 100 - totalViolations * 2)}%`,
      color: totalViolations > 20 ? "text-traffic-red" : "text-traffic-green"
    }
  ];

  return (
    <Card className="bg-gradient-to-br from-card to-card/80 border-primary/20 shadow-control">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-3 h-3 bg-primary rounded-full animate-pulse"></div>
          <span className="text-sm font-mono text-muted-foreground">SYSTEM STATISTICS</span>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => (
            <div key={index} className="space-y-1">
              <div className="text-xs font-mono text-muted-foreground">
                {stat.label}
              </div>
              <div className={`text-xl font-mono font-bold ${stat.color}`}>
                {stat.value}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-primary/20">
          <div className="text-xs font-mono text-muted-foreground mb-2">
            TRAFFIC FLOW STATUS
          </div>
          <div className="flex items-center gap-2">
            <div className={`w-2 h-2 rounded-full ${
              totalViolations < 10 ? 'bg-traffic-green' : 
              totalViolations < 20 ? 'bg-traffic-yellow' : 'bg-traffic-red'
            } animate-pulse`}></div>
            <span className={`text-sm font-mono ${
              totalViolations < 10 ? 'text-traffic-green' : 
              totalViolations < 20 ? 'text-traffic-yellow' : 'text-traffic-red'
            }`}>
              {totalViolations < 10 ? 'OPTIMAL' : 
               totalViolations < 20 ? 'MODERATE' : 'CRITICAL'}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
};