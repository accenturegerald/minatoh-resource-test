import React, { useState } from 'react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Label } from './ui/label';

interface ServiceGenderPickerProps {
  onServiceChange?: (service: string) => void;
  onGenderChange?: (gender: string) => void;
  className?: string;
}

const services = [
  'Massage Therapy',
  'Facial Treatment',
  'Body Scrub',
  'Aromatherapy',
  'Hot Stone Massage',
  'Reflexology',
  'Deep Tissue Massage',
  'Swedish Massage'
];

const genderOptions = ['Any', 'Male', 'Female', 'Non-Binary'];

export function ServiceGenderPicker({ 
  onServiceChange, 
  onGenderChange,
  className = ''
}: ServiceGenderPickerProps) {
  const [service, setService] = useState<string>('');
  const [gender, setGender] = useState<string>('');

  const handleServiceChange = (value: string) => {
    setService(value);
    onServiceChange?.(value);
  };

  const handleGenderChange = (value: string) => {
    setGender(value);
    onGenderChange?.(value);
  };

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 gap-4 ${className}`}>
      <div className="space-y-2">
        <Label htmlFor="service">Service Type</Label>
        <Select value={service} onValueChange={handleServiceChange}>
          <SelectTrigger id="service" className="glass transition-default">
            <SelectValue placeholder="Select service" />
          </SelectTrigger>
          <SelectContent>
            {services.map((svc) => (
              <SelectItem key={svc} value={svc}>
                {svc}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label htmlFor="gender">Therapist Gender Preference</Label>
        <Select value={gender} onValueChange={handleGenderChange}>
          <SelectTrigger id="gender" className="glass transition-default">
            <SelectValue placeholder="Select preference" />
          </SelectTrigger>
          <SelectContent>
            {genderOptions.map((opt) => (
              <SelectItem key={opt} value={opt}>
                {opt}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
    </div>
  );
}
