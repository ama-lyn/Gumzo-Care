"use client";
import { useState } from 'react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';

const moods = [
  { emoji: '😊', label: 'Great', value: 5, color: 'bg-gumzo-green' },
  { emoji: '🙂', label: 'Good', value: 4, color: 'bg-gumzo-green/70' },
  { emoji: '😐', label: 'Okay', value: 3, color: 'bg-gumzo-mustard' },
  { emoji: '😔', label: 'Low', value: 2, color: 'bg-gumzo-orange' },
  { emoji: '😢', label: 'Bad', value: 1, color: 'bg-gumzo-purple' },
];

interface MoodTrackerProps {
  className?: string;
}

export function MoodTracker({ className }: MoodTrackerProps) {
  const [selectedMood, setSelectedMood] = useState<number | null>(null);
  const [isAnimating, setIsAnimating] = useState(false);

  const handleMoodSelect = (value: number, label: string) => {
    setIsAnimating(true);
    setSelectedMood(value);
    
    setTimeout(() => setIsAnimating(false), 300);
    
    toast.success("Mood logged ✓", {
      description: `You're feeling ${label.toLowerCase()} today. We're here for you.`,
    });
  };

  return (
    <div className={cn("bg-card rounded-2xl p-5 shadow-card", className)}>
      <h3 className="font-display font-semibold text-foreground mb-1">
        How are you feeling today?
      </h3>
      <p className="text-sm text-muted-foreground mb-4">
        Track your mood to understand patterns
      </p>
      
      <div className="flex items-center justify-between gap-2">
        {moods.map((mood) => (
          <button
            key={mood.value}
            onClick={() => handleMoodSelect(mood.value, mood.label)}
            className={cn(
              "flex flex-col items-center gap-1.5 p-3 rounded-xl transition-all duration-200",
              selectedMood === mood.value 
                ? `${mood.color} scale-110 shadow-card` 
                : "bg-muted hover:bg-muted/80 hover:scale-105",
              isAnimating && selectedMood === mood.value && "animate-bounce"
            )}
          >
            <span className="text-2xl">{mood.emoji}</span>
            <span className={cn(
              "text-xs font-medium",
              selectedMood === mood.value ? "text-card" : "text-muted-foreground"
            )}>
              {mood.label}
            </span>
          </button>
        ))}
      </div>
      
      {selectedMood && (
        <p className="text-xs text-center text-muted-foreground mt-4 animate-fade-in">
          Your mood has been recorded. View history in your profile.
        </p>
      )}
    </div>
  );
}
