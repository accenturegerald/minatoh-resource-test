import React from 'react';
import { Home, Calendar, ListOrdered, Users, Settings, Moon, Sun, UserPlus } from 'lucide-react';
import { Button } from './ui/button';
import { useTheme } from './ThemeProvider';
import { Badge } from './ui/badge';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const navItems = [
  { id: 'walkin', label: 'Walk-In', icon: UserPlus, highlight: true },
  { id: 'dashboard', label: 'Dashboard', icon: Home },
  { id: 'booking', label: 'Booking', icon: Calendar },
  { id: 'priority', label: 'Priority', icon: ListOrdered },
  { id: 'therapists', label: 'Therapists', icon: Users },
  { id: 'admin', label: 'Admin', icon: Settings },
];

export function Navigation({ currentPage, onNavigate }: NavigationProps) {
  const { theme, toggleTheme } = useTheme();

  return (
    <nav className="glass-strong rounded-2xl p-2 mb-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="px-4 py-2">
            <h2 className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Minatoh
            </h2>
          </div>
          <div className="flex gap-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              return (
                <Button
                  key={item.id}
                  variant={isActive ? 'default' : 'ghost'}
                  onClick={() => onNavigate(item.id)}
                  className={`transition-default relative ${
                    isActive 
                      ? item.highlight
                        ? 'bg-gradient-to-r from-primary to-accent text-white hover:opacity-90'
                        : 'bg-primary text-primary-foreground hover:bg-primary/90'
                      : item.highlight
                        ? 'hover:bg-primary/10 border border-primary/20'
                        : 'hover:bg-muted'
                  }`}
                >
                  <Icon className="w-4 h-4 mr-2" />
                  {item.label}
                  {item.highlight && !isActive && (
                    <Badge className="ml-2 bg-accent text-white text-xs px-1.5 py-0">LIVE</Badge>
                  )}
                </Button>
              );
            })}
          </div>
        </div>
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="transition-default"
          aria-label="Toggle theme"
        >
          {theme === 'light' ? (
            <Moon className="w-5 h-5" />
          ) : (
            <Sun className="w-5 h-5" />
          )}
        </Button>
      </div>
    </nav>
  );
}
