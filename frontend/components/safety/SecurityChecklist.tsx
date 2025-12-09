"use client";

import { useState } from 'react';
import { Check, ChevronDown, ChevronUp, Shield } from 'lucide-react';
import { securityChecklist } from '@/data/mockData';
import { cn } from '@/lib/utils';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

export function SecurityChecklist() {
  const [completed, setCompleted] = useState<string[]>([]);

  const toggleComplete = (id: string) => {
    setCompleted(prev => 
      prev.includes(id) 
        ? prev.filter(i => i !== id)
        : [...prev, id]
    );
  };

  const progress = (completed.length / securityChecklist.length) * 100;

  return (
    <div className="bg-card rounded-2xl p-5 shadow-card">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gumzo-purple-light flex items-center justify-center">
            <Shield className="w-5 h-5 text-gumzo-purple" />
          </div>
          <div>
            <h3 className="font-display font-semibold text-foreground">
              Security Checklist
            </h3>
            <p className="text-sm text-muted-foreground">
              Secure your accounts
            </p>
          </div>
        </div>
        
        <div className="text-right">
          <span className="text-lg font-bold text-primary">
            {completed.length}/{securityChecklist.length}
          </span>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="h-2 bg-muted rounded-full overflow-hidden mb-4">
        <div 
          className="h-full bg-gradient-to-r from-gumzo-purple to-gumzo-green transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Checklist Accordion */}
      <Accordion type="single" collapsible className="space-y-2">
        {securityChecklist.map((item, index) => {
          const isCompleted = completed.includes(item.id);
          
          return (
            <AccordionItem
              key={item.id}
              value={item.id}
              className={cn(
                "border rounded-xl px-4 transition-colors",
                isCompleted ? "bg-gumzo-green-light border-gumzo-green/20" : "border-border"
              )}
            >
              <AccordionTrigger className="hover:no-underline py-4">
                <div className="flex items-center gap-3">
                  <div
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleComplete(item.id);
                    }}
                    className={cn(
                      "w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all cursor-pointer",
                      isCompleted 
                        ? "bg-gumzo-green border-gumzo-green" 
                        : "border-muted-foreground"
                    )}
                  >
                    {isCompleted && <Check className="w-4 h-4 text-secondary-foreground" />}
                  </div>
                  <span className={cn(
                    "text-sm font-medium text-left",
                    isCompleted && "line-through text-muted-foreground"
                  )}>
                    {item.title}
                  </span>
                </div>
              </AccordionTrigger>
              <AccordionContent className="pb-4 pl-9 text-sm text-muted-foreground">
                {item.description}
              </AccordionContent>
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
}
