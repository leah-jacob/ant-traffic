import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Power, Wifi, WifiOff, Shield, AlertTriangle } from 'lucide-react';

export const ControlHeader = () => {
  const [isOnline, setIsOnline] = useState(true);
  const [systemStatus, setSystemStatus] = useState<'operational' | 'warning' | 'critical'>('operational');

  useEffect(() => {
    // Simulate occasional connection issues
    const interval = setInterval(() => {
      if (Math.random() < 0.05) {
        setIsOnline(false);
        setTimeout(() => setIsOnline(true), 2000);
      }
    }, 10000);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    // Simulate system status changes
    const interval = setInterval(() => {
      const rand = Math.random();
      if (rand < 0.8) {
        setSystemStatus('operational');
      } else if (rand < 0.95) {
        setSystemStatus('warning');
      } else {
        setSystemStatus('critical');
      }
    }, 15000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = () => {
    switch (systemStatus) {
      case 'operational':
        return 'text-traffic-green';
      case 'warning':
        return 'text-traffic-yellow';
      case 'critical':
        return 'text-traffic-red';
    }
  };

  const getStatusIcon = () => {
    switch (systemStatus) {
      case 'operational':
        return <Shield className="w-4 h-4" />;
      case 'warning':
      case 'critical':
        return <AlertTriangle className="w-4 h-4" />;
    }
  };

  return (
    <Card className="bg-gradient-to-r from-card to-card/80 border-primary/20 shadow-control">
      <div className="p-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-primary rounded-full flex items-center justify-center">
                🐜
              </div>
              <div>
                <h1 className="text-xl font-mono font-bold text-primary">
                  ANT TRAFFIC CONTROL CENTER
                </h1>
                <p className="text-xs font-mono text-muted-foreground">
                  Advanced Arthropod Traffic Management System v2.1
                </p>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* System Status */}
            <div className="flex items-center gap-2">
              <div className={`${getStatusColor()} flex items-center gap-1`}>
                {getStatusIcon()}
                <span className="text-sm font-mono uppercase">
                  {systemStatus}
                </span>
              </div>
            </div>

            {/* Connection Status */}
            <div className="flex items-center gap-2">
              {isOnline ? (
                <Wifi className="w-4 h-4 text-traffic-green" />
              ) : (
                <WifiOff className="w-4 h-4 text-traffic-red animate-pulse" />
              )}
              <span className={`text-sm font-mono ${isOnline ? 'text-traffic-green' : 'text-traffic-red'}`}>
                {isOnline ? 'ONLINE' : 'OFFLINE'}
              </span>
            </div>

            {/* Current Time */}
            <div className="text-sm font-mono text-muted-foreground">
              {new Date().toLocaleTimeString('en-US', { hour12: false })}
            </div>

            {/* Emergency Stop */}
            <Button
              size="sm"
              variant="outline"
              className="border-traffic-red text-traffic-red hover:bg-traffic-red hover:text-white font-mono"
            >
              <Power className="w-4 h-4 mr-2" />
              EMERGENCY STOP
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
};