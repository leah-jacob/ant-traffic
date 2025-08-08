import { useState, useEffect } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { X, Volume2, VolumeX } from 'lucide-react';

interface Notification {
  id: string;
  message: string;
  timestamp: Date;
  type: 'violation' | 'warning' | 'info';
}

interface NotificationPanelProps {
  newViolation?: string;
}

export const NotificationPanel = ({ newViolation }: NotificationPanelProps) => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [voiceEnabled, setVoiceEnabled] = useState(true);

  // Add new violation to notifications
  useEffect(() => {
    if (newViolation) {
      const notification: Notification = {
        id: Date.now().toString(),
        message: newViolation,
        timestamp: new Date(),
        type: 'violation'
      };
      
      setNotifications(prev => [notification, ...prev.slice(0, 9)]);

      // Voice alert
      if (voiceEnabled && 'speechSynthesis' in window) {
        const utterance = new SpeechSynthesisUtterance(newViolation);
        utterance.rate = 0.8;
        utterance.pitch = 1.2;
        speechSynthesis.speak(utterance);
      }
    }
  }, [newViolation, voiceEnabled]);

  // Add random notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.2) {
        const randomNotifications = [
          'Congestion detected at breadcrumb junction',
          'Ant #5 making unauthorized U-turn',
          'Weather conditions optimal for ant traffic',
          'Lane discipline reminder issued',
          'Traffic optimization algorithm updated',
          'Ant behavior pattern analysis complete',
          'New speed limit posted in sector 3',
          'Morning rush hour commencing',
          'Ant #2 showing exemplary traffic behavior'
        ];

        const notification: Notification = {
          id: Date.now().toString(),
          message: randomNotifications[Math.floor(Math.random() * randomNotifications.length)],
          timestamp: new Date(),
          type: Math.random() < 0.7 ? 'info' : 'warning'
        };

        setNotifications(prev => [notification, ...prev.slice(0, 9)]);
      }
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const removeNotification = (id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  };

  const getNotificationColor = (type: string) => {
    switch (type) {
      case 'violation':
        return 'border-l-traffic-red bg-traffic-red/10';
      case 'warning':
        return 'border-l-traffic-yellow bg-traffic-yellow/10';
      default:
        return 'border-l-primary bg-primary/10';
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { 
      hour12: false,
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
  };

  return (
    <Card className="bg-gradient-to-br from-card to-card/80 border-primary/20 shadow-control h-full">
      <div className="p-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-traffic-yellow rounded-full animate-alert-blink"></div>
            <span className="text-sm font-mono text-muted-foreground">ALERT SYSTEM</span>
          </div>
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setVoiceEnabled(!voiceEnabled)}
            className="h-8 w-8 p-0"
          >
            {voiceEnabled ? 
              <Volume2 className="w-4 h-4 text-primary" /> : 
              <VolumeX className="w-4 h-4 text-muted-foreground" />
            }
          </Button>
        </div>

        <div className="space-y-2 max-h-80 overflow-y-auto">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-muted-foreground font-mono text-sm">
              NO ACTIVE ALERTS
            </div>
          ) : (
            notifications.map(notification => (
              <div
                key={notification.id}
                className={`relative p-3 border-l-4 rounded-r ${getNotificationColor(notification.type)} animate-in slide-in-from-right-2`}
              >
                <button
                  onClick={() => removeNotification(notification.id)}
                  className="absolute top-1 right-1 text-muted-foreground hover:text-foreground"
                >
                  <X className="w-3 h-3" />
                </button>
                
                <div className="text-sm font-mono pr-4">
                  {notification.message}
                </div>
                
                <div className="text-xs font-mono text-muted-foreground mt-1">
                  {formatTime(notification.timestamp)}
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 pt-4 border-t border-primary/20">
          <div className="text-xs font-mono text-muted-foreground">
            TOTAL ALERTS: {notifications.length}/10
          </div>
        </div>
      </div>
    </Card>
  );
};