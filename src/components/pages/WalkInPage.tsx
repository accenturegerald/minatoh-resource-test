import React, { useState } from 'react';
import { GlassCard, GlassGrid } from '../GlassCard';
import { AvailabilityBadge } from '../AvailabilityBadge';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Textarea } from '../ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog';
import { AlertCircle, TrendingDown, Clock, Star, DollarSign, Edit, CheckCircle, Users, User } from 'lucide-react';
import { toast } from 'sonner@2.0.3';

interface Therapist {
  id: number;
  name: string;
  specialty: string;
  available: boolean;
  currentCommissionRate: number; // Percentage
  defaultCommissionRate: number;
  todayBookings: number;
  todayRevenue: number;
  rating: number;
  image: string;
  estimatedFreeAt?: string;
  currentClientEndTime?: string;
}

const initialTherapists: Therapist[] = [
  {
    id: 1,
    name: 'Maya Kusuma',
    specialty: 'Swedish Massage',
    available: true,
    currentCommissionRate: 15,
    defaultCommissionRate: 20,
    todayBookings: 3,
    todayRevenue: 1050000,
    rating: 4.9,
    image: '👩‍⚕️'
  },
  {
    id: 2,
    name: 'Lisa Rahayu',
    specialty: 'Hot Stone Therapy',
    available: false,
    currentCommissionRate: 25,
    defaultCommissionRate: 25,
    todayBookings: 4,
    todayRevenue: 1800000,
    rating: 4.8,
    image: '👩‍⚕️',
    estimatedFreeAt: '14:30',
    currentClientEndTime: '14:30'
  },
  {
    id: 3,
    name: 'Nina Sari',
    specialty: 'Aromatherapy',
    available: true,
    currentCommissionRate: 18,
    defaultCommissionRate: 22,
    todayBookings: 5,
    todayRevenue: 1500000,
    rating: 4.9,
    image: '👩‍⚕️'
  },
  {
    id: 4,
    name: 'Alex Putra',
    specialty: 'Deep Tissue',
    available: true,
    currentCommissionRate: 12,
    defaultCommissionRate: 20,
    todayBookings: 2,
    todayRevenue: 800000,
    rating: 4.7,
    image: '👨‍⚕️'
  },
  {
    id: 5,
    name: 'Siti Nurhaliza',
    specialty: 'Reflexology',
    available: false,
    currentCommissionRate: 20,
    defaultCommissionRate: 20,
    todayBookings: 4,
    todayRevenue: 1200000,
    rating: 4.8,
    image: '👩‍⚕️',
    estimatedFreeAt: '15:00',
    currentClientEndTime: '15:00'
  },
  {
    id: 6,
    name: 'Budi Santoso',
    specialty: 'Thai Massage',
    available: true,
    currentCommissionRate: 10,
    defaultCommissionRate: 18,
    todayBookings: 1,
    todayRevenue: 400000,
    rating: 4.6,
    image: '👨‍⚕️'
  },
];

export function WalkInPage() {
  const [therapists, setTherapists] = useState<Therapist[]>(initialTherapists);
  const [selectedService, setSelectedService] = useState('all');
  const [selectedGender, setSelectedGender] = useState('all');
  const [editingTherapist, setEditingTherapist] = useState<Therapist | null>(null);
  const [newCommissionRate, setNewCommissionRate] = useState('');
  const [bookingTherapist, setBookingTherapist] = useState<Therapist | null>(null);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerNotes, setCustomerNotes] = useState('');
  const [selectedServiceType, setSelectedServiceType] = useState('');

  // Sort therapists by priority: Available first, then by commission rate (lowest first)
  const getSortedTherapists = () => {
    return [...therapists].sort((a, b) => {
      // Available therapists first
      if (a.available && !b.available) return -1;
      if (!a.available && b.available) return 1;
      
      // Then by commission rate (lowest first - better for business)
      return a.currentCommissionRate - b.currentCommissionRate;
    });
  };

  const getFilteredTherapists = () => {
    let filtered = getSortedTherapists();
    
    if (selectedService && selectedService !== 'all') {
      filtered = filtered.filter(t => 
        t.specialty.toLowerCase().includes(selectedService.toLowerCase())
      );
    }
    
    return filtered;
  };

  const handleOpenBooking = (therapist: Therapist) => {
    if (!therapist.available) {
      toast.error(`${therapist.name} is currently busy. Free at ${therapist.estimatedFreeAt}`);
      return;
    }
    
    setBookingTherapist(therapist);
    setSelectedServiceType(therapist.specialty);
  };

  const handleConfirmBooking = () => {
    if (!bookingTherapist || !customerName.trim()) {
      toast.error('Customer name is required');
      return;
    }

    // Update therapist status to busy
    setTherapists(prev => prev.map(t => 
      t.id === bookingTherapist.id 
        ? { 
            ...t, 
            available: false, 
            todayBookings: t.todayBookings + 1,
            estimatedFreeAt: new Date(Date.now() + 90 * 60000).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', hour12: false })
          }
        : t
    ));

    toast.success(`Booking confirmed with ${bookingTherapist.name}`, {
      description: `Customer: ${customerName} • Commission: ${bookingTherapist.currentCommissionRate}%`
    });

    // Reset form
    setBookingTherapist(null);
    setCustomerName('');
    setCustomerPhone('');
    setCustomerNotes('');
    setSelectedServiceType('');
  };

  const handleUpdateCommission = () => {
    if (!editingTherapist || !newCommissionRate) return;
    
    const rate = parseFloat(newCommissionRate);
    if (rate < 0 || rate > 100) {
      toast.error('Commission rate must be between 0-100%');
      return;
    }

    setTherapists(prev => prev.map(t =>
      t.id === editingTherapist.id
        ? { ...t, currentCommissionRate: rate }
        : t
    ));

    toast.success(`Updated ${editingTherapist.name}'s commission to ${rate}%`);
    setEditingTherapist(null);
    setNewCommissionRate('');
  };

  const filteredTherapists = getFilteredTherapists();
  const availableCount = filteredTherapists.filter(t => t.available).length;
  const avgCommission = filteredTherapists.length > 0
    ? (filteredTherapists.reduce((sum, t) => sum + t.currentCommissionRate, 0) / filteredTherapists.length).toFixed(1)
    : 0;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <div className="flex items-center gap-3 mb-2">
            <h1>Walk-In Booking</h1>
            <Badge className="bg-green-500 text-white animate-pulse">
              LIVE
            </Badge>
          </div>
          <p className="text-muted-foreground">Quick booking system for walk-in customers • Real-time commission-based priority</p>
        </div>
        <Dialog>
          <DialogTrigger asChild>
            <Button className="bg-secondary hover:bg-secondary/90 transition-default">
              <Edit className="w-4 h-4 mr-2" />
              Manage Commissions
            </Button>
          </DialogTrigger>
          <DialogContent className="glass max-w-3xl">
            <DialogHeader>
              <DialogTitle>Daily Commission Rates</DialogTitle>
              <DialogDescription>
                Update today's commission rates for each therapist
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto">
              {therapists.map((therapist) => (
                <div key={therapist.id} className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-default">
                  <div className="flex items-center gap-3">
                    <span className="text-2xl">{therapist.image}</span>
                    <div>
                      <p>{therapist.name}</p>
                      <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Current Rate</p>
                      <p className="text-primary">{therapist.currentCommissionRate}%</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">Default</p>
                      <p className="text-muted-foreground">{therapist.defaultCommissionRate}%</p>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setEditingTherapist(therapist);
                        setNewCommissionRate(therapist.currentCommissionRate.toString());
                      }}
                      className="transition-default"
                    >
                      <Edit className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <GlassCard hover={false} className="stagger-item">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Available Now</p>
              <h2 className="mt-1 text-green-500">{availableCount}</h2>
            </div>
            <CheckCircle className="w-8 h-8 text-green-500" />
          </div>
        </GlassCard>

        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '60ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Total Therapists</p>
              <h2 className="mt-1">{therapists.length}</h2>
            </div>
            <Users className="w-8 h-8 text-primary" />
          </div>
        </GlassCard>

        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '120ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Avg Commission</p>
              <h2 className="mt-1">{avgCommission}%</h2>
            </div>
            <TrendingDown className="w-8 h-8 text-accent" />
          </div>
        </GlassCard>

        <GlassCard hover={false} className="stagger-item" style={{ animationDelay: '180ms' }}>
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-muted-foreground">Lowest Rate</p>
              <h2 className="mt-1 text-green-500">
                {Math.min(...therapists.map(t => t.currentCommissionRate))}%
              </h2>
            </div>
            <DollarSign className="w-8 h-8 text-green-500" />
          </div>
        </GlassCard>
      </div>

      {/* Filters */}
      <GlassCard hover={false}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="service-filter">Filter by Service</Label>
            <Select value={selectedService} onValueChange={setSelectedService}>
              <SelectTrigger id="service-filter" className="glass transition-default">
                <SelectValue placeholder="All services" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Services</SelectItem>
                <SelectItem value="swedish">Swedish Massage</SelectItem>
                <SelectItem value="hot stone">Hot Stone Therapy</SelectItem>
                <SelectItem value="aromatherapy">Aromatherapy</SelectItem>
                <SelectItem value="deep tissue">Deep Tissue</SelectItem>
                <SelectItem value="reflexology">Reflexology</SelectItem>
                <SelectItem value="thai">Thai Massage</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="gender-filter">Gender Preference</Label>
            <Select value={selectedGender} onValueChange={setSelectedGender}>
              <SelectTrigger id="gender-filter" className="glass transition-default">
                <SelectValue placeholder="Any gender" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Any Gender</SelectItem>
                <SelectItem value="female">Female</SelectItem>
                <SelectItem value="male">Male</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>
      </GlassCard>

      {/* Priority Notice */}
      <GlassCard hover={false} className="bg-primary/5 border-primary/20">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-primary mt-0.5" />
          <div>
            <h4 className="text-primary">Commission Priority Sorting</h4>
            <p className="text-sm text-muted-foreground mt-1">
              Therapists are sorted by availability first, then by commission rate (lowest first). 
              This ensures cost efficiency while maintaining service quality.
            </p>
          </div>
        </div>
      </GlassCard>

      {/* Therapist List - Priority Order */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h3>Available Therapists ({availableCount} ready now)</h3>
          <Badge variant="secondary" className="transition-default">
            Sorted by Priority
          </Badge>
        </div>

        <div className="space-y-3">
          {filteredTherapists.map((therapist, index) => (
            <GlassCard
              key={therapist.id}
              className={`stagger-item ${therapist.available ? 'border-green-500/20' : 'border-border'}`}
              style={{ animationDelay: `${index * 60}ms` }}
              hover={false}
            >
              <div className="flex items-center gap-4">
                {/* Priority Badge */}
                <div className="flex flex-col items-center gap-1">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                    index === 0 && therapist.available ? 'bg-green-500/20 border-2 border-green-500' :
                    therapist.available ? 'bg-primary/10 border-2 border-primary/30' :
                    'bg-muted border-2 border-border'
                  }`}>
                    <span className="text-xl">#{index + 1}</span>
                  </div>
                  <span className="text-xs text-muted-foreground">Priority</span>
                </div>

                {/* Therapist Info */}
                <div className="flex-1 grid grid-cols-1 md:grid-cols-6 gap-4 items-center">
                  <div className="md:col-span-2">
                    <div className="flex items-center gap-3">
                      <span className="text-3xl">{therapist.image}</span>
                      <div>
                        <div className="flex items-center gap-2">
                          <h4>{therapist.name}</h4>
                          {index === 0 && therapist.available && (
                            <Badge className="bg-green-500 text-white text-xs">BEST RATE</Badge>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
                        <div className="flex items-center gap-1 mt-1">
                          <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                          <span className="text-xs">{therapist.rating}</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className={`inline-flex items-center gap-1 px-3 py-1 rounded-full ${
                      therapist.currentCommissionRate < 15 ? 'bg-green-500/20 text-green-500' :
                      therapist.currentCommissionRate < 20 ? 'bg-yellow-500/20 text-yellow-500' :
                      'bg-red-500/20 text-red-500'
                    }`}>
                      <DollarSign className="w-4 h-4" />
                      <span>{therapist.currentCommissionRate}%</span>
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">Commission</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm">{therapist.todayBookings} bookings</p>
                    <p className="text-xs text-muted-foreground">Today</p>
                  </div>

                  <div className="text-center">
                    <p className="text-sm text-primary">IDR {(therapist.todayRevenue / 1000)}K</p>
                    <p className="text-xs text-muted-foreground">Revenue</p>
                  </div>

                  <div className="flex items-center justify-end gap-2">
                    {therapist.available ? (
                      <AvailabilityBadge available={true} />
                    ) : (
                      <div className="text-right">
                        <AvailabilityBadge available={false} />
                        {therapist.estimatedFreeAt && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground mt-1">
                            <Clock className="w-3 h-3" />
                            Free at {therapist.estimatedFreeAt}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      setEditingTherapist(therapist);
                      setNewCommissionRate(therapist.currentCommissionRate.toString());
                    }}
                    className="transition-default"
                  >
                    <Edit className="w-4 h-4" />
                  </Button>
                  <Button
                    onClick={() => handleOpenBooking(therapist)}
                    disabled={!therapist.available}
                    className={`transition-default ${
                      therapist.available 
                        ? 'bg-primary hover:bg-primary/90' 
                        : 'opacity-50 cursor-not-allowed'
                    }`}
                  >
                    {therapist.available ? 'Book Now' : 'Busy'}
                  </Button>
                </div>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Edit Commission Dialog */}
      <Dialog open={editingTherapist !== null} onOpenChange={(open) => !open && setEditingTherapist(null)}>
        <DialogContent className="glass">
          <DialogHeader>
            <DialogTitle>Update Commission Rate</DialogTitle>
            <DialogDescription>
              {editingTherapist && `Editing ${editingTherapist.name}'s daily commission rate`}
            </DialogDescription>
          </DialogHeader>
          {editingTherapist && (
            <div className="space-y-4">
              <div className="flex items-center gap-3 p-3 rounded-lg bg-muted/30">
                <span className="text-3xl">{editingTherapist.image}</span>
                <div>
                  <p>{editingTherapist.name}</p>
                  <p className="text-sm text-muted-foreground">{editingTherapist.specialty}</p>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="commission-rate">Commission Rate (%)</Label>
                <div className="flex gap-2">
                  <Input
                    id="commission-rate"
                    type="number"
                    min="0"
                    max="100"
                    step="0.5"
                    value={newCommissionRate}
                    onChange={(e) => setNewCommissionRate(e.target.value)}
                    className="glass transition-default"
                    placeholder="Enter rate (0-100)"
                  />
                  <Button
                    variant="outline"
                    onClick={() => setNewCommissionRate(editingTherapist.defaultCommissionRate.toString())}
                    className="transition-default"
                  >
                    Reset to Default ({editingTherapist.defaultCommissionRate}%)
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 p-3 rounded-lg bg-muted/30 text-sm">
                <div>
                  <p className="text-muted-foreground">Current Rate</p>
                  <p className="text-primary">{editingTherapist.currentCommissionRate}%</p>
                </div>
                <div>
                  <p className="text-muted-foreground">Default Rate</p>
                  <p>{editingTherapist.defaultCommissionRate}%</p>
                </div>
              </div>

              <div className="flex gap-2 justify-end pt-4">
                <Button variant="outline" onClick={() => setEditingTherapist(null)} className="transition-default">
                  Cancel
                </Button>
                <Button onClick={handleUpdateCommission} className="bg-primary hover:bg-primary/90 transition-default">
                  Update Rate
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>

      {/* Booking Confirmation Dialog */}
      <Dialog open={bookingTherapist !== null} onOpenChange={(open) => !open && setBookingTherapist(null)}>
        <DialogContent className="glass max-w-2xl">
          <DialogHeader>
            <DialogTitle>Confirm Walk-In Booking</DialogTitle>
            <DialogDescription>
              Enter customer details to complete the booking
            </DialogDescription>
          </DialogHeader>
          {bookingTherapist && (
            <div className="space-y-6">
              {/* Therapist Info Summary */}
              <div className="flex items-center gap-4 p-4 rounded-lg bg-primary/10 border border-primary/20">
                <span className="text-4xl">{bookingTherapist.image}</span>
                <div className="flex-1">
                  <h4>{bookingTherapist.name}</h4>
                  <p className="text-sm text-muted-foreground">{bookingTherapist.specialty}</p>
                  <div className="flex items-center gap-4 mt-2 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" />
                      <span>{bookingTherapist.rating}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <DollarSign className="w-3 h-3 text-primary" />
                      <span className="text-primary">{bookingTherapist.currentCommissionRate}% commission</span>
                    </div>
                  </div>
                </div>
                <Badge className="bg-green-500 text-white">Available Now</Badge>
              </div>

              {/* Customer Details Form */}
              <div className="space-y-4">
                <h4 className="flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Customer Information
                </h4>

                <div className="space-y-2">
                  <Label htmlFor="customer-name">
                    Customer Name <span className="text-red-500">*</span>
                  </Label>
                  <Input
                    id="customer-name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Enter customer name"
                    className="glass transition-default"
                    autoFocus
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customer-phone">Phone Number (Optional)</Label>
                  <Input
                    id="customer-phone"
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="Enter phone number"
                    className="glass transition-default"
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="service-type">Service Type</Label>
                  <Select value={selectedServiceType} onValueChange={setSelectedServiceType}>
                    <SelectTrigger id="service-type" className="glass transition-default">
                      <SelectValue placeholder="Select service" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Swedish Massage">Swedish Massage</SelectItem>
                      <SelectItem value="Hot Stone Therapy">Hot Stone Therapy</SelectItem>
                      <SelectItem value="Aromatherapy">Aromatherapy</SelectItem>
                      <SelectItem value="Deep Tissue">Deep Tissue</SelectItem>
                      <SelectItem value="Reflexology">Reflexology</SelectItem>
                      <SelectItem value="Thai Massage">Thai Massage</SelectItem>
                      <SelectItem value="Sports Massage">Sports Massage</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="customer-notes">Special Notes (Optional)</Label>
                  <Textarea
                    id="customer-notes"
                    value={customerNotes}
                    onChange={(e) => setCustomerNotes(e.target.value)}
                    placeholder="Any special requests or health considerations..."
                    className="glass transition-default min-h-[80px]"
                  />
                </div>
              </div>

              {/* Booking Summary */}
              <div className="p-4 rounded-lg bg-muted/30 space-y-2 text-sm">
                <h4>Booking Summary</h4>
                <div className="space-y-1 text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Therapist:</span>
                    <span>{bookingTherapist.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Service:</span>
                    <span>{selectedServiceType || bookingTherapist.specialty}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Commission Rate:</span>
                    <span className="text-primary">{bookingTherapist.currentCommissionRate}%</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Estimated Duration:</span>
                    <span>90 minutes</span>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 justify-end pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setBookingTherapist(null);
                    setCustomerName('');
                    setCustomerPhone('');
                    setCustomerNotes('');
                    setSelectedServiceType('');
                  }} 
                  className="transition-default"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleConfirmBooking} 
                  disabled={!customerName.trim()}
                  className="bg-primary hover:bg-primary/90 transition-default"
                >
                  Confirm Booking
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
