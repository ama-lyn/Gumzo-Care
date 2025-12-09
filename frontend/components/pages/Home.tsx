import { useMemo } from 'react';
import { MoodTracker } from '@/components/home/MoodTracker';
import { QuickAccessCards } from '@/components/home/QuickAccessCards';
import { SOSButton } from '@/components/home/SOSButton';
import { dailyQuotes, survivorStories } from '@/data/mockData';
import { Sparkles, Quote } from 'lucide-react';

export default function Home() {
  const userName = "Amani"; // Mock user name
  
  const dailyQuote = useMemo(() => {
    const today = new Date().getDay();
    return dailyQuotes[today % dailyQuotes.length];
  }, []);

  const encouragement = useMemo(() => {
    const index = Math.floor(Math.random() * survivorStories.length);
    return survivorStories[index];
  }, []);

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Welcome Section */}
      <section className="animate-slide-up">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-gumzo-mustard" />
          <span className="text-sm text-muted-foreground">Good morning</span>
        </div>
        <h1 className="font-display text-2xl font-bold text-foreground">
          Hello, {userName} 👋
        </h1>
      </section>

      {/* Daily Quote */}
      <section className="bg-gradient-to-br from-gumzo-purple-light to-gumzo-green-light rounded-2xl p-5 animate-slide-up stagger-1">
        <div className="flex items-start gap-3">
          <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
            <Quote className="w-4 h-4 text-primary" />
          </div>
          <p className="text-foreground/90 text-sm leading-relaxed italic">
            "{dailyQuote}"
          </p>
        </div>
      </section>

      {/* Mood Tracker */}
      <section className="animate-slide-up stagger-2">
        <MoodTracker />
      </section>

      {/* Quick Access Cards */}
      <section className="animate-slide-up stagger-3">
        <QuickAccessCards />
      </section>

      {/* Community Encouragement */}
      <section className="bg-card rounded-2xl p-5 shadow-card animate-slide-up stagger-4">
        <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gumzo-green" />
          From Our Community
        </h3>
        <blockquote className="text-muted-foreground text-sm italic">
          "{encouragement.quote}"
        </blockquote>
        <p className="text-xs text-muted-foreground/70 mt-2">
          — {encouragement.author}, {encouragement.location}
        </p>
      </section>

      {/* SOS Floating Button */}
      <SOSButton />
    </div>
  );
}
