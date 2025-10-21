import React, { useState } from 'react';
import { GlassCard } from './GlassCard';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  DollarSign, 
  TrendingDown, 
  TrendingUp, 
  Save, 
  RotateCcw,
  Calendar,
  History,
  AlertCircle
} from 'lucide-react';
import { toast } from 'sonner@2.0.3';
import { Alert, AlertDescription } from './ui/alert';

interface TherapistCommission {
  id: number;
  name: string;
  specialty: string;
  currentRate: number;
  defaultRate: number;
  previousRate: number;
  todayRevenue: number;
  estimatedCommission: number;
  image: string;
}

const mockTherapists: TherapistCommission[] = [
  {
    id: 1,
    name: 'Maya Kusuma',
    specialty: 'Swedish Massage',
    currentRate: 15,
    defaultRate: 20,
    previousRate: 20,
    todayRevenue: 1050000,
    estimatedCommission: 157500,
    image: '👩‍⚕️'
  },
  {
    id: 2,
    name: 'Lisa Rahayu',
    specialty: 'Hot Stone Therapy',
    currentRate: 25,
    defaultRate: 25,
    previousRate: 25,
    todayRevenue: 1800000,
    estimatedCommission: 450000,
    image: '👩‍⚕️'
  },
  {
    id: 3,
    name: 'Nina Sari',
    specialty: 'Aromatherapy',
    currentRate: 18,
    defaultRate: 22,
    previousRate: 22,
    todayRevenue: 1500000,
    estimatedCommission: 270000,
    image: '👩‍⚕️'
  },
  {
    id: 4,
    name: 'Alex Putra',
    specialty: 'Deep Tissue',
    currentRate: 12,
    defaultRate: 20,
    previousRate: 20,
    todayRevenue: 800000,
    estimatedCommission: 96000,
    image: '👨‍⚕️'
  },
  {
    id: 5,
    name: 'Siti Nurhaliza',
    specialty: 'Reflexology',
    currentRate: 20,
    defaultRate: 20,
    previousRate: 18,
    todayRevenue: 1200000,
    estimatedCommission: 240000,
    image: '👩‍⚕️'
  },
  {
    id: 6,
    name: 'Budi Santoso',
    specialty: 'Thai Massage',
    currentRate: 10,
    defaultRate: 18,
    previousRate: 18,
    todayRevenue: 400000,
    estimatedCommission: 40000,
    image: '👨‍⚕️'
  },
];

export function CommissionManager() {
  const [therapists, setTherapists] = useState<TherapistCommission[]>(mockTherapists);
  const [editingRates, setEditingRates] = useState<{ [key: number]: string }>({});

  const handleRateChange = (therapistId: number, value: string) => {
    setEditingRates(prev => ({
      ...prev,
      [therapistId]: value
    }));
  };

  const handleSaveRate = (therapist: TherapistCommission) => {
    const newRate = parseFloat(editingRates[therapist.id] || therapist.currentRate.toString());
    
    if (newRate < 0 || newRate > 100) {
      toast.error('Commission rate must be between 0-100%');
      return;
    }

    setTherapists(prev => prev.map(t =>
      t.id === therapist.id
        ? {
            ...t,
            currentRate: newRate,
            estimatedCommission: (t.todayRevenue * newRate) / 100
          }
        : t
    ));

    setEditingRates(prev => {
      const updated = { ...prev };
      delete updated[therapist.id];
      return updated;
    });

    toast.success(`Updated ${therapist.name}'s commission to ${newRate}%`);
  };

  const handleResetToDefault = (therapist: TherapistCommission) => {
    setTherapists(prev => prev.map(t =>
      t.id === therapist.id
        ? {
            ...t,
            currentRate: t.defaultRate,
            estimatedCommission: (t.todayRevenue * t.defaultRate) / 100
          }
        : t
    ));

    toast.success(`Reset ${therapist.name}'s commission to default (${therapist.defaultRate}%)`);
  };

  const handleBulkUpdate = (rate: number) => {
    setTherapists(prev => prev.map(t => ({
      ...t,
      currentRate: rate,
      estimatedCommission: (t.todayRevenue * rate) / 100
    })));

    toast.success(`Updated all therapists to ${rate}% commission`);
  };

  const totalRevenue = therapists.reduce((sum, t) => sum + t.todayRevenue, 0);
  const totalCommission = therapists.reduce((sum, t) => sum + t.estimatedCommission, 0);
  const avgRate = therapists.reduce((sum, t) => sum + t.currentRate, 0) / therapists.length;

  return (
    <div className="space-y-6">
      <div>
        <h2>Commission Management</h2>
        <p className="text-muted-foreground">Manage daily commission rates and view earnings breakdown</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard hover={false} className="stagger-item">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Revenue</p>
              <h3 className="mt-1 text-primary">IDR {(totalRevenue / 1000)}K</h3>
            </div>
            <DollarSign className="w-8 h-8 text-primary" />
          </div>
        </GlassCard>

        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '60ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Commission</p>
              <h3 className="mt-1 text-secondary">IDR {(totalCommission / 1000)}K</h3>
            </div>
            <TrendingUp className="w-8 h-8 text-secondary" />
          </div>
        </GlassCard>

        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '120ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Average Rate</p>
              <h3 className="mt-1">{avgRate.toFixed(1)}%</h3>
            </div>
            <TrendingDown className="w-8 h-8 text-accent" />
          </div>
        </GlassCard>

        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '180ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Net Revenue</p>
              <h3 className="mt-1 text-green-500">IDR {((totalRevenue - totalCommission) / 1000)}K</h3>
            </div>
            <Calendar className="w-8 h-8 text-green-500" />
          </div>
        </GlassCard>
      </div>

      {/* Quick Actions */}
      <GlassCard hover={false}>
        <h3 className="mb-4">Quick Actions</h3>
        <div className="flex flex-wrap gap-2">
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleBulkUpdate(15)}
            className="transition-default"
          >
            Set All to 15%
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleBulkUpdate(18)}
            className="transition-default"
          >
            Set All to 18%
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => handleBulkUpdate(20)}
            className="transition-default"
          >
            Set All to 20%
          </Button>
          <Button
            size="sm"
            variant="outline"
            onClick={() => {
              setTherapists(prev => prev.map(t => ({
                ...t,
                currentRate: t.defaultRate,
                estimatedCommission: (t.todayRevenue * t.defaultRate) / 100
              })));
              toast.success('Reset all therapists to their default rates');
            }}
            className="transition-default"
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset All to Defaults
          </Button>
        </div>
      </GlassCard>

      {/* Therapist Commission Table */}
      <GlassCard hover={false}>
        <Tabs defaultValue="active" className="w-full">
          <TabsList className="glass">
            <TabsTrigger value="active">Active Rates</TabsTrigger>
            <TabsTrigger value="history">Rate History</TabsTrigger>
          </TabsList>

          <TabsContent value="active" className="space-y-3 mt-6">
            <Alert className="glass border-primary/20">
              <AlertCircle className="h-4 w-4 text-primary" />
              <AlertDescription>
                Commission rates updated here apply immediately to the walk-in booking system. 
                Lower rates appear first in the priority queue.
              </AlertDescription>
            </Alert>

            <div className="space-y-2">
              <div className="grid grid-cols-8 gap-4 pb-2 border-b border-border text-sm text-muted-foreground">
                <div className="col-span-2">Therapist</div>
                <div>Current Rate</div>
                <div>Default Rate</div>
                <div>Today Revenue</div>
                <div>Commission</div>
                <div>Net to Spa</div>
                <div>Actions</div>
              </div>

              {therapists.map((therapist, index) => {
                const isEditing = editingRates[therapist.id] !== undefined;
                const currentValue = isEditing ? editingRates[therapist.id] : therapist.currentRate.toString();
                
                return (
                  <div
                    key={therapist.id}
                    className={`stagger-item grid grid-cols-8 gap-4 p-3 rounded-lg hover:bg-muted/50 transition-default border border-border`}
                    style={{ animationDelay: `${index * 60}ms` }}
                  >
                    <div className="col-span-2 flex items-center gap-3">
                      <span className="text-2xl">{therapist.image}</span>
                      <div>
                        <p>{therapist.name}</p>
                        <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <div className="flex items-center gap-2">
                        <Input
                          type="number"
                          min="0"
                          max="100"
                          step="0.5"
                          value={currentValue}
                          onChange={(e) => handleRateChange(therapist.id, e.target.value)}
                          className="w-20 glass transition-default text-center"
                        />
                        <span>%</span>
                      </div>
                    </div>

                    <div className="flex items-center">
                      <Badge variant="secondary" className="transition-default">
                        {therapist.defaultRate}%
                      </Badge>
                    </div>

                    <div className="flex items-center text-primary">
                      IDR {(therapist.todayRevenue / 1000).toFixed(0)}K
                    </div>

                    <div className="flex items-center text-secondary">
                      IDR {(therapist.estimatedCommission / 1000).toFixed(0)}K
                    </div>

                    <div className="flex items-center text-green-500">
                      IDR {((therapist.todayRevenue - therapist.estimatedCommission) / 1000).toFixed(0)}K
                    </div>

                    <div className="flex items-center gap-2">
                      {isEditing && (
                        <Button
                          size="sm"
                          onClick={() => handleSaveRate(therapist)}
                          className="bg-primary hover:bg-primary/90 transition-default"
                        >
                          <Save className="w-4 h-4" />
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleResetToDefault(therapist)}
                        className="transition-default"
                        title="Reset to default"
                      >
                        <RotateCcw className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="pt-4 border-t border-border">
              <div className="grid grid-cols-8 gap-4 text-sm">
                <div className="col-span-2"></div>
                <div></div>
                <div></div>
                <div className="text-primary">
                  <strong>IDR {(totalRevenue / 1000).toFixed(0)}K</strong>
                </div>
                <div className="text-secondary">
                  <strong>IDR {(totalCommission / 1000).toFixed(0)}K</strong>
                </div>
                <div className="text-green-500">
                  <strong>IDR {((totalRevenue - totalCommission) / 1000).toFixed(0)}K</strong>
                </div>
                <div></div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="history" className="space-y-3 mt-6">
            <div className="space-y-3">
              {therapists
                .filter(t => t.currentRate !== t.previousRate)
                .map((therapist) => (
                  <div
                    key={therapist.id}
                    className="flex items-center justify-between p-4 rounded-lg border border-border"
                  >
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{therapist.image}</span>
                      <div>
                        <p>{therapist.name}</p>
                        <p className="text-sm text-muted-foreground">Commission rate changed</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Previous</p>
                        <p className="text-red-500">{therapist.previousRate}%</p>
                      </div>
                      <div className="text-muted-foreground">→</div>
                      <div className="text-right">
                        <p className="text-sm text-muted-foreground">Current</p>
                        <p className="text-green-500">{therapist.currentRate}%</p>
                      </div>
                      <Badge variant="secondary">Today</Badge>
                    </div>
                  </div>
                ))}
              
              {therapists.filter(t => t.currentRate !== t.previousRate).length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  <History className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>No rate changes today</p>
                </div>
              )}
            </div>
          </TabsContent>
        </Tabs>
      </GlassCard>
    </div>
  );
}
