"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { 
  User, 
  Settings, 
  Shield, 
  Bell, 
  Moon, 
  Eye, 
  EyeOff,
  ChevronRight,
  LogOut,
  Briefcase,
  BarChart3,
  HelpCircle
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Switch } from '@/components/ui/switch';
import { cn } from '@/lib/utils';
import { toast } from 'sonner';
import { SOSButton } from '@/components/home/SOSButton';

export default function Profile() {
  const router = useRouter();
  const [anonymousMode, setAnonymousMode] = useState(false);
  const [notifications, setNotifications] = useState(true);

  const handleRoleSwitch = (role: 'manager' | 'hr') => {
    toast.success(`Switched to ${role === 'manager' ? 'Manager' : 'HR Admin'} View`, {
      description: "Demo mode activated. You can now see admin features.",
    });
    router.push(`/admin/${role}`);
  };

  const settingsItems = [
    {
      icon: Eye,
      label: 'Anonymous Mode',
      description: 'Hide your identity in reports',
      action: (
        <Switch 
          checked={anonymousMode} 
          onCheckedChange={(checked) => {
            setAnonymousMode(checked);
            toast.success(checked ? "Anonymous mode enabled" : "Anonymous mode disabled", {
              description: checked 
                ? "Your identity is now protected in all reports." 
                : "Your name will be visible in reports.",
            });
          }}
        />
      ),
    },
    {
      icon: Bell,
      label: 'Notifications',
      description: 'Reminders and updates',
      action: (
        <Switch 
          checked={notifications} 
          onCheckedChange={setNotifications}
        />
      ),
    },
    {
      icon: Shield,
      label: 'Privacy & Security',
      description: 'Manage your data',
      action: <ChevronRight className="w-5 h-5 text-muted-foreground" />,
    },
    {
      icon: HelpCircle,
      label: 'Help & Support',
      description: 'FAQs and contact us',
      action: <ChevronRight className="w-5 h-5 text-muted-foreground" />,
    },
  ];

  return (
    <div className="px-4 py-6 space-y-6">
      {/* Profile Header */}
      <section className="animate-slide-up">
        <div className="bg-gradient-to-br from-gumzo-purple to-gumzo-purple/80 rounded-2xl p-6 text-center">
          <div className="w-20 h-20 rounded-full bg-primary-foreground/20 mx-auto flex items-center justify-center mb-4">
            {anonymousMode ? (
              <EyeOff className="w-8 h-8 text-primary-foreground" />
            ) : (
              <User className="w-8 h-8 text-primary-foreground" />
            )}
          </div>
          <h2 className="font-display text-xl font-bold text-primary-foreground">
            {anonymousMode ? "Anonymous User" : "Amani Wambui"}
          </h2>
          <p className="text-primary-foreground/80 text-sm mt-1">
            Member since January 2024
          </p>
          
          <div className="flex gap-3 justify-center mt-4">
            <div className="bg-primary-foreground/10 rounded-lg px-4 py-2">
              <p className="text-2xl font-bold text-primary-foreground">12</p>
              <p className="text-xs text-primary-foreground/70">Sessions</p>
            </div>
            <div className="bg-primary-foreground/10 rounded-lg px-4 py-2">
              <p className="text-2xl font-bold text-primary-foreground">28</p>
              <p className="text-xs text-primary-foreground/70">Days Active</p>
            </div>
            <div className="bg-primary-foreground/10 rounded-lg px-4 py-2">
              <p className="text-2xl font-bold text-primary-foreground">5</p>
              <p className="text-xs text-primary-foreground/70">Tools Used</p>
            </div>
          </div>
        </div>
      </section>

      {/* Settings */}
      <section className="animate-slide-up stagger-1">
        <h3 className="font-display font-semibold text-foreground mb-3 flex items-center gap-2">
          <Settings className="w-5 h-5 text-muted-foreground" />
          Settings
        </h3>
        
        <div className="bg-card rounded-2xl shadow-card overflow-hidden">
          {settingsItems.map((item, index) => {
            const Icon = item.icon;
            const hasSwitch = item.label === 'Anonymous Mode' || item.label === 'Notifications';
            
            const content = (
              <>
                <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                  <Icon className="w-5 h-5 text-muted-foreground" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-foreground">{item.label}</h4>
                  <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
                {item.action}
              </>
            );
            
            return hasSwitch ? (
              <div
                key={index}
                className={cn(
                  "w-full flex items-center gap-4 p-4",
                  index !== settingsItems.length - 1 && "border-b border-border"
                )}
              >
                {content}
              </div>
            ) : (
              <button
                key={index}
                className={cn(
                  "w-full flex items-center gap-4 p-4 text-left",
                  "hover:bg-muted/50 transition-colors",
                  index !== settingsItems.length - 1 && "border-b border-border"
                )}
              >
                {content}
              </button>
            );
          })}
        </div>
      </section>

      {/* Role Switcher (Demo) */}
      <section className="animate-slide-up stagger-2">
        <h3 className="font-display font-semibold text-foreground mb-3">
          Demo: Switch View
        </h3>
        <p className="text-sm text-muted-foreground mb-3">
          For demonstration, switch to admin views:
        </p>
        
        <div className="grid grid-cols-2 gap-3">
          <Button
            className="h-auto py-4 flex-col gap-2 bg-gumzo-purple-light text-gumzo-purple hover:bg-gumzo-purple-light/80"
            onClick={() => handleRoleSwitch('manager')}
          >
            <Briefcase className="w-6 h-6" />
            <span>Manager View</span>
          </Button>
          <Button
            className="h-auto py-4 flex-col gap-2 bg-gumzo-green-light text-gumzo-green hover:bg-gumzo-green-light/80"
            onClick={() => handleRoleSwitch('hr')}
          >
            <BarChart3 className="w-6 h-6" />
            <span>HR Admin View</span>
          </Button>
        </div>
      </section>

      {/* Logout */}
      <section className="animate-slide-up stagger-3">
        <Button variant="outline" className="w-full text-destructive hover:text-destructive">
          <LogOut className="w-4 h-4 mr-2" />
          Log Out
        </Button>
      </section>

      <SOSButton />
    </div>
  );
}
