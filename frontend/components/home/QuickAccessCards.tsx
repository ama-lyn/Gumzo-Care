"use client";
import { useRouter } from 'next/navigation';
import { Brain, Shield, Heart } from 'lucide-react';
import { cn } from '@/lib/utils';

const pillars = [
  {
    id: 'mental-health',
    title: 'Mental Health',
    description: 'Therapy & wellness tools',
    icon: Brain,
    path: '/therapy',
    colorClass: 'bg-gumzo-purple-light border-gumzo-purple/20',
    iconClass: 'text-gumzo-purple bg-gumzo-purple/10',
  },
  {
    id: 'digital-safety',
    title: 'Digital Safety',
    description: 'Protect your online presence',
    icon: Shield,
    path: '/safety',
    colorClass: 'bg-gumzo-green-light border-gumzo-green/20',
    iconClass: 'text-gumzo-green bg-gumzo-green/10',
  },
  {
    id: 'tfgbv-support',
    title: 'TFGBV Support',
    description: 'Community & resources',
    icon: Heart,
    path: '/community',
    colorClass: 'bg-gumzo-orange-light border-gumzo-orange/20',
    iconClass: 'text-gumzo-orange bg-gumzo-orange/10',
  },
];

interface QuickAccessCardsProps {
  className?: string;
}

export function QuickAccessCards({ className }: QuickAccessCardsProps) {
  const router = useRouter();

  return (
    <div className={cn("space-y-3", className)}>
      <h3 className="font-display font-semibold text-foreground px-1">
        Quick Access
      </h3>
      
      <div className="grid gap-3">
        {pillars.map((pillar, index) => {
          const Icon = pillar.icon;
          
          return (
            <button
              key={pillar.id}
              onClick={() => router.push(pillar.path)}
              className={cn(
                "flex items-center gap-4 p-4 rounded-2xl border transition-all duration-200",
                "hover:scale-[1.02] hover:shadow-card active:scale-[0.98]",
                "animate-slide-up opacity-0",
                pillar.colorClass
              )}
              style={{ animationDelay: `${index * 0.1}s`, animationFillMode: 'forwards' }}
            >
              <div className={cn(
                "w-12 h-12 rounded-xl flex items-center justify-center",
                pillar.iconClass
              )}>
                <Icon className="w-6 h-6" />
              </div>
              
              <div className="text-left flex-1">
                <h4 className="font-semibold text-foreground">{pillar.title}</h4>
                <p className="text-sm text-muted-foreground">{pillar.description}</p>
              </div>
              
              <div className="w-8 h-8 rounded-full bg-card flex items-center justify-center">
                <svg className="w-4 h-4 text-muted-foreground" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
