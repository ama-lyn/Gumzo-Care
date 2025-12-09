"use client";
import { useState } from 'react';
import { Phone, MessageCircle, FileText, X, Heart } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { cn } from '@/lib/utils';

export function SOSButton() {
  const [isOpen, setIsOpen] = useState(false);

  const crisisOptions = [
    {
      id: 'hotline',
      title: 'Crisis Hotline',
      description: 'Speak to someone now',
      icon: Phone,
      action: () => window.location.href = 'tel:+254800723253',
      color: 'bg-gumzo-purple text-primary-foreground',
    },
    {
      id: 'chat',
      title: 'Chat Support',
      description: 'Text-based crisis support',
      icon: MessageCircle,
      action: () => console.log('Opening chat...'),
      color: 'bg-gumzo-green text-secondary-foreground',
    },
    {
      id: 'safety-plan',
      title: 'Safety Plan',
      description: 'Access your safety plan',
      icon: FileText,
      action: () => console.log('Opening safety plan...'),
      color: 'bg-gumzo-orange text-accent-foreground',
    },
  ];

  return (
    <>
      {/* Floating SOS Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-24 right-4 z-40",
          "w-14 h-14 rounded-full",
          "bg-gumzo-mustard text-warning-foreground",
          "flex items-center justify-center",
          "shadow-elevated glow-mustard",
          "animate-pulse-soft",
          "hover:scale-110 active:scale-95",
          "transition-transform duration-200"
        )}
        aria-label="SOS - Get immediate help"
      >
        <Heart className="w-6 h-6" />
      </button>

      {/* Crisis Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-sm mx-4 rounded-2xl p-0 overflow-hidden">
          <div className="bg-gradient-to-br from-gumzo-mustard to-gumzo-orange p-6">
            <DialogHeader>
              <DialogTitle className="text-warning-foreground text-xl">
                Immediate Help
              </DialogTitle>
            </DialogHeader>
            <p className="text-warning-foreground/90 text-sm mt-2">
              You're not alone. Choose how you'd like to connect with support.
            </p>
          </div>
          
          <div className="p-4 space-y-3">
            {crisisOptions.map((option) => {
              const Icon = option.icon;
              
              return (
                <button
                  key={option.id}
                  onClick={() => {
                    option.action();
                    setIsOpen(false);
                  }}
                  className={cn(
                    "w-full flex items-center gap-4 p-4 rounded-xl",
                    "transition-all duration-200",
                    "hover:scale-[1.02] active:scale-[0.98]",
                    option.color
                  )}
                >
                  <div className="w-10 h-10 rounded-full bg-card/20 flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="text-left flex-1">
                    <h4 className="font-semibold">{option.title}</h4>
                    <p className="text-sm opacity-90">{option.description}</p>
                  </div>
                </button>
              );
            })}
          </div>
          
          <div className="px-4 pb-4">
            <p className="text-xs text-center text-muted-foreground mb-3">
              All conversations are confidential and secure.
            </p>
            <Button
              variant="outline"
              className="w-full"
              onClick={() => setIsOpen(false)}
            >
              <X className="w-4 h-4 mr-2" />
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
