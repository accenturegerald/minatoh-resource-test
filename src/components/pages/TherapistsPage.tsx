import React, { useState } from 'react';
import { VariantSwitcher, Variant } from '../VariantSwitcher';
import { GlassCard, GlassGrid } from '../GlassCard';
import { AvailabilityBadge } from '../AvailabilityBadge';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Label } from '../ui/label';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '../ui/dialog';
import { Textarea } from '../ui/textarea';
import { Star, Calendar, Award, TrendingUp, Search, MapPin, Edit, X, Plus } from 'lucide-react';
import { Progress } from '../ui/progress';
import { toast } from 'sonner@2.0.3';

interface Therapist {
  id: number;
  name: string;
  specialty: string;
  rating: number;
  reviews: number;
  experience: string;
  available: boolean;
  nextAvailable: string;
  bookingsToday: number;
  revenue: number;
  image: string;
  skills: string[];
  languages: string[];
  certifications: string[];
}

const initialTherapists: Therapist[] = [
  {
    id: 1,
    name: 'Maya Kusuma',
    specialty: 'Swedish Massage',
    rating: 4.9,
    reviews: 142,
    experience: '8 years',
    available: true,
    nextAvailable: '10:00',
    bookingsToday: 6,
    revenue: 2100000,
    image: '👩‍⚕️',
    skills: ['Swedish', 'Deep Tissue', 'Aromatherapy'],
    languages: ['Indonesian', 'English'],
    certifications: ['Certified Massage Therapist', 'Aromatherapy Specialist']
  },
  {
    id: 2,
    name: 'Lisa Rahayu',
    specialty: 'Hot Stone Therapy',
    rating: 4.8,
    reviews: 128,
    experience: '6 years',
    available: false,
    nextAvailable: '14:00',
    bookingsToday: 5,
    revenue: 2250000,
    image: '👩‍⚕️',
    skills: ['Hot Stone', 'Swedish', 'Reflexology'],
    languages: ['Indonesian', 'English', 'Mandarin'],
    certifications: ['Hot Stone Specialist', 'Sports Massage']
  },
  {
    id: 3,
    name: 'Nina Sari',
    specialty: 'Aromatherapy',
    rating: 4.9,
    reviews: 156,
    experience: '10 years',
    available: true,
    nextAvailable: '11:30',
    bookingsToday: 7,
    revenue: 2450000,
    image: '👩‍⚕️',
    skills: ['Aromatherapy', 'Swedish', 'Prenatal'],
    languages: ['Indonesian', 'English'],
    certifications: ['Aromatherapy Expert', 'Prenatal Massage', 'Advanced Techniques']
  },
  {
    id: 4,
    name: 'Alex Putra',
    specialty: 'Deep Tissue',
    rating: 4.7,
    reviews: 98,
    experience: '5 years',
    available: true,
    nextAvailable: '13:00',
    bookingsToday: 5,
    revenue: 2000000,
    image: '👨‍⚕️',
    skills: ['Deep Tissue', 'Sports Massage', 'Thai Massage'],
    languages: ['Indonesian', 'English'],
    certifications: ['Sports Massage', 'Deep Tissue Specialist']
  },
  {
    id: 5,
    name: 'Siti Nurhaliza',
    specialty: 'Reflexology',
    rating: 4.8,
    reviews: 134,
    experience: '7 years',
    available: true,
    nextAvailable: '09:30',
    bookingsToday: 6,
    revenue: 1950000,
    image: '👩‍⚕️',
    skills: ['Reflexology', 'Foot Massage', 'Acupressure'],
    languages: ['Indonesian'],
    certifications: ['Reflexology Master', 'Acupressure']
  },
  {
    id: 6,
    name: 'Budi Santoso',
    specialty: 'Thai Massage',
    rating: 4.6,
    reviews: 87,
    experience: '4 years',
    available: false,
    nextAvailable: '15:30',
    bookingsToday: 4,
    revenue: 1600000,
    image: '👨‍⚕️',
    skills: ['Thai Massage', 'Stretching', 'Swedish'],
    languages: ['Indonesian', 'Thai'],
    certifications: ['Thai Massage Certified']
  },
];

export function TherapistsPage() {
  const [variant, setVariant] = useState<Variant>('variant1');
  const [searchQuery, setSearchQuery] = useState('');
  const [therapists, setTherapists] = useState<Therapist[]>(initialTherapists);
  const [editingTherapist, setEditingTherapist] = useState<Therapist | null>(null);
  const [editForm, setEditForm] = useState<Therapist | null>(null);
  const [newSkill, setNewSkill] = useState('');
  const [newLanguage, setNewLanguage] = useState('');
  const [newCertification, setNewCertification] = useState('');

  const filteredTherapists = therapists.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.specialty.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleEditTherapist = (therapist: Therapist) => {
    setEditingTherapist(therapist);
    setEditForm({ ...therapist });
  };

  const handleSaveTherapist = () => {
    if (!editForm) return;

    setTherapists(prev => prev.map(t => 
      t.id === editForm.id ? editForm : t
    ));

    toast.success(`Updated ${editForm.name}'s profile`);
    setEditingTherapist(null);
    setEditForm(null);
  };

  const handleAddSkill = () => {
    if (!editForm || !newSkill.trim()) return;
    setEditForm({
      ...editForm,
      skills: [...editForm.skills, newSkill.trim()]
    });
    setNewSkill('');
  };

  const handleRemoveSkill = (skill: string) => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      skills: editForm.skills.filter(s => s !== skill)
    });
  };

  const handleAddLanguage = () => {
    if (!editForm || !newLanguage.trim()) return;
    setEditForm({
      ...editForm,
      languages: [...editForm.languages, newLanguage.trim()]
    });
    setNewLanguage('');
  };

  const handleRemoveLanguage = (language: string) => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      languages: editForm.languages.filter(l => l !== language)
    });
  };

  const handleAddCertification = () => {
    if (!editForm || !newCertification.trim()) return;
    setEditForm({
      ...editForm,
      certifications: [...editForm.certifications, newCertification.trim()]
    });
    setNewCertification('');
  };

  const handleRemoveCertification = (cert: string) => {
    if (!editForm) return;
    setEditForm({
      ...editForm,
      certifications: editForm.certifications.filter(c => c !== cert)
    });
  };

  const renderVariant1 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Our Therapists</h1>
          <p className="text-muted-foreground">Expert professionals dedicated to your wellness.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Grid View"
          variant2Label="List View"
          variant3Label="Detailed Cards"
        />
      </div>

      <GlassCard hover={false}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 glass transition-default"
          />
        </div>
      </GlassCard>

      <GlassGrid>
        {filteredTherapists.map((therapist, index) => (
          <GlassCard 
            key={therapist.id} 
            className={`stagger-item`}
            style={{ animationDelay: `${index * 60}ms` }}
          >
            <div className="text-center mb-4">
              <div className="text-5xl mb-2">{therapist.image}</div>
              <h3>{therapist.name}</h3>
              <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span>{therapist.rating}</span>
                <span className="text-sm text-muted-foreground">({therapist.reviews} reviews)</span>
              </div>

              <div className="flex items-center justify-center gap-2">
                <Award className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground">{therapist.experience} experience</span>
              </div>

              <div className="flex justify-center">
                <AvailabilityBadge available={therapist.available} time={therapist.nextAvailable} />
              </div>

              <div className="pt-3 border-t border-border">
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-muted-foreground">Today's revenue</span>
                  <span className="text-primary">IDR {(therapist.revenue / 1000)}K</span>
                </div>
                <Progress value={(therapist.bookingsToday / 8) * 100} className="h-1" />
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  className="flex-1 transition-default"
                  onClick={() => handleEditTherapist(therapist)}
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90 transition-default">
                  View Profile
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
      </GlassGrid>
    </div>
  );

  const renderVariant2 = () => (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1>Therapists - List View</h1>
          <p className="text-muted-foreground">Comprehensive staff directory.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Grid View"
          variant2Label="List View"
          variant3Label="Detailed Cards"
        />
      </div>

      <GlassCard hover={false}>
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 glass transition-default"
          />
        </div>

        <div className="space-y-2">
          <div className="grid grid-cols-8 gap-4 pb-2 border-b border-border text-sm text-muted-foreground">
            <div>Therapist</div>
            <div>Specialty</div>
            <div>Rating</div>
            <div>Experience</div>
            <div>Status</div>
            <div>Bookings</div>
            <div className="text-right">Revenue</div>
            <div className="text-right">Actions</div>
          </div>
          {filteredTherapists.map((therapist, index) => (
            <div 
              key={therapist.id} 
              className={`stagger-item grid grid-cols-8 gap-4 p-3 rounded-lg hover:bg-muted/50 transition-default border border-border`}
              style={{ animationDelay: `${index * 60}ms` }}
            >
              <div className="flex items-center gap-2">
                <span className="text-2xl">{therapist.image}</span>
                <span>{therapist.name}</span>
              </div>
              <div className="text-muted-foreground flex items-center">{therapist.specialty}</div>
              <div className="flex items-center gap-1">
                <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                <span>{therapist.rating}</span>
              </div>
              <div className="text-muted-foreground flex items-center">{therapist.experience}</div>
              <div className="flex items-center">
                <AvailabilityBadge available={therapist.available} time={therapist.nextAvailable} />
              </div>
              <div className="text-muted-foreground flex items-center">{therapist.bookingsToday} today</div>
              <div className="text-right text-primary flex items-center justify-end">
                IDR {(therapist.revenue / 1000)}K
              </div>
              <div className="flex items-center justify-end">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => handleEditTherapist(therapist)}
                  className="transition-default"
                >
                  <Edit className="w-4 h-4" />
                </Button>
              </div>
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
          <h1>Therapists - Detailed View</h1>
          <p className="text-muted-foreground">Complete therapist profiles and credentials.</p>
        </div>
        <VariantSwitcher 
          currentVariant={variant}
          onVariantChange={setVariant}
          variant1Label="Grid View"
          variant2Label="List View"
          variant3Label="Detailed Cards"
        />
      </div>

      <GlassCard hover={false}>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Search by name or specialty..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 glass transition-default"
          />
        </div>
      </GlassCard>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {filteredTherapists.map((therapist, index) => (
          <GlassCard 
            key={therapist.id} 
            className={`stagger-item`}
            style={{ animationDelay: `${index * 60}ms` }}
            hover={false}
          >
            <div className="flex gap-4 mb-4">
              <div className="text-5xl">{therapist.image}</div>
              <div className="flex-1">
                <h3>{therapist.name}</h3>
                <p className="text-sm text-muted-foreground">{therapist.specialty}</p>
                <div className="flex items-center gap-2 mt-2">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                    <span className="text-sm">{therapist.rating}</span>
                  </div>
                  <span className="text-sm text-muted-foreground">•</span>
                  <span className="text-sm text-muted-foreground">{therapist.reviews} reviews</span>
                  <span className="text-sm text-muted-foreground">•</span>
                  <span className="text-sm text-muted-foreground">{therapist.experience}</span>
                </div>
              </div>
              <AvailabilityBadge available={therapist.available} time={therapist.nextAvailable} />
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">Skills & Specialties</p>
                <div className="flex flex-wrap gap-2">
                  {therapist.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="transition-default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Certifications</p>
                <div className="flex flex-wrap gap-2">
                  {therapist.certifications.map((cert) => (
                    <Badge key={cert} className="bg-primary/10 text-primary hover:bg-primary/20 transition-default">
                      <Award className="w-3 h-3 mr-1" />
                      {cert}
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-2">Languages</p>
                <p className="text-sm">{therapist.languages.join(', ')}</p>
              </div>

              <div className="pt-3 border-t border-border">
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <div>
                    <div className="flex items-center gap-1 text-muted-foreground mb-1">
                      <Calendar className="w-4 h-4" />
                      <span>Today's Bookings</span>
                    </div>
                    <p>{therapist.bookingsToday} sessions</p>
                  </div>
                  <div>
                    <div className="flex items-center gap-1 text-muted-foreground mb-1">
                      <TrendingUp className="w-4 h-4" />
                      <span>Today's Revenue</span>
                    </div>
                    <p className="text-primary">IDR {therapist.revenue.toLocaleString()}</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <Button 
                  variant="outline" 
                  onClick={() => handleEditTherapist(therapist)}
                  className="transition-default"
                >
                  <Edit className="w-4 h-4 mr-1" />
                  Edit
                </Button>
                <Button variant="outline" className="flex-1 transition-default">
                  Schedule
                </Button>
                <Button className="flex-1 bg-primary hover:bg-primary/90 transition-default">
                  View Full Profile
                </Button>
              </div>
            </div>
          </GlassCard>
        ))}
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
          <li><strong>Grid View:</strong> Visual-first presentation highlighting key metrics. Perfect for browsing and quick availability checks.</li>
          <li><strong>List View:</strong> Dense data table optimized for comparison. Ideal for administrative tasks and staff management.</li>
          <li><strong>Detailed Cards:</strong> Comprehensive profiles with credentials and performance data. Best for informed therapist selection and HR review.</li>
        </ul>
      </GlassCard>

      {/* Edit Therapist Dialog */}
      <Dialog open={editingTherapist !== null} onOpenChange={(open) => !open && setEditingTherapist(null)}>
        <DialogContent className="glass max-w-3xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Edit Therapist Profile</DialogTitle>
            <DialogDescription>
              Update therapist information, skills, certifications, and languages
            </DialogDescription>
          </DialogHeader>
          {editForm && (
            <div className="space-y-6">
              {/* Basic Information */}
              <div className="space-y-4">
                <h4>Basic Information</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      value={editForm.name}
                      onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                      className="glass transition-default"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="specialty">Specialty</Label>
                    <Input
                      id="specialty"
                      value={editForm.specialty}
                      onChange={(e) => setEditForm({ ...editForm, specialty: e.target.value })}
                      className="glass transition-default"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="experience">Experience</Label>
                    <Input
                      id="experience"
                      value={editForm.experience}
                      onChange={(e) => setEditForm({ ...editForm, experience: e.target.value })}
                      placeholder="e.g., 5 years"
                      className="glass transition-default"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="image">Emoji/Image</Label>
                    <Input
                      id="image"
                      value={editForm.image}
                      onChange={(e) => setEditForm({ ...editForm, image: e.target.value })}
                      className="glass transition-default"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="rating">Rating (0-5)</Label>
                    <Input
                      id="rating"
                      type="number"
                      step="0.1"
                      min="0"
                      max="5"
                      value={editForm.rating}
                      onChange={(e) => setEditForm({ ...editForm, rating: parseFloat(e.target.value) || 0 })}
                      className="glass transition-default"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="reviews">Number of Reviews</Label>
                    <Input
                      id="reviews"
                      type="number"
                      value={editForm.reviews}
                      onChange={(e) => setEditForm({ ...editForm, reviews: parseInt(e.target.value) || 0 })}
                      className="glass transition-default"
                    />
                  </div>
                </div>
              </div>

              {/* Skills */}
              <div className="space-y-3">
                <h4>Skills & Specialties</h4>
                <div className="flex flex-wrap gap-2">
                  {editForm.skills.map((skill) => (
                    <Badge key={skill} variant="secondary" className="transition-default">
                      {skill}
                      <button
                        onClick={() => handleRemoveSkill(skill)}
                        className="ml-2 hover:text-red-500 transition-default"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newSkill}
                    onChange={(e) => setNewSkill(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                    placeholder="Add new skill..."
                    className="glass transition-default"
                  />
                  <Button onClick={handleAddSkill} variant="outline" className="transition-default">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Languages */}
              <div className="space-y-3">
                <h4>Languages</h4>
                <div className="flex flex-wrap gap-2">
                  {editForm.languages.map((language) => (
                    <Badge key={language} variant="secondary" className="transition-default">
                      {language}
                      <button
                        onClick={() => handleRemoveLanguage(language)}
                        className="ml-2 hover:text-red-500 transition-default"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newLanguage}
                    onChange={(e) => setNewLanguage(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddLanguage()}
                    placeholder="Add new language..."
                    className="glass transition-default"
                  />
                  <Button onClick={handleAddLanguage} variant="outline" className="transition-default">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-3">
                <h4>Certifications</h4>
                <div className="flex flex-wrap gap-2">
                  {editForm.certifications.map((cert) => (
                    <Badge key={cert} className="bg-primary/10 text-primary hover:bg-primary/20 transition-default">
                      <Award className="w-3 h-3 mr-1" />
                      {cert}
                      <button
                        onClick={() => handleRemoveCertification(cert)}
                        className="ml-2 hover:text-red-500 transition-default"
                      >
                        <X className="w-3 h-3" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="flex gap-2">
                  <Input
                    value={newCertification}
                    onChange={(e) => setNewCertification(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddCertification()}
                    placeholder="Add new certification..."
                    className="glass transition-default"
                  />
                  <Button onClick={handleAddCertification} variant="outline" className="transition-default">
                    <Plus className="w-4 h-4" />
                  </Button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-2 justify-end pt-4 border-t border-border">
                <Button 
                  variant="outline" 
                  onClick={() => setEditingTherapist(null)} 
                  className="transition-default"
                >
                  Cancel
                </Button>
                <Button 
                  onClick={handleSaveTherapist} 
                  className="bg-primary hover:bg-primary/90 transition-default"
                >
                  Save Changes
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </>
  );
}
