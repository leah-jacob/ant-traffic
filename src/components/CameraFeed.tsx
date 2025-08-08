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

interface CameraFeedProps {
  onAntUpdate: (ants: Ant[]) => void;
  onViolation: (message: string) => void;
}

export const CameraFeed = ({ onAntUpdate, onViolation }: CameraFeedProps) => {
  const [ants, setAnts] = useState<Ant[]>([]);
  const [dimensions] = useState({ width: 480, height: 320 });

  useEffect(() => {
    // Initialize ants
    const initialAnts: Ant[] = Array.from({ length: 5 }, (_, i) => ({
      id: i + 1,
      x: Math.random() * dimensions.width,
      y: Math.random() * dimensions.height,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2,
      speed: Math.random() * 3 + 1,
      trail: []
    }));
    setAnts(initialAnts);
  }, [dimensions]);

  useEffect(() => {
    const interval = setInterval(() => {
      setAnts(prevAnts => {
        const newAnts = prevAnts.map(ant => {
          let newX = ant.x + ant.vx;
          let newY = ant.y + ant.vy;
          let newVx = ant.vx;
          let newVy = ant.vy;

          // Bounce off walls
          if (newX <= 0 || newX >= dimensions.width) {
            newVx = -ant.vx;
            newX = Math.max(0, Math.min(dimensions.width, newX));
          }
          if (newY <= 0 || newY >= dimensions.height) {
            newVy = -ant.vy;
            newY = Math.max(0, Math.min(dimensions.height, newY));
          }

          // Add some randomness
          if (Math.random() < 0.1) {
            newVx += (Math.random() - 0.5) * 0.5;
            newVy += (Math.random() - 0.5) * 0.5;
          }

          const newTrail = [...ant.trail, { x: ant.x, y: ant.y }].slice(-20);

          return {
            ...ant,
            x: newX,
            y: newY,
            vx: newVx,
            vy: newVy,
            speed: Math.sqrt(newVx * newVx + newVy * newVy),
            trail: newTrail
          };
        });

        // Check for violations
        newAnts.forEach(ant => {
          if (ant.speed > 3) {
            onViolation(`Ant #${ant.id} exceeding speed limit!`);
          }
          
          // Check for collisions
          newAnts.forEach(otherAnt => {
            if (ant.id !== otherAnt.id) {
              const distance = Math.sqrt(
                Math.pow(ant.x - otherAnt.x, 2) + Math.pow(ant.y - otherAnt.y, 2)
              );
              if (distance < 20) {
                onViolation(`Traffic collision between Ant #${ant.id} and Ant #${otherAnt.id}!`);
              }
            }
          });

          // Random violations
          if (Math.random() < 0.005) {
            const violations = [
              `Ant #${ant.id} is walking suspiciously`,
              `Ant #${ant.id} ignored stop sign!`,
              `Ant #${ant.id} failed to signal before turning`,
              `Ant #${ant.id} jaywalking detected`
            ];
            onViolation(violations[Math.floor(Math.random() * violations.length)]);
          }
        });

        onAntUpdate(newAnts);
        return newAnts;
      });
    }, 50);

    return () => clearInterval(interval);
  }, [onAntUpdate, onViolation, dimensions]);

  return (
    <Card className="relative overflow-hidden bg-gradient-to-br from-muted/50 to-muted border-primary/20 shadow-control">
      <div className="p-4">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-3 h-3 bg-traffic-red rounded-full animate-pulse"></div>
          <span className="text-sm font-mono text-muted-foreground">LIVE FEED - SECTOR 7G</span>
        </div>
        
        <div 
          className="relative bg-background/10 border border-primary/30 rounded"
          style={{ width: dimensions.width, height: dimensions.height }}
        >
          {/* Grid lines for that technical look */}
          <svg className="absolute inset-0 w-full h-full opacity-20">
            <defs>
              <pattern id="grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" strokeWidth="0.5"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>

          {/* Ant trails */}
          {ants.map(ant => (
            <svg key={`trail-${ant.id}`} className="absolute inset-0 w-full h-full">
              <path
                d={`M ${ant.trail.map(point => `${point.x},${point.y}`).join(' L ')}`}
                stroke="hsl(var(--primary))"
                strokeWidth="1"
                fill="none"
                opacity="0.3"
              />
            </svg>
          ))}

          {/* Ants */}
          {ants.map(ant => (
            <div
              key={ant.id}
              className="absolute w-3 h-3 bg-traffic-green rounded-full shadow-glow animate-pulse-glow"
              style={{
                left: ant.x - 6,
                top: ant.y - 6,
                transform: 'translate(0, 0)',
                transition: 'all 0.05s linear'
              }}
            >
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-mono text-primary whitespace-nowrap">
                #{ant.id}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-3 text-xs font-mono text-muted-foreground">
          RESOLUTION: 480x320 | FPS: 20 | TRACKED: {ants.length} SUBJECTS
        </div>
      </div>
    </Card>
  );
};