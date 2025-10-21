import React, { useState } from 'react';
import { VariantSwitcher, Variant } from '../VariantSwitcher';
import { GlassCard, GlassGrid } from '../GlassCard';
import { CommissionManager } from '../CommissionManager';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Switch } from '../ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { 
  Settings, Users, DollarSign, TrendingUp, Bell, Shield, 
  Database, Palette, BarChart3, FileText, Calendar, Clock, Percent
} from 'lucide-react';
import { Alert, AlertDescription } from '../ui/alert';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';

const systemStats = [
  { label: 'Total Users', value: '1,234', change: '+12%', icon: Users },
  { label: 'Monthly Revenue', value: 'IDR 45.2M', change: '+18%', icon: DollarSign },
  { label: 'Active Bookings', value: '89', change: '+5%', icon: Calendar },
  { label: 'System Uptime', value: '99.9%', change: '0%', icon: TrendingUp },
];

const recentActivities = [
  { id: 1, action: 'New therapist added', user: 'Admin', time: '5 min ago', type: 'info' },
  { id: 2, action: 'Payment received', user: 'System', time: '12 min ago', type: 'success' },
  { id: 3, action: 'Booking cancelled', user: 'Sarah Johnson', time: '25 min ago', type: 'warning' },
  { id: 4, action: 'Settings updated', user: 'Admin', time: '1 hour ago', type: 'info' },
  { id: 5, action: 'New review posted', user: 'Michael Chen', time: '2 hours ago', type: 'success' },
];

export function AdminPage() {
  const [variant, setVariant] = useState<Variant>('variant1');
  const [notifications, setNotifications] = useState(true);
  const [autoAssign, setAutoAssign] = useState(false);
  const [maintenanceMode, setMaintenanceMode] = useState(false);

  const renderVariant1 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Admin Dashboard</h1>
          <p className="text-muted-foreground">System overview and management controls.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Dashboard"
          variant2Label="Settings"
          variant3Label="Reports"
          variant1Icon={<BarChart3 className="w-4 h-4" />}
          variant2Icon={<Settings className="w-4 h-4" />}
          variant3Icon={<FileText className="w-4 h-4" />}
        />
      </div>

      <GlassGrid>
        {systemStats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <GlassCard key={stat.label} className={`stagger-item`} style={{ animationDelay: `${index * 60}ms` }}>
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-muted-foreground text-sm">{stat.label}</p>
                  <h2 className="mt-2">{stat.value}</h2>
                  <p className={`text-sm mt-1 ${stat.change.startsWith('+') ? 'text-green-500' : 'text-muted-foreground'}`}>
                    {stat.change} from last month
                  </p>
                </div>
                <Icon className="w-8 h-8 text-primary" />
              </div>
            </GlassCard>
          );
        })}
      </GlassGrid>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <GlassCard hover={false}>
            <h3 className="mb-4">Recent Activity</h3>
            <div className="space-y-3">
              {recentActivities.map((activity, index) => (
                <div 
                  key={activity.id} 
                  className={`stagger-item flex items-center gap-3 p-3 rounded-lg hover:bg-muted/50 transition-default`}
                  style={{ animationDelay: `${index * 60}ms` }}
                >
                  <div className={`w-2 h-2 rounded-full ${
                    activity.type === 'success' ? 'bg-green-500' :
                    activity.type === 'warning' ? 'bg-yellow-500' :
                    'bg-primary'
                  }`} />
                  <div className="flex-1">
                    <p className="text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.user} • {activity.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard hover={false}>
            <h3 className="mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <Button 
                className="w-full justify-start bg-gradient-to-r from-primary to-accent text-white hover:opacity-90 transition-default" 
                size="sm"
                onClick={() => setVariant('variant2')}
              >
                <Percent className="w-4 h-4 mr-2" />
                Manage Commissions
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                <Users className="w-4 h-4 mr-2" />
                Manage Users
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                <Calendar className="w-4 h-4 mr-2" />
                View Bookings
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                <DollarSign className="w-4 h-4 mr-2" />
                Financial Reports
              </Button>
              <Button className="w-full justify-start" variant="outline" size="sm">
                <Settings className="w-4 h-4 mr-2" />
                System Settings
              </Button>
            </div>
          </GlassCard>

          <GlassCard hover={false}>
            <h3 className="mb-4">System Status</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Database</span>
                <span className="text-green-500 flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Healthy
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">API Status</span>
                <span className="text-green-500 flex items-center gap-1">
                  <div className="w-2 h-2 rounded-full bg-green-500" />
                  Online
                </span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Last Backup</span>
                <span>2 hours ago</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-muted-foreground">Storage Used</span>
                <span>34.2 GB / 100 GB</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>

      <Alert className="glass border-primary/20">
        <Shield className="h-4 w-4 text-primary" />
        <AlertDescription>
          <strong>Security Notice:</strong> Regular security audit completed. All systems secure. Next audit scheduled for Nov 1, 2025.
        </AlertDescription>
      </Alert>
    </div>
  );

  const renderVariant2 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Commission Management</h1>
          <p className="text-muted-foreground">Manage therapist commission rates and earnings.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Dashboard"
          variant2Label="Commissions"
          variant3Label="Reports"
          variant1Icon={<BarChart3 className="w-4 h-4" />}
          variant2Icon={<Percent className="w-4 h-4" />}
          variant3Icon={<FileText className="w-4 h-4" />}
        />
      </div>

      <CommissionManager />
    </div>
  );

  const renderVariant3 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Reports & Analytics</h1>
          <p className="text-muted-foreground">Comprehensive business insights and analytics.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Dashboard"
          variant2Label="Commissions"
          variant3Label="Reports"
          variant1Icon={<BarChart3 className="w-4 h-4" />}
          variant2Icon={<Percent className="w-4 h-4" />}
          variant3Icon={<FileText className="w-4 h-4" />}
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <GlassCard hover={false}>
          <Label htmlFor="report-type">Report Type</Label>
          <Select defaultValue="revenue">
            <SelectTrigger id="report-type" className="glass transition-default mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="revenue">Revenue Report</SelectItem>
              <SelectItem value="bookings">Bookings Report</SelectItem>
              <SelectItem value="therapist">Therapist Performance</SelectItem>
              <SelectItem value="customer">Customer Analytics</SelectItem>
            </SelectContent>
          </Select>
        </GlassCard>

        <GlassCard hover={false}>
          <Label htmlFor="date-range">Date Range</Label>
          <Select defaultValue="30">
            <SelectTrigger id="date-range" className="glass transition-default mt-2">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="7">Last 7 days</SelectItem>
              <SelectItem value="30">Last 30 days</SelectItem>
              <SelectItem value="90">Last 90 days</SelectItem>
              <SelectItem value="365">Last year</SelectItem>
            </SelectContent>
          </Select>
        </GlassCard>

        <GlassCard hover={false} className="flex items-end">
          <Button className="w-full bg-primary hover:bg-primary/90 transition-default">
            <FileText className="w-4 h-4 mr-2" />
            Generate Report
          </Button>
        </GlassCard>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <GlassCard hover={false}>
          <h3 className="mb-4">Revenue Analysis</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Total Revenue (Oct)</span>
              <span className="text-primary">IDR 45,200,000</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Average per Session</span>
              <span className="text-primary">IDR 380,000</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Growth Rate</span>
              <span className="text-green-500">+18.4%</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Top Service</span>
              <span>Hot Stone Therapy</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className="mb-4">Booking Statistics</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Total Bookings</span>
              <span className="text-primary">342</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Completion Rate</span>
              <span className="text-green-500">94.2%</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Average Wait Time</span>
              <span>15 minutes</span>
            </div>
            <div className="flex justify-between items-center p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Peak Hours</span>
              <span>2:00 PM - 4:00 PM</span>
            </div>
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className="mb-4">Top Therapists</h3>
          <div className="space-y-3">
            {[
              { name: 'Nina Sari', revenue: 2450000, bookings: 28 },
              { name: 'Lisa Rahayu', revenue: 2250000, bookings: 25 },
              { name: 'Maya Kusuma', revenue: 2100000, bookings: 24 },
            ].map((therapist, index) => (
              <div key={therapist.name} className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
                <div>
                  <p>{index + 1}. {therapist.name}</p>
                  <p className="text-sm text-muted-foreground">{therapist.bookings} bookings</p>
                </div>
                <span className="text-primary">IDR {(therapist.revenue / 1000)}K</span>
              </div>
            ))}
          </div>
        </GlassCard>

        <GlassCard hover={false}>
          <h3 className="mb-4">Customer Insights</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">New Customers</span>
              <span className="text-green-500">+45 this month</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Retention Rate</span>
              <span className="text-primary">78.5%</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Avg. Rating</span>
              <span className="text-yellow-500">4.8 / 5.0</span>
            </div>
            <div className="flex items-center justify-between p-3 rounded-lg bg-muted/30">
              <span className="text-muted-foreground">Referral Rate</span>
              <span>32%</span>
            </div>
          </div>
        </GlassCard>
      </div>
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
          <li><strong>Dashboard:</strong> High-level overview with system status and quick actions. Designed for daily monitoring and rapid response.</li>
          <li><strong>Commissions:</strong> Dedicated commission management interface with bulk operations. Critical for daily rate adjustments and therapist earnings tracking.</li>
          <li><strong>Reports:</strong> Data-focused analytics view with key metrics. Enables data-driven decision making with clear visualizations.</li>
        </ul>
      </GlassCard>
    </>
  );
}
