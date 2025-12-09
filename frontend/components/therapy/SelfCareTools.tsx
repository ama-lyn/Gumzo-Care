"use client";

import { useState } from 'react';
import { Wind, BookOpen, Scan, Anchor, Moon, Play, X } from 'lucide-react';
import { selfCareTools } from '@/data/mockData';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const iconMap: Record<string, React.ElementType> = {
  'wind': Wind,
  'book-open': BookOpen,
  'scan': Scan,
  'anchor': Anchor,
  'moon': Moon,
};

export function SelfCareTools() {
  const [activeTool, setActiveTool] = useState<string | null>(null);
  const [breathPhase, setBreathPhase] = useState<'inhale' | 'hold' | 'exhale'>('inhale');
  const [breathCount, setBreathCount] = useState(0);

  const handleToolClick = (toolId: string) => {
    setActiveTool(toolId);
    if (toolId === '1') {
      startBreathingExercise();
    }
  };

  const startBreathingExercise = () => {
    setBreathCount(0);
    setBreathPhase('inhale');
    
    let count = 0;
    const breathCycle = () => {
      if (count >= 9) return; // 3 complete cycles
      
      const phase = count % 3;
      if (phase === 0) setBreathPhase('inhale');
      else if (phase === 1) setBreathPhase('hold');
      else setBreathPhase('exhale');
      
      count++;
      setBreathCount(Math.floor(count / 3));
      setTimeout(breathCycle, 4000);
    };
    
    breathCycle();
  };

  const tool = selfCareTools.find(t => t.id === activeTool);

  return (
    <>
      <div className="space-y-3">
        {selfCareTools.map((item, index) => {
          const Icon = iconMap[item.icon] || Wind;
          
          return (
            <button
              key={item.id}
              onClick={() => handleToolClick(item.id)}
              className={cn(
                "w-full flex items-center gap-4 p-4 rounded-xl",
                "bg-card shadow-soft hover:shadow-card",
                "transition-all duration-200",
                "hover:scale-[1.01] active:scale-[0.99]",
                "animate-slide-up opacity-0"
              )}
              style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
            >
              <div className="w-12 h-12 rounded-xl bg-gumzo-purple-light flex items-center justify-center">
                <Icon className="w-6 h-6 text-gumzo-purple" />
              </div>
              
              <div className="text-left flex-1">
                <h4 className="font-semibold text-foreground">{item.title}</h4>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
              
              <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                {item.duration}
              </span>
            </button>
          );
        })}
      </div>

      {/* Tool Modal */}
      <Dialog open={!!activeTool} onOpenChange={() => setActiveTool(null)}>
        <DialogContent className="max-w-sm mx-4 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {tool && iconMap[tool.icon] && (
                <span className="w-8 h-8 rounded-lg bg-gumzo-purple-light flex items-center justify-center">
                  {(() => {
                    const ToolIcon = iconMap[tool.icon];
                    return <ToolIcon className="w-4 h-4 text-gumzo-purple" />;
                  })()}
                </span>
              )}
              {tool?.title}
            </DialogTitle>
          </DialogHeader>

          {activeTool === '1' && (
            <div className="py-8 text-center">
              <div className={cn(
                "w-32 h-32 mx-auto rounded-full flex items-center justify-center transition-all duration-[4000ms]",
                breathPhase === 'inhale' && "scale-100 bg-gumzo-purple/20",
                breathPhase === 'hold' && "scale-110 bg-gumzo-green/20",
                breathPhase === 'exhale' && "scale-90 bg-gumzo-orange/20"
              )}>
                <div className={cn(
                  "w-20 h-20 rounded-full flex items-center justify-center transition-all duration-[4000ms]",
                  breathPhase === 'inhale' && "scale-100 bg-gumzo-purple/40",
                  breathPhase === 'hold' && "scale-110 bg-gumzo-green/40",
                  breathPhase === 'exhale' && "scale-90 bg-gumzo-orange/40"
                )}>
                  <span className="font-display text-lg font-bold text-foreground">
                    {breathPhase === 'inhale' && 'Breathe In'}
                    {breathPhase === 'hold' && 'Hold'}
                    {breathPhase === 'exhale' && 'Breathe Out'}
                  </span>
                </div>
              </div>
              
              <p className="text-muted-foreground mt-6">
                Cycle {breathCount + 1} of 3
              </p>
              
              <p className="text-sm text-muted-foreground mt-2">
                4 seconds each phase. Focus on your breath.
              </p>
            </div>
          )}

          {activeTool === '2' && (
            <div className="py-4 space-y-4">
              <p className="text-muted-foreground text-sm">
                Choose a prompt to begin your journaling session:
              </p>
              {[
                "What am I grateful for today?",
                "How am I really feeling right now?",
                "What would I tell my younger self?",
                "What small victory can I celebrate?",
              ].map((prompt, i) => (
                <button
                  key={i}
                  className="w-full text-left p-3 rounded-xl bg-muted hover:bg-gumzo-purple-light transition-colors text-sm"
                >
                  {prompt}
                </button>
              ))}
            </div>
          )}

          {activeTool && !['1', '2'].includes(activeTool) && (
            <div className="py-8 text-center">
              <Play className="w-16 h-16 mx-auto text-gumzo-purple mb-4" />
              <p className="text-muted-foreground">
                Audio content coming soon. Check back for guided sessions.
              </p>
            </div>
          )}

          <Button variant="outline" onClick={() => setActiveTool(null)}>
            <X className="w-4 h-4 mr-2" />
            Close
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
}
