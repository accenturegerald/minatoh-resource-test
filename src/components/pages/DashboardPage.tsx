import React, { useState } from 'react';
import { VariantSwitcher, Variant } from '../VariantSwitcher';
import { GlassCard, GlassGrid } from '../GlassCard';
import { AvailabilityBadge } from '../AvailabilityBadge';
import { Calendar, TrendingUp, Users, DollarSign, Clock, Activity } from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';

const stats = [
  { id: 1, label: 'Today\'s Bookings', value: '24', change: '+12%', icon: Calendar, color: 'text-primary' },
  { id: 2, label: 'Revenue (IDR)', value: '4,250,000', change: '+8%', icon: DollarSign, color: 'text-secondary' },
  { id: 3, label: 'Active Therapists', value: '12', change: '100%', icon: Users, color: 'text-accent' },
  { id: 4, label: 'Avg. Wait Time', value: '15 min', change: '-5%', icon: Clock, color: 'text-green-500' },
];

const recentBookings = [
  { id: 1, client: 'Sarah Johnson', service: 'Swedish Massage', time: '10:00 AM', therapist: 'Maya K.', status: 'In Progress', amount: 350000 },
  { id: 2, client: 'Michael Chen', service: 'Hot Stone Therapy', time: '11:30 AM', therapist: 'Lisa R.', status: 'Confirmed', amount: 450000 },
  { id: 3, client: 'Emma Davis', service: 'Aromatherapy', time: '2:00 PM', therapist: 'Nina S.', status: 'Pending', amount: 300000 },
  { id: 4, client: 'James Wilson', service: 'Deep Tissue', time: '3:30 PM', therapist: 'Alex P.', status: 'Confirmed', amount: 400000 },
];

const therapists = [
  { id: 1, name: 'Maya Kusuma', specialty: 'Swedish Massage', available: true, time: '10:00', rating: 4.9, bookings: 142 },
  { id: 2, name: 'Lisa Rahayu', specialty: 'Hot Stone', available: false, rating: 4.8, bookings: 128 },
  { id: 3, name: 'Nina Sari', specialty: 'Aromatherapy', available: true, time: '11:30', rating: 4.9, bookings: 156 },
  { id: 4, name: 'Alex Putra', specialty: 'Deep Tissue', available: true, time: '13:00', rating: 4.7, bookings: 98 },
];

export function DashboardPage() {
  const [variant, setVariant] = useState<Variant>('variant1');

  const renderVariant1 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Dashboard Overview</h1>
          <p className="text-muted-foreground">Welcome back! Here's what's happening today.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Grid View"
          variant2Label="List View"
          variant3Label="Compact"
        />
      </div>

      <GlassGrid>
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.id} className={`stagger-item`} style={{ animationDelay: `${index * 60}ms` }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <h2 className="mt-2">{stat.value}</h2>
                  <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-500' : 'text-red-500'}`}>
                    {stat.change} from last week
                  </p>
                </div>
                <Icon className={`w-8 h-8 ${stat.color}`} />
              </div>
            </GlassCard>
          );
        })}
      </GlassGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <h3 className="mb-4">Recent Bookings</h3>
          <div className="space-y-3">
            {recentBookings.map((booking) => (
              <div key={booking.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-default">
                <div className="flex-1">
                  <p>{booking.client}</p>
                  <p className="text-sm text-muted-foreground">{booking.service} • {booking.time}</p>
                </div>
                <div className="text-right">
                  <p className="text-primary">IDR {booking.amount.toLocaleString()}</p>
                  <p className="text-xs text-muted-foreground">{booking.therapist}</p>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className="mb-4">Therapist Availability</h3>
          <div className="space-y-3">
            {therapists.map((therapist) => (
              <div key={therapist.id} className="flex items-center justify-between p-3 rounded-lg hover:bg-muted/50 transition-default">
                <div className="flex-1">
                  <p>{therapist.name}</p>
                  <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
                </div>
                <AvailabilityBadge available={therapist.available} time={therapist.time} />
              </div>
            ))}
          </div>
        </GlassCard>
      </div>
    </div>
  );

  const renderVariant2 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Dashboard - List View</h1>
          <p className="text-muted-foreground">Streamlined view for quick scanning.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Grid View"
          variant2Label="List View"
          variant3Label="Compact"
        />
      </div>

      <GlassCard hover={false}>
        <div className="flex items-center justify-around divide-x divide-border">
          {stats.map((stat) => {
            const Icon = stat.icon;
            return (
              <div key={stat.id} className="flex-1 px-6 py-4 text-center">
                <Icon className={`w-6 h-6 ${stat.color} mx-auto mb-2`} />
                <h3>{stat.value}</h3>
                <p className="text-sm text-muted-foreground">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </GlassCard>

      <GlassCard hover={false}>
        <h3 className="mb-4">All Activities</h3>
        <div className="space-y-2">
          <div className="grid grid-cols-5 gap-4 pb-2 border-b border-border text-sm text-muted-foreground">
            <div>Client</div>
            <div>Service</div>
            <div>Therapist</div>
            <div>Time</div>
            <div className="text-right">Amount (IDR)</div>
          </div>
          {recentBookings.map((booking) => (
            <div key={booking.id} className="grid grid-cols-5 gap-4 p-3 rounded-lg hover:bg-muted/50 transition-default">
              <div>{booking.client}</div>
              <div className="text-muted-foreground">{booking.service}</div>
              <div className="text-muted-foreground">{booking.therapist}</div>
              <div className="text-muted-foreground">{booking.time}</div>
              <div className="text-right text-primary">{booking.amount.toLocaleString()}</div>
            </div>
          ))}
        </div>
      </GlassCard>
    </div>
  );

  const renderVariant3 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Dashboard - Compact</h1>
          <p className="text-muted-foreground">Maximum information density.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Grid View"
          variant2Label="List View"
          variant3Label="Compact"
        />
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.id} className={`stagger-item p-4`} style={{ animationDelay: `${index * 60}ms` }}>
              <Icon className={`w-5 h-5 ${stat.color} mb-2`} />
              <div className="text-2xl">{stat.value}</div>
              <div className="text-xs text-muted-foreground">{stat.label}</div>
            </GlassCard>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <GlassCard hover={false} className="p-4">
          <h4 className="mb-3 text-sm">Quick Stats</h4>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-muted-foreground">Completion Rate</span>
              <span>94%</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Avg Session</span>
              <span>65 min</span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Peak Hour</span>
              <span>2-4 PM</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard hover={false} className="p-4 lg:col-span-2">
          <h4 className="mb-3 text-sm">Recent Activity</h4>
          <div className="space-y-2">
            {recentBookings.slice(0, 3).map((booking) => (
              <div key={booking.id} className="flex items-center justify-between text-sm p-2 rounded hover:bg-muted/50 transition-default">
                <div className="flex items-center gap-2">
                  <Activity className="w-4 h-4 text-primary" />
                  <span>{booking.client}</span>
                  <span className="text-muted-foreground">•</span>
                  <span className="text-muted-foreground">{booking.service}</span>
                </div>
                <span className="text-muted-foreground">{booking.time}</span>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <Alert className="glass border-primary/20">
        <TrendingUp className="h-4 w-4 text-primary" />
        <AlertDescription>
          <strong>Performance Tip:</strong> Your busiest day is Saturday. Consider adding 2 more therapists for optimal coverage.
        </AlertDescription>
      </Alert>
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
          <li><strong>Grid View:</strong> Best for visual scanning and quick overview. Cards provide clear separation and emphasis on key metrics.</li>
          <li><strong>List View:</strong> Optimized for detailed analysis. Tabular format allows easy comparison across all data points.</li>
          <li><strong>Compact View:</strong> Maximum information density for power users. Efficient use of space with quick-glance insights.</li>
        </ul>
      </GlassCard>
    </>
  );
}
