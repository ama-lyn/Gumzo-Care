import { Star, MapPin, Languages, Truck } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Therapist } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

interface TherapistCardProps {
  therapist: Therapist;
}

export function TherapistCard({ therapist }: TherapistCardProps) {
  const handleBook = () => {
    toast.success("Booking initiated", {
      description: `We'll connect you with ${therapist.name} shortly.`,
    });
  };

  return (
    <div className="bg-card rounded-2xl p-4 shadow-card hover:shadow-elevated transition-shadow">
      <div className="flex gap-4">
        {/* Avatar */}
        <div className="relative">
          <img
            src={therapist.imageUrl}
            alt={therapist.name}
            className="w-16 h-16 rounded-xl object-cover"
          />
          {therapist.isMobileUnit && (
            <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-gumzo-orange flex items-center justify-center">
              <Truck className="w-3 h-3 text-accent-foreground" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h4 className="font-semibold text-foreground truncate">
                {therapist.name}
              </h4>
              <p className="text-sm text-primary font-medium">
                {therapist.specialty}
              </p>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              <Star className="w-4 h-4 text-gumzo-mustard fill-gumzo-mustard" />
              <span className="text-sm font-medium">{therapist.rating}</span>
            </div>
          </div>

          <div className="flex items-center gap-2 mt-2 text-xs text-muted-foreground">
            <MapPin className="w-3 h-3" />
            <span>{therapist.location}</span>
          </div>

          <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
            <Languages className="w-3 h-3" />
            <span>{therapist.languages.join(', ')}</span>
          </div>
        </div>
      </div>

      {/* Mobile Unit Badge */}
      {therapist.isMobileUnit && (
        <div className="mt-3 px-3 py-1.5 bg-gumzo-orange-light rounded-lg inline-flex items-center gap-2">
          <Truck className="w-3 h-3 text-gumzo-orange" />
          <span className="text-xs font-medium text-gumzo-orange">
            Mobile Unit Available
          </span>
        </div>
      )}

      {/* Availability & Book */}
      <div className="flex items-center justify-between mt-4 pt-4 border-t border-border">
        <span className={cn(
          "text-xs font-medium px-2 py-1 rounded-md",
          therapist.availability.includes('today') 
            ? "bg-gumzo-green-light text-gumzo-green"
            : "bg-muted text-muted-foreground"
        )}>
          {therapist.availability}
        </span>
        <Button size="sm" className="bg-gumzo-purple hover:bg-gumzo-purple/90 text-white" onClick={handleBook}>
          Book Session
        </Button>
      </div>
    </div>
  );
}
