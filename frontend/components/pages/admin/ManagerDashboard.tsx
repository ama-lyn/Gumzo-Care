"use client";
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  Briefcase, 
  BookOpen, 
  Users, 
  MessageCircle,
  ChevronRight,
  Heart,
  Shield,
  Lightbulb,
  LayoutDashboard,
  Bell,
  Settings,
  Search
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { cn } from '@/lib/utils';

const trainingCards = [
  {
    id: '1',
    title: 'Trauma-Informed Leadership',
    description: 'Recognize signs of trauma and respond with empathy',
    duration: '45 min',
    icon: Heart,
    color: 'purple',
    progress: 100,
  },
  {
    id: '2',
    title: 'Creating Psychological Safety',
    description: 'Build a team environment where everyone feels safe',
    duration: '30 min',
    icon: Shield,
    color: 'green',
    progress: 75,
  },
  {
    id: '3',
    title: 'Supporting Distressed Employees',
    description: 'How to have difficult conversations with care',
    duration: '35 min',
    icon: MessageCircle,
    color: 'orange',
    progress: 50,
  },
  {
    id: '4',
    title: 'Burnout Prevention Strategies',
    description: 'Practical tools to prevent team burnout',
    duration: '40 min',
    icon: Lightbulb,
    color: 'mustard',
    progress: 0,
  },
];

const colorClasses: Record<string, { bg: string; icon: string }> = {
  purple: { bg: 'bg-gumzo-purple-light', icon: 'text-gumzo-purple' },
  green: { bg: 'bg-gumzo-green-light', icon: 'text-gumzo-green' },
  orange: { bg: 'bg-gumzo-orange-light', icon: 'text-gumzo-orange' },
  mustard: { bg: 'bg-gumzo-mustard-light', icon: 'text-gumzo-mustard' },
};

const teamMembers = [
  { name: 'Sarah K.', role: 'Designer', wellness: 92, avatar: 'SK' },
  { name: 'James M.', role: 'Developer', wellness: 78, avatar: 'JM' },
  { name: 'Amina O.', role: 'Marketing', wellness: 85, avatar: 'AO' },
  { name: 'Peter N.', role: 'Sales', wellness: 65, avatar: 'PN' },
];

export default function ManagerDashboard() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gumzo-surface">
      {/* Top Navigation */}
      <header className="sticky top-0 z-50 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => router.push('/profile')}
            >
              <ArrowLeft className="w-5 h-5" />
            </Button>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gumzo-purple flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-foreground">
                  Manager Toolkit
                </h1>
                <p className="text-sm text-muted-foreground">
                  Lead with empathy and understanding
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search resources..." 
                className="pl-10 w-64 bg-muted border-0"
              />
            </div>
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-gumzo-purple" />
              <span className="text-xs bg-gumzo-purple-light text-gumzo-purple px-2 py-1 rounded-md font-medium">
                Active
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">12</p>
            <p className="text-sm text-muted-foreground mt-1">Team Members</p>
          </div>
          
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <BookOpen className="w-8 h-8 text-gumzo-green" />
              <span className="text-xs bg-gumzo-green-light text-gumzo-green px-2 py-1 rounded-md font-medium">
                In Progress
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">3/4</p>
            <p className="text-sm text-muted-foreground mt-1">Trainings Completed</p>
          </div>
          
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <Heart className="w-8 h-8 text-gumzo-orange" />
              <span className="text-xs bg-gumzo-orange-light text-gumzo-orange px-2 py-1 rounded-md font-medium">
                Good
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">85%</p>
            <p className="text-sm text-muted-foreground mt-1">Team Wellness Score</p>
          </div>
          
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <LayoutDashboard className="w-8 h-8 text-gumzo-mustard" />
              <span className="text-xs bg-gumzo-mustard-light text-gumzo-mustard px-2 py-1 rounded-md font-medium">
                This Week
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">8</p>
            <p className="text-sm text-muted-foreground mt-1">Check-ins Completed</p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content - Training Cards */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-semibold text-foreground">
                Leadership Training
              </h2>
              <Button variant="ghost" size="sm">
                View All
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {trainingCards.map((card, index) => {
                const Icon = card.icon;
                const colors = colorClasses[card.color];
                
                return (
                  <div
                    key={card.id}
                    className={cn(
                      "bg-card rounded-2xl p-6 shadow-soft hover:shadow-card transition-all cursor-pointer",
                      "animate-slide-up opacity-0"
                    )}
                    style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
                  >
                    <div className="flex items-start justify-between mb-4">
                      <div className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center",
                        colors.bg
                      )}>
                        <Icon className={cn("w-6 h-6", colors.icon)} />
                      </div>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-1 rounded-md">
                        {card.duration}
                      </span>
                    </div>
                    
                    <h4 className="font-semibold text-foreground mb-2">{card.title}</h4>
                    <p className="text-sm text-muted-foreground mb-4">{card.description}</p>
                    
                    {/* Progress Bar */}
                    <div className="space-y-2">
                      <div className="flex justify-between text-xs">
                        <span className="text-muted-foreground">Progress</span>
                        <span className="font-medium text-foreground">{card.progress}%</span>
                      </div>
                      <div className="h-2 bg-muted rounded-full overflow-hidden">
                        <div 
                          className={cn(
                            "h-full rounded-full transition-all",
                            card.progress === 100 ? "bg-gumzo-green" : "bg-gumzo-purple"
                          )}
                          style={{ width: `${card.progress}%` }}
                        />
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Team Wellness Check CTA */}
            <div className="bg-gradient-to-br from-gumzo-green to-gumzo-green/80 rounded-2xl p-8">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-semibold text-white mb-2">
                    Team Wellness Check
                  </h3>
                  <p className="text-white/80">
                    Send an anonymous pulse survey to understand how your team is doing.
                  </p>
                </div>
                <Button variant="outline" className="bg-white text-gumzo-green border-0 hover:bg-white/90">
                  Send Survey
                </Button>
              </div>
            </div>
          </div>

          {/* Sidebar - Team Overview */}
          <div className="space-y-6">
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <h3 className="font-display font-semibold text-foreground mb-4">
                Team Wellness
              </h3>
              
              <div className="space-y-4">
                {teamMembers.map((member, index) => (
                  <div 
                    key={member.name}
                    className="flex items-center gap-3"
                  >
                    <div className="w-10 h-10 rounded-full bg-gumzo-purple-light flex items-center justify-center text-sm font-semibold text-gumzo-purple">
                      {member.avatar}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-foreground truncate">{member.name}</p>
                      <p className="text-xs text-muted-foreground">{member.role}</p>
                    </div>
                    <div className={cn(
                      "text-sm font-bold px-2 py-1 rounded-md",
                      member.wellness >= 80 ? "bg-gumzo-green-light text-gumzo-green" :
                      member.wellness >= 60 ? "bg-gumzo-mustard-light text-gumzo-mustard" :
                      "bg-gumzo-orange-light text-gumzo-orange"
                    )}>
                      {member.wellness}%
                    </div>
                  </div>
                ))}
              </div>
              
              <Button className="w-full mt-4 bg-gumzo-purple-light text-gumzo-purple hover:bg-gumzo-purple-light/80">
                View All Team Members
              </Button>
            </div>

            {/* Support Resources */}
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <h3 className="font-display font-semibold text-foreground mb-3">
                Need Support?
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Connect with HR or mental health professionals for guidance.
              </p>
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <MessageCircle className="w-4 h-4 mr-2" />
                  Chat with HR
                </Button>
                <Button className="w-full justify-start bg-gumzo-purple-light text-gumzo-purple hover:bg-gumzo-purple-light/80">
                  <Heart className="w-4 h-4 mr-2" />
                  Get Guidance
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
