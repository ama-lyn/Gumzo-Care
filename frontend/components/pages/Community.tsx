"use client";

import { useState } from 'react';
import { supportGroups, resources } from '@/data/mockData';
import { SOSButton } from '@/components/home/SOSButton';
import { Button } from '@/components/ui/button';
import { 
  Users, 
  Calendar, 
  Clock, 
  ChevronRight, 
  Shield, 
  BookOpen,
  Scale,
  Heart,
  ArrowRight,
  Check
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

const safetyPlanSteps = [
  {
    step: 1,
    title: 'Identify Warning Signs',
    description: 'What situations or triggers indicate you may be in danger?',
    placeholder: 'E.g., Escalating arguments, certain times of day...',
  },
  {
    step: 2,
    title: 'Safe Places & Contacts',
    description: 'List people and places you can go to for safety.',
    placeholder: 'E.g., Friend\'s name and number, shelter address...',
  },
  {
    step: 3,
    title: 'Emergency Actions',
    description: 'What immediate steps will you take if danger arises?',
    placeholder: 'E.g., Call hotline, go to neighbor, signal for help...',
  },
];

export default function Community() {
  const [showSafetyPlan, setShowSafetyPlan] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [planData, setPlanData] = useState<string[]>(['', '', '']);

  const handleJoinGroup = (groupTitle: string) => {
    toast.success("Joined successfully", {
      description: `You've been added to "${groupTitle}". We'll send you a reminder.`,
    });
  };

  const handleSavePlan = () => {
    toast.success("Safety plan saved", {
      description: "Your plan is encrypted and stored securely.",
    });
    setShowSafetyPlan(false);
    setCurrentStep(0);
  };

  const tfgbvResources = resources.filter(r => 
    r.category === 'tfgbv' || r.category === 'mental-health'
  );

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Header */}
      <section className="animate-slide-up">
        <h1 className="font-display text-2xl font-bold text-foreground">
          Community Support
        </h1>
        <p className="text-muted-foreground mt-1">
          You're not alone. Connect with others who understand.
        </p>
      </section>

      {/* Survivor Circles */}
      <section className="animate-slide-up stagger-1">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display font-semibold text-foreground flex items-center gap-2">
            <Users className="w-5 h-5 text-gumzo-purple" />
            Survivor Circles
          </h3>
        </div>
        
        <div className="space-y-3">
          {supportGroups.map((group, index) => (
            <div 
              key={group.id}
              className={cn(
                "bg-card rounded-xl p-4 shadow-soft",
                "animate-slide-up opacity-0"
              )}
              style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
            >
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <span className="text-xs font-medium px-2 py-0.5 rounded-md bg-gumzo-purple-light text-gumzo-purple">
                    {group.category}
                  </span>
                  <h4 className="font-semibold text-foreground mt-2">
                    {group.title}
                  </h4>
                  <p className="text-sm text-muted-foreground">
                    with {group.facilitator}
                  </p>
                </div>
                <Button 
                  size="sm"
                  className="bg-gumzo-purple-light text-gumzo-purple hover:bg-gumzo-purple-light/80"
                  onClick={() => handleJoinGroup(group.title)}
                >
                  Join
                </Button>
              </div>
              
              <div className="flex items-center gap-4 mt-3 text-xs text-muted-foreground">
                <span className="flex items-center gap-1">
                  <Calendar className="w-3 h-3" />
                  {new Date(group.date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {group.time}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3 h-3" />
                  {group.participants}/{group.maxParticipants}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Safety Planning */}
      <section className="animate-slide-up stagger-2">
        <button
          onClick={() => setShowSafetyPlan(true)}
          className="w-full bg-gradient-to-r from-gumzo-green to-gumzo-green/80 rounded-2xl p-5 text-left hover:shadow-card transition-shadow"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-secondary-foreground/10 flex items-center justify-center">
              <Shield className="w-6 h-6 text-secondary-foreground" />
            </div>
            <div className="flex-1">
              <h3 className="font-display font-semibold text-secondary-foreground">
                Create Your Safety Plan
              </h3>
              <p className="text-sm text-secondary-foreground/80">
                A private, personalized guide for difficult moments
              </p>
            </div>
            <ArrowRight className="w-5 h-5 text-secondary-foreground" />
          </div>
        </button>
      </section>

      {/* Resource Library */}
      <section className="animate-slide-up stagger-3">
        <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
          <BookOpen className="w-5 h-5 text-gumzo-orange" />
          Resource Library
        </h3>
        
        <div className="grid gap-3">
          {tfgbvResources.map((resource, index) => (
            <button
              key={resource.id}
              className={cn(
                "flex items-center gap-4 p-4 rounded-xl bg-card shadow-soft",
                "hover:shadow-card transition-all hover:scale-[1.01] active:scale-[0.99]",
                "text-left"
              )}
            >
              <div className={cn(
                "w-10 h-10 rounded-xl flex items-center justify-center",
                resource.category === 'tfgbv' 
                  ? "bg-gumzo-orange-light" 
                  : "bg-gumzo-purple-light"
              )}>
                {resource.icon === 'scale' && <Scale className={cn(
                  "w-5 h-5",
                  resource.category === 'tfgbv' ? "text-gumzo-orange" : "text-gumzo-purple"
                )} />}
                {resource.icon === 'alert-triangle' && <Shield className="w-5 h-5 text-gumzo-orange" />}
                {resource.icon === 'users' && <Users className="w-5 h-5 text-gumzo-purple" />}
                {resource.icon === 'brain' && <Heart className="w-5 h-5 text-gumzo-purple" />}
              </div>
              
              <div className="flex-1">
                <h4 className="font-medium text-foreground">{resource.title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-1">
                  {resource.description}
                </p>
              </div>
              
              <span className="text-xs text-muted-foreground">
                {resource.readTime}
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Safety Plan Wizard */}
      <Dialog open={showSafetyPlan} onOpenChange={setShowSafetyPlan}>
        <DialogContent className="max-w-sm mx-4 rounded-2xl">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-gumzo-green" />
              Safety Plan - Step {currentStep + 1} of 3
            </DialogTitle>
          </DialogHeader>

          <div className="py-4">
            {/* Progress */}
            <div className="flex gap-2 mb-6">
              {[0, 1, 2].map((i) => (
                <div 
                  key={i}
                  className={cn(
                    "h-1 flex-1 rounded-full transition-colors",
                    i <= currentStep ? "bg-gumzo-green" : "bg-muted"
                  )}
                />
              ))}
            </div>

            <div className="space-y-4">
              <h4 className="font-semibold text-foreground">
                {safetyPlanSteps[currentStep].title}
              </h4>
              <p className="text-sm text-muted-foreground">
                {safetyPlanSteps[currentStep].description}
              </p>
              <textarea
                value={planData[currentStep]}
                onChange={(e) => {
                  const newData = [...planData];
                  newData[currentStep] = e.target.value;
                  setPlanData(newData);
                }}
                placeholder={safetyPlanSteps[currentStep].placeholder}
                className="w-full min-h-[120px] p-3 rounded-xl bg-muted border-0 resize-none text-sm"
              />
            </div>

            <div className="flex gap-3 mt-6">
              {currentStep > 0 && (
                <Button 
                  variant="outline" 
                  className="flex-1"
                  onClick={() => setCurrentStep(s => s - 1)}
                >
                  Back
                </Button>
              )}
              {currentStep < 2 ? (
                <Button 
                  className="flex-1 bg-gumzo-green hover:bg-gumzo-green/90 text-white"
                  onClick={() => setCurrentStep(s => s + 1)}
                >
                  Next Step
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              ) : (
                <Button 
                  className="flex-1 bg-gumzo-green hover:bg-gumzo-green/90 text-white"
                  onClick={handleSavePlan}
                >
                  <Check className="w-4 h-4 mr-2" />
                  Save Plan
                </Button>
              )}
            </div>
          </div>
        </DialogContent>
      </Dialog>

      <SOSButton />
    </div>
  );
}
