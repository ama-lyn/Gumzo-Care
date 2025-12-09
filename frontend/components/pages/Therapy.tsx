"use client";
import { useState } from 'react';
import { therapists } from '@/data/mockData';
import { TherapistCard } from '@/components/therapy/TherapistCard';
import { SelfCareTools } from '@/components/therapy/SelfCareTools';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Search, UserCircle, Heart } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { SOSButton } from '@/components/home/SOSButton';

export default function Therapy() {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTherapists = therapists.filter(t =>
    t.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.specialty.toLowerCase().includes(searchQuery.toLowerCase()) ||
    t.languages.some(l => l.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <section className="animate-slide-up">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Mental Health Care
        </h1>
        <p className="text-muted-foreground mt-1">
          Connect with therapists or explore self-care tools
        </p>
      </section>

      {/* Tabs */}
      <Tabs defaultValue="therapists" className="animate-slide-up stagger-1">
        <TabsList className="w-full grid grid-cols-2 h-12 p-1 bg-muted rounded-xl">
          <TabsTrigger 
            value="therapists"
            className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-soft"
          >
            <UserCircle className="w-4 h-4 mr-2" />
            Find a Therapist
          </TabsTrigger>
          <TabsTrigger 
            value="self-care"
            className="rounded-lg data-[state=active]:bg-card data-[state=active]:shadow-soft"
          >
            <Heart className="w-4 h-4 mr-2" />
            Self-Care Tools
          </TabsTrigger>
        </TabsList>

        <TabsContent value="therapists" className="mt-6 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              placeholder="Search by name, specialty, or language..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 rounded-xl bg-muted border-0"
            />
          </div>

          {/* Results Count */}
          <p className="text-sm text-muted-foreground">
            {filteredTherapists.length} therapist{filteredTherapists.length !== 1 ? 's' : ''} available
          </p>

          {/* Therapist List */}
          <div className="space-y-4">
            {filteredTherapists.map((therapist, index) => (
              <div 
                key={therapist.id}
                className="animate-slide-up opacity-0"
                style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
              >
                <TherapistCard therapist={therapist} />
              </div>
            ))}
          </div>

          {filteredTherapists.length === 0 && (
            <div className="text-center py-12">
              <p className="text-muted-foreground">
                No therapists found matching your search.
              </p>
            </div>
          )}
        </TabsContent>

        <TabsContent value="self-care" className="mt-6">
          <SelfCareTools />
        </TabsContent>
      </Tabs>

      <SOSButton />
    </div>
  );
}
