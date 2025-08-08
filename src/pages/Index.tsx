import { useState } from 'react';
import { ControlHeader } from '@/components/ControlHeader';
import { CameraFeed } from '@/components/CameraFeed';
import { StatsPanel } from '@/components/StatsPanel';
import { NotificationPanel } from '@/components/NotificationPanel';

interface Ant {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  speed: number;
  trail: { x: number; y: number }[];
}

const Index = () => {
  const [ants, setAnts] = useState<Ant[]>([]);
  const [currentViolation, setCurrentViolation] = useState<string>('');

  const handleAntUpdate = (newAnts: Ant[]) => {
    setAnts(newAnts);
  };

  const handleViolation = (message: string) => {
    setCurrentViolation(message);
    // Clear the violation after a short delay to prevent spam
    setTimeout(() => setCurrentViolation(''), 100);
  };

  return (
    <div className="min-h-screen bg-background p-4 space-y-4">
      <ControlHeader />
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Camera Feed - Takes up 2 columns on large screens */}
        <div className="lg:col-span-2">
          <CameraFeed 
            onAntUpdate={handleAntUpdate}
            onViolation={handleViolation}
          />
        </div>
        
        {/* Stats Panel */}
        <div>
          <StatsPanel ants={ants} />
        </div>
      </div>

      {/* Notifications Panel */}
      <div className="max-w-2xl">
        <NotificationPanel newViolation={currentViolation} />
      </div>
    </div>
  );
};

export default Index;
