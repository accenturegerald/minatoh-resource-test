import React, { useState } from 'react';
import { VariantSwitcher, Variant } from '../VariantSwitcher';
import { GlassCard, GlassGrid } from '../GlassCard';
import { ServiceGenderPicker } from '../ServiceGenderPicker';
import { AvailabilityBadge } from '../AvailabilityBadge';
import { Button } from '../ui/button';
import { Calendar as CalendarIcon, Clock, MapPin, CalendarDays, List, Zap } from 'lucide-react';
import { Input } from '../ui/input';
import { Label } from '../ui/label';

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', '15:00', '16:00', '17:00', '18:00'
];

const therapists = [
  { id: 1, name: 'Maya Kusuma', specialty: 'Swedish Massage', price: 350000, available: true },
  { id: 2, name: 'Lisa Rahayu', specialty: 'Hot Stone', price: 450000, available: true },
  { id: 3, name: 'Nina Sari', specialty: 'Aromatherapy', price: 300000, available: false },
  { id: 4, name: 'Alex Putra', specialty: 'Deep Tissue', price: 400000, available: true },
];

const quickBookOptions = [
  { id: 1, title: 'Express Massage', duration: '30 min', price: 200000, nextAvailable: '10:30 AM' },
  { id: 2, title: 'Standard Session', duration: '60 min', price: 350000, nextAvailable: '11:00 AM' },
  { id: 3, title: 'Premium Package', duration: '90 min', price: 500000, nextAvailable: '2:00 PM' },
  { id: 4, title: 'Couples Therapy', duration: '120 min', price: 900000, nextAvailable: '3:30 PM' },
];

export function BookingPage() {
  const [variant, setVariant] = useState<Variant>('variant1');
  const [selectedDate, setSelectedDate] = useState('2025-10-22');
  const [selectedTime, setSelectedTime] = useState('');

  const renderVariant1 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>New Booking</h1>
          <p className="text-muted-foreground">Schedule a therapy session with our expert therapists.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Calendar"
          variant2Label="Timeline"
          variant3Label="Quick Book"
          variant1Icon={<CalendarDays className="w-4 h-4" />}
          variant2Icon={<List className="w-4 h-4" />}
          variant3Icon={<Zap className="w-4 h-4" />}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <GlassCard hover={false}>
            <h3 className="mb-4">Select Service & Preferences</h3>
            <ServiceGenderPicker />
          </GlassCard>

          <GlassCard hover={false}>
            <h3 className="mb-4">Choose Date & Time</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
              <div className="space-y-2">
                <Label htmlFor="date">Date</Label>
                <Input
                  id="date"
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="glass transition-default"
                />
              </div>
              <div className="space-y-2">
                <Label>Available Time Slots</Label>
                <div className="grid grid-cols-5 gap-2">
                  {timeSlots.slice(0, 5).map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? 'default' : 'outline'}
                      size="sm"
                      onClick={() => setSelectedTime(time)}
                      className="transition-default"
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {timeSlots.slice(5).map((time) => (
                <Button
                  key={time}
                  variant={selectedTime === time ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setSelectedTime(time)}
                  className="transition-default"
                >
                  {time}
                </Button>
              ))}
            </div>
          </GlassCard>

          <GlassCard hover={false}>
            <h3 className="mb-4">Available Therapists</h3>
            <div className="space-y-3">
              {therapists.map((therapist) => (
                <div
                  key={therapist.id}
                  className="flex items-center justify-between p-4 rounded-xl hover:bg-muted/50 transition-default border border-border"
                >
                  <div className="flex-1">
                    <p>{therapist.name}</p>
                    <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-primary">IDR {therapist.price.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">per session</p>
                    </div>
                    <AvailabilityBadge available={therapist.available} />
                    <Button size="sm" disabled={!therapist.available} className="transition-default">
                      Select
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>

        <div className="space-y-6">
          <GlassCard hover={false}>
            <h3 className="mb-4">Booking Summary</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start gap-2">
                <CalendarIcon className="w-4 h-4 mt-1 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Date</p>
                  <p>{selectedDate || 'Not selected'}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Clock className="w-4 h-4 mt-1 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Time</p>
                  <p>{selectedTime || 'Not selected'}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-1 text-muted-foreground" />
                <div>
                  <p className="text-muted-foreground">Location</p>
                  <p>Minatoh Spa, Jakarta</p>
                </div>
              </div>
              <div className="pt-3 border-t border-border">
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Service</span>
                  <span>IDR 350,000</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-muted-foreground">Tax (10%)</span>
                  <span>IDR 35,000</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-border">
                  <span>Total</span>
                  <span className="text-primary">IDR 385,000</span>
                </div>
              </div>
            </div>
            <Button className="w-full mt-4 bg-primary hover:bg-primary/90 transition-default">
              Confirm Booking
            </Button>
          </GlassCard>
        </div>
      </div>
    </div>
  );

  const renderVariant2 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Booking Timeline</h1>
          <p className="text-muted-foreground">View all available slots in a timeline format.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Calendar"
          variant2Label="Timeline"
          variant3Label="Quick Book"
          variant1Icon={<CalendarDays className="w-4 h-4" />}
          variant2Icon={<List className="w-4 h-4" />}
          variant3Icon={<Zap className="w-4 h-4" />}
        />
      </div>

      <GlassCard hover={false}>
        <ServiceGenderPicker className="mb-6" />
        
        <h3 className="mb-4">Today's Availability Timeline</h3>
        <div className="space-y-4">
          {therapists.map((therapist, index) => (
            <div key={therapist.id} className={`stagger-item`} style={{ animationDelay: `${index * 60}ms` }}>
              <div className="flex items-center gap-4 mb-2">
                <div className="w-32">
                  <p>{therapist.name}</p>
                  <p className="text-xs text-muted-foreground">{therapist.specialty}</p>
                </div>
                <div className="flex-1 grid grid-cols-10 gap-2">
                  {timeSlots.map((time, idx) => {
                    const isAvailable = Math.random() > 0.3;
                    return (
                      <button
                        key={time}
                        className={`h-10 rounded-lg transition-default text-xs ${
                          isAvailable
                            ? 'bg-green-500/20 hover:bg-green-500/30 border border-green-500/40'
                            : 'bg-gray-500/10 border border-gray-500/20 cursor-not-allowed'
                        }`}
                        disabled={!isAvailable}
                      >
                        {time}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="flex gap-4 mt-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-green-500/20 border border-green-500/40"></div>
            <span className="text-muted-foreground">Available</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 rounded bg-gray-500/10 border border-gray-500/20"></div>
            <span className="text-muted-foreground">Booked</span>
          </div>
        </div>
      </GlassCard>
    </div>
  );

  const renderVariant3 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Quick Booking</h1>
          <p className="text-muted-foreground">Choose a pre-configured package and book instantly.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Calendar"
          variant2Label="Timeline"
          variant3Label="Quick Book"
          variant1Icon={<CalendarDays className="w-4 h-4" />}
          variant2Icon={<List className="w-4 h-4" />}
          variant3Icon={<Zap className="w-4 h-4" />}
        />
      </div>

      <GlassGrid>
        {quickBookOptions.map((option, index) => (
          <GlassCard 
            key={option.id} 
            className={`stagger-item`}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="flex items-start justify-between mb-3">
              <div>
                <h3>{option.title}</h3>
                <p className="text-sm text-muted-foreground">{option.duration}</p>
              </div>
              <Zap className="w-5 h-5 text-accent" />
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm">
                <Clock className="w-4 h-4 text-muted-foreground" />
                <span className="text-muted-foreground">Next available:</span>
                <span className="text-green-500">{option.nextAvailable}</span>
              </div>
              <div className="pt-3 border-t border-border">
                <div className="flex justify-between items-center">
                  <span className="text-2xl text-primary">IDR {option.price.toLocaleString()}</span>
                  <Button className="bg-primary hover:bg-primary/90 transition-default">
                    Book Now
                  </Button>
                </div>
              </div>
            </div>
          </GlassCard>
        ))}
      </GlassGrid>

      <GlassCard hover={false}>
        <h3 className="mb-4">Popular Add-ons</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { name: 'Aromatherapy', price: 50000 },
            { name: 'Hot Towel Treatment', price: 30000 },
            { name: 'Scalp Massage', price: 40000 },
          ].map((addon) => (
            <div
              key={addon.name}
              className="flex items-center justify-between p-3 rounded-lg border border-border hover:bg-muted/50 transition-default"
            >
              <span className="text-sm">{addon.name}</span>
              <div className="flex items-center gap-2">
                <span className="text-sm text-primary">+IDR {addon.price.toLocaleString()}</span>
                <Button size="sm" variant="outline" className="transition-default">Add</Button>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>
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
          <li><strong>Calendar View:</strong> Traditional booking flow with detailed customization. Best for users who want full control over their appointment.</li>
          <li><strong>Timeline View:</strong> Visual representation of availability across all therapists. Ideal for finding the perfect time slot at a glance.</li>
          <li><strong>Quick Book:</strong> Streamlined experience for returning customers. Pre-configured packages reduce decision fatigue and booking time.</li>
        </ul>
      </GlassCard>
    </>
  );
}
