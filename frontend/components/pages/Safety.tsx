"use client";

import { useState } from 'react';
import { 
  MessageCircleWarning, 
  Lock, 
  ImageOff, 
  ShieldAlert, 
  EyeOff, 
  UserX 
} from 'lucide-react';
import { EvidenceLocker } from '@/components/safety/EvidenceLocker';
import { SecurityChecklist } from '@/components/safety/SecurityChecklist';
import { SOSButton } from '@/components/home/SOSButton';
import { cn } from '@/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';

const safetyIssues = [
  { id: '1', title: 'Cyber Harassment', icon: MessageCircleWarning, color: 'purple' },
  { id: '2', title: 'Blackmail', icon: Lock, color: 'orange' },
  { id: '3', title: 'Image Misuse', icon: ImageOff, color: 'green' },
  { id: '4', title: 'Hacking', icon: ShieldAlert, color: 'mustard' },
  { id: '5', title: 'Stalking', icon: EyeOff, color: 'purple' },
  { id: '6', title: 'Doxxing', icon: UserX, color: 'orange' },
];

const colorClasses: Record<string, { bg: string; icon: string }> = {
  purple: { bg: 'bg-gumzo-purple-light', icon: 'text-gumzo-purple' },
  orange: { bg: 'bg-gumzo-orange-light', icon: 'text-gumzo-orange' },
  green: { bg: 'bg-gumzo-green-light', icon: 'text-gumzo-green' },
  mustard: { bg: 'bg-gumzo-mustard-light', icon: 'text-gumzo-mustard' },
};

const issueInfo: Record<string, { description: string; steps: string[] }> = {
  '1': {
    description: 'Online harassment includes threats, bullying, hate speech, or persistent unwanted contact.',
    steps: [
      'Document all harassment (screenshots with timestamps)',
      'Block the harasser on all platforms',
      'Report to the platform',
      'Consider involving law enforcement if threats are made',
    ],
  },
  '2': {
    description: 'When someone threatens to reveal sensitive information unless demands are met.',
    steps: [
      'Do not pay or comply with demands',
      'Save all communications',
      'Report to police immediately',
      'Seek support from a trusted person',
    ],
  },
  '3': {
    description: 'Non-consensual sharing or threats to share intimate images.',
    steps: [
      'Do not respond to the perpetrator',
      'Report to the platform for removal',
      'Document evidence',
      'Contact cyber crime units',
    ],
  },
  '4': {
    description: 'Unauthorized access to your accounts or devices.',
    steps: [
      'Change all passwords immediately',
      'Enable two-factor authentication',
      'Check for suspicious activity',
      'Scan devices for malware',
    ],
  },
  '5': {
    description: 'Repeated unwanted surveillance or tracking online.',
    steps: [
      'Block on all platforms',
      'Review privacy settings',
      'Inform trusted friends/family',
      'Report to authorities if you feel unsafe',
    ],
  },
  '6': {
    description: 'Publishing private information about you without consent.',
    steps: [
      'Request removal from platforms',
      'Set up Google alerts for your name',
      'Document the exposure',
      'Consider legal action',
    ],
  },
};

export default function Safety() {
  const [selectedIssue, setSelectedIssue] = useState<string | null>(null);

  const issue = safetyIssues.find(i => i.id === selectedIssue);
  const info = selectedIssue ? issueInfo[selectedIssue] : null;

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <section className="animate-slide-up">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Digital Safety Hub
        </h1>
        <p className="text-muted-foreground mt-1">
          Protect yourself and document incidents
        </p>
      </section>

      {/* Issue Grid */}
      <section className="animate-slide-up stagger-1">
        <h3 className="font-display font-semibold text-foreground mb-3">
          Common Issues
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {safetyIssues.map((item, index) => {
            const Icon = item.icon;
            const colors = colorClasses[item.color];
            
            return (
              <button
                key={item.id}
                onClick={() => setSelectedIssue(item.id)}
                className={cn(
                  "flex flex-col items-center gap-2 p-4 rounded-xl",
                  "transition-all duration-200",
                  "hover:scale-105 active:scale-95",
                  colors.bg
                )}
              >
                <Icon className={cn("w-6 h-6", colors.icon)} />
                <span className="text-xs font-medium text-center text-foreground">
                  {item.title}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Evidence Locker */}
      <section className="animate-slide-up stagger-2">
        <EvidenceLocker />
      </section>

      {/* Security Checklist */}
      <section className="animate-slide-up stagger-3">
        <SecurityChecklist />
      </section>

      {/* Issue Detail Modal */}
      <Dialog open={!!selectedIssue} onOpenChange={() => setSelectedIssue(null)}>
        <DialogContent className="max-w-sm mx-4 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              {issue && (
                <>
                  <span className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center",
                    colorClasses[issue.color].bg
                  )}>
                    <issue.icon className={cn("w-4 h-4", colorClasses[issue.color].icon)} />
                  </span>
                  {issue.title}
                </>
              )}
            </DialogTitle>
          </DialogHeader>

          {info && (
            <div className="space-y-4">
              <p className="text-muted-foreground text-sm">
                {info.description}
              </p>
              
              <div>
                <h4 className="font-semibold text-sm mb-2">What to do:</h4>
                <ul className="space-y-2">
                  {info.steps.map((step, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="w-5 h-5 rounded-full bg-gumzo-green-light text-gumzo-green flex items-center justify-center shrink-0 text-xs font-bold">
                        {i + 1}
                      </span>
                      <span className="text-muted-foreground">{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <Button className="w-full bg-gumzo-purple hover:bg-gumzo-purple/90 text-white">
                Log This Incident
              </Button>
            </div>
          )}
        </DialogContent>
      </Dialog>

      <SOSButton />
    </div>
  );
}
