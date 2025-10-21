import React from 'react';
import { Badge } from './ui/badge';

interface AvailabilityBadgeProps {
  available: boolean;
  time?: string;
  className?: string;
}

export function AvailabilityBadge({ available, time, className = '' }: AvailabilityBadgeProps) {
  return (
    <Badge
      variant={available ? 'default' : 'secondary'}
      className={`${
        available 
          ? 'bg-green-500 hover:bg-green-600 text-white' 
          : 'bg-gray-400 hover:bg-gray-500 text-white'
      } transition-default ${className}`}
    >
      {available ? (time ? `Free At ${time}` : 'Available') : 'Busy'}
    </Badge>
  );
}
