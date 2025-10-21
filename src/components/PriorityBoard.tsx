import React from 'react';
import { GlassCard } from './GlassCard';
import { Badge } from './ui/badge';
import { Clock, User } from 'lucide-react';

interface PriorityItem {
  id: string;
  clientName: string;
  service: string;
  priority: 'high' | 'medium' | 'low';
  bid: number;
  time: string;
  therapist?: string;
}

interface PriorityBoardProps {
  items: PriorityItem[];
  onItemClick?: (item: PriorityItem) => void;
}

export function PriorityBoard({ items, onItemClick }: PriorityBoardProps) {
  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-500 text-white';
      case 'medium': return 'bg-yellow-500 text-white';
      case 'low': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  const sortedItems = [...items].sort((a, b) => b.bid - a.bid);

  return (
    <div className="space-y-3">
      {sortedItems.map((item, index) => (
        <GlassCard
          key={item.id}
          className={`stagger-item cursor-pointer`}
          onClick={() => onItemClick?.(item)}
          style={{ animationDelay: `${index * 60}ms` }}
        >
          <div className="flex items-center justify-between gap-4">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-2">
                <h4>{item.clientName}</h4>
                <Badge className={`${getPriorityColor(item.priority)} transition-default`}>
                  {item.priority.toUpperCase()}
                </Badge>
              </div>
              <p className="text-muted-foreground">{item.service}</p>
              <div className="flex items-center gap-4 mt-2 text-sm text-muted-foreground">
                <div className="flex items-center gap-1">
                  <Clock className="w-4 h-4" />
                  {item.time}
                </div>
                {item.therapist && (
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" />
                    {item.therapist}
                  </div>
                )}
              </div>
            </div>
            <div className="text-right">
              <div className="text-primary">IDR {item.bid.toLocaleString()}</div>
              <div className="text-xs text-muted-foreground">Bid Amount</div>
            </div>
          </div>
        </GlassCard>
      ))}
    </div>
  );
}
