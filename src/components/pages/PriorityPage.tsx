import React, { useState } from 'react';
import { VariantSwitcher, Variant } from '../VariantSwitcher';
import { GlassCard, GlassGrid } from '../GlassCard';
import { PriorityBoard } from '../PriorityBoard';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { TrendingUp, AlertCircle, CheckCircle, Clock, DollarSign } from 'lucide-react';
import { Progress } from '../ui/progress';

const priorityItems = [
  { id: '1', clientName: 'Sarah Johnson', service: 'Premium Swedish', priority: 'high' as const, bid: 500000, time: '10:00 AM', therapist: 'Maya K.' },
  { id: '2', clientName: 'Michael Chen', service: 'Hot Stone VIP', priority: 'high' as const, bid: 650000, time: '11:30 AM', therapist: 'Lisa R.' },
  { id: '3', clientName: 'Emma Davis', service: 'Aromatherapy', priority: 'medium' as const, bid: 350000, time: '2:00 PM' },
  { id: '4', clientName: 'James Wilson', service: 'Deep Tissue', priority: 'medium' as const, bid: 400000, time: '3:30 PM' },
  { id: '5', clientName: 'Lisa Anderson', service: 'Express Massage', priority: 'low' as const, bid: 250000, time: '4:00 PM' },
  { id: '6', clientName: 'David Kim', service: 'Couples Therapy', priority: 'high' as const, bid: 900000, time: '5:00 PM' },
];

export function PriorityPage() {
  const [variant, setVariant] = useState<Variant>('variant1');

  const highPriority = priorityItems.filter(item => item.priority === 'high');
  const mediumPriority = priorityItems.filter(item => item.priority === 'medium');
  const lowPriority = priorityItems.filter(item => item.priority === 'low');

  const renderVariant1 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Priority Queue</h1>
          <p className="text-muted-foreground">Bid-based booking prioritization system.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Board View"
          variant2Label="Table View"
          variant3Label="Card View"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard hover={false} className="stagger-item">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">High Priority</p>
              <h2 className="mt-1">{highPriority.length}</h2>
            </div>
            <AlertCircle className="w-8 h-8 text-red-500" />
          </div>
        </GlassCard>
        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '60ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Medium Priority</p>
              <h2 className="mt-1">{mediumPriority.length}</h2>
            </div>
            <Clock className="w-8 h-8 text-yellow-500" />
          </div>
        </GlassCard>
        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '120ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Low Priority</p>
              <h2 className="mt-1">{lowPriority.length}</h2>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-red-500">High Priority</h3>
            <Badge className="bg-red-500 text-white">{highPriority.length}</Badge>
          </div>
          <PriorityBoard items={highPriority} />
        </GlassCard>

        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-yellow-500">Medium Priority</h3>
            <Badge className="bg-yellow-500 text-white">{mediumPriority.length}</Badge>
          </div>
          <PriorityBoard items={mediumPriority} />
        </GlassCard>

        <GlassCard hover={false}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-green-500">Low Priority</h3>
            <Badge className="bg-green-500 text-white">{lowPriority.length}</Badge>
          </div>
          <PriorityBoard items={lowPriority} />
        </GlassCard>
      </div>
    </div>
  );

  const renderVariant2 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Priority Table</h1>
          <p className="text-muted-foreground">Comprehensive view of all priority bookings.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Board View"
          variant2Label="Table View"
          variant3Label="Card View"
        />
      </div>

      <GlassCard hover={false}>
        <div className="flex items-center justify-between mb-4">
          <h3>All Bookings</h3>
          <div className="flex gap-2">
            <Button size="sm" variant="outline">Filter</Button>
            <Button size="sm" variant="outline">Sort by Bid</Button>
          </div>
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-6 gap-4 pb-2 border-b border-border text-sm text-muted-foreground">
            <div>Client</div>
            <div>Service</div>
            <div>Priority</div>
            <div>Time</div>
            <div>Therapist</div>
            <div className="text-right">Bid Amount</div>
          </div>
          {priorityItems.map((item, index) => (
            <div 
              key={item.id} 
              className={`stagger-item grid grid-cols-6 gap-4 p-3 rounded-lg hover:bg-muted/50 transition-default border border-border`}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div>{item.clientName}</div>
              <div className="text-muted-foreground">{item.service}</div>
              <div>
                <Badge className={
                  item.priority === 'high' ? 'bg-red-500 text-white' :
                  item.priority === 'medium' ? 'bg-yellow-500 text-white' :
                  'bg-green-500 text-white'
                }>
                  {item.priority.toUpperCase()}
                </Badge>
              </div>
              <div className="text-muted-foreground">{item.time}</div>
              <div className="text-muted-foreground">{item.therapist || 'Unassigned'}</div>
              <div className="text-right text-primary">IDR {item.bid.toLocaleString()}</div>
            </div>
          ))}
        </div>

        <div className="mt-4 pt-4 border-t border-border">
          <div className="flex justify-between items-center text-sm">
            <span className="text-muted-foreground">Total Bid Value:</span>
            <span className="text-primary">
              IDR {priorityItems.reduce((sum, item) => sum + item.bid, 0).toLocaleString()}
            </span>
          </div>
        </div>
      </GlassCard>
    </div>
  );

  const renderVariant3 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Priority Cards</h1>
          <p className="text-muted-foreground">Detailed card view with priority metrics.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Board View"
          variant2Label="Table View"
          variant3Label="Card View"
        />
      </div>

      <GlassCard hover={false}>
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3>Priority Distribution</h3>
            <p className="text-sm text-muted-foreground">Bid amounts by priority level</p>
          </div>
          <TrendingUp className="w-6 h-6 text-primary" />
        </div>
        <div className="space-y-3">
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>High Priority</span>
              <span className="text-primary">IDR 2,050,000</span>
            </div>
            <Progress value={75} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Medium Priority</span>
              <span className="text-primary">IDR 750,000</span>
            </div>
            <Progress value={50} className="h-2" />
          </div>
          <div>
            <div className="flex justify-between text-sm mb-1">
              <span>Low Priority</span>
              <span className="text-primary">IDR 250,000</span>
            </div>
            <Progress value={25} className="h-2" />
          </div>
        </div>
      </GlassCard>

      <GlassGrid>
        {priorityItems.map((item, index) => (
          <GlassCard 
            key={item.id} 
            className={`stagger-item`}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1">
                <h4>{item.clientName}</h4>
                <p className="text-sm text-muted-foreground">{item.service}</p>
              </div>
              <Badge className={
                item.priority === 'high' ? 'bg-red-500 text-white' :
                item.priority === 'medium' ? 'bg-yellow-500 text-white' :
                'bg-green-500 text-white'
              }>
                {item.priority.toUpperCase()}
              </Badge>
            </div>

            <div className="space-y-2 text-sm">
              <div className="flex items-center justify-between">
                <span className="text-muted-foreground">Time</span>
                <span>{item.time}</span>
              </div>
              {item.therapist && (
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Therapist</span>
                  <span>{item.therapist}</span>
                </div>
              )}
              <div className="flex items-center justify-between pt-2 border-t border-border">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <DollarSign className="w-4 h-4" />
                  <span>Bid Amount</span>
                </div>
                <span className="text-primary">IDR {item.bid.toLocaleString()}</span>
              </div>
            </div>

            <div className="mt-4 flex gap-2">
              <Button size="sm" variant="outline" className="flex-1 transition-default">
                View Details
              </Button>
              <Button size="sm" className="flex-1 bg-primary hover:bg-primary/90 transition-default">
                Assign
              </Button>
            </div>
          </GlassCard>
        ))}
      </GlassGrid>
    </div>
  );

  return (
    <>
      {variant === 'variant1' && renderVariant1()}
      {variant === 'variant2' && renderVariant2()}
      {variant === 'variant3' && renderVariant3()}

      <GlassCard hover={false} className="mt-6 bg-muted/30">
        <h4 className="mb-2">Layout Rationale:</h4>
        <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
          <li><strong>Board View:</strong> Kanban-style organization by priority level. Excellent for managing workflow and quickly identifying bottlenecks.</li>
          <li><strong>Table View:</strong> Comprehensive data table with sortable columns. Best for analytical tasks and bulk operations.</li>
          <li><strong>Card View:</strong> Rich detail cards with visual hierarchy. Ideal for review and decision-making with full context per booking.</li>
        </ul>
      </GlassCard>
    </>
  );
}
