"use client";
import { useRouter } from 'next/navigation';
import { 
  ArrowLeft, 
  BarChart3, 
  Users, 
  FileText,
  Calendar,
  TrendingUp,
  TrendingDown,
  AlertCircle,
  CheckCircle,
  Truck,
  Bell,
  Settings,
  Search,
  Download,
  Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { hrStats } from '@/data/mockData';
import { cn } from '@/lib/utils';

export default function HRDashboard() {
  const router = useRouter();

  const maxStress = Math.max(...hrStats.departmentStress.map(d => d.level));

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
              <div className="w-10 h-10 rounded-xl bg-gumzo-green flex items-center justify-center">
                <BarChart3 className="w-5 h-5 text-white" />
              </div>
              <div>
                <h1 className="font-display text-xl font-bold text-foreground">
                  HR Analytics Dashboard
                </h1>
                <p className="text-sm text-muted-foreground">
                  Organizational wellness overview
                </p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <div className="relative hidden md:block">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="pl-10 w-64 bg-muted border-0"
              />
            </div>
            <Button variant="outline" size="sm" className="hidden md:flex">
              <Download className="w-4 h-4 mr-2" />
              Export Report
            </Button>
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
        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <FileText className="w-8 h-8 text-gumzo-orange" />
              <span className="text-xs bg-gumzo-orange-light text-gumzo-orange px-2 py-1 rounded-md font-medium">
                Active
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">{hrStats.anonymousReports}</p>
            <p className="text-sm text-muted-foreground mt-1">Anonymous Reports</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-gumzo-orange">
              <TrendingUp className="w-3 h-3" />
              <span>+5 this week</span>
            </div>
          </div>
          
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <CheckCircle className="w-8 h-8 text-gumzo-green" />
              <span className="text-xs bg-gumzo-green-light text-gumzo-green px-2 py-1 rounded-md font-medium">
                {Math.round((hrStats.resolvedIssues / hrStats.anonymousReports) * 100)}% Rate
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">{hrStats.resolvedIssues}</p>
            <p className="text-sm text-muted-foreground mt-1">Resolved Issues</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-gumzo-green">
              <TrendingUp className="w-3 h-3" />
              <span>+3 resolved this week</span>
            </div>
          </div>
          
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <Users className="w-8 h-8 text-gumzo-purple" />
              <span className="text-xs bg-gumzo-purple-light text-gumzo-purple px-2 py-1 rounded-md font-medium">
                Growing
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">{hrStats.activeTherapySessions}</p>
            <p className="text-sm text-muted-foreground mt-1">Active Therapy Sessions</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-gumzo-purple">
              <TrendingUp className="w-3 h-3" />
              <span>12% increase</span>
            </div>
          </div>
          
          <div className="bg-card rounded-2xl p-6 shadow-soft">
            <div className="flex items-center justify-between mb-4">
              <AlertCircle className="w-8 h-8 text-gumzo-mustard" />
              <span className={cn(
                "text-xs px-2 py-1 rounded-md font-medium",
                hrStats.burnoutLevel > 60 
                  ? "bg-destructive/10 text-destructive" 
                  : "bg-gumzo-green-light text-gumzo-green"
              )}>
                {hrStats.burnoutLevel > 60 ? 'High' : 'Normal'}
              </span>
            </div>
            <p className="text-3xl font-bold text-foreground">{hrStats.burnoutLevel}%</p>
            <p className="text-sm text-muted-foreground mt-1">Avg Burnout Level</p>
            <div className="flex items-center gap-1 mt-2 text-xs text-destructive">
              <TrendingUp className="w-3 h-3" />
              <span>Needs attention</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Burnout Heatmap by Department */}
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg font-semibold text-foreground flex items-center gap-2">
                  <BarChart3 className="w-5 h-5 text-gumzo-purple" />
                  Stress Levels by Department
                </h3>
                <Button variant="ghost" size="sm">
                  <Filter className="w-4 h-4 mr-2" />
                  Filter
                </Button>
              </div>
              
              <div className="space-y-4">
                {hrStats.departmentStress.map((dept, index) => (
                  <div 
                    key={dept.department}
                    className="animate-slide-up opacity-0"
                    style={{ animationDelay: `${index * 0.05}s`, animationFillMode: 'forwards' }}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium text-foreground">{dept.department}</span>
                      <span className={cn(
                        "text-sm font-bold px-2 py-0.5 rounded-md",
                        dept.level > 70 ? "bg-destructive/10 text-destructive" : 
                        dept.level > 50 ? "bg-gumzo-mustard-light text-gumzo-mustard" : 
                        "bg-gumzo-green-light text-gumzo-green"
                      )}>
                        {dept.level}%
                      </span>
                    </div>
                    <div className="h-3 bg-muted rounded-full overflow-hidden">
                      <div 
                        className={cn(
                          "h-full rounded-full transition-all duration-700",
                          dept.level > 70 ? "bg-destructive" : 
                          dept.level > 50 ? "bg-gumzo-mustard" : 
                          "bg-gumzo-green"
                        )}
                        style={{ width: `${(dept.level / 100) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Monthly Trends Chart */}
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-center justify-between mb-6">
                <h3 className="font-display text-lg font-semibold text-foreground">
                  Monthly Reporting Trends
                </h3>
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-3 h-3 rounded-sm bg-gumzo-orange" />
                    Reports
                  </span>
                  <span className="flex items-center gap-2 text-sm text-muted-foreground">
                    <span className="w-3 h-3 rounded-sm bg-gumzo-green" />
                    Resolved
                  </span>
                </div>
              </div>
              
              <div className="flex items-end justify-between gap-4 h-48">
                {hrStats.monthlyTrends.map((month, index) => (
                  <div 
                    key={month.month} 
                    className="flex-1 flex flex-col items-center gap-2"
                  >
                    <div className="w-full flex gap-2 items-end h-40">
                      <div 
                        className="flex-1 bg-gumzo-orange rounded-t-lg transition-all duration-700 hover:opacity-80"
                        style={{ height: `${(month.reports / 25) * 100}%` }}
                      />
                      <div 
                        className="flex-1 bg-gumzo-green rounded-t-lg transition-all duration-700 hover:opacity-80"
                        style={{ height: `${(month.resolved / 25) * 100}%` }}
                      />
                    </div>
                    <span className="text-sm font-medium text-muted-foreground">{month.month}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Mobile Unit Schedule */}
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gumzo-orange-light flex items-center justify-center">
                  <Truck className="w-5 h-5 text-gumzo-orange" />
                </div>
                <div>
                  <h3 className="font-display font-semibold text-foreground">
                    Mobile Unit
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Onsite therapy schedule
                  </p>
                </div>
              </div>
              
              <div className="grid grid-cols-7 gap-1 mb-3">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, i) => (
                  <span key={i} className="text-xs text-center text-muted-foreground font-medium">
                    {day}
                  </span>
                ))}
              </div>
              
              <div className="grid grid-cols-7 gap-1">
                {Array.from({ length: 28 }, (_, i) => {
                  const isScheduled = [2, 9, 16, 23].includes(i);
                  const isToday = i === 8;
                  return (
                    <div
                      key={i}
                      className={cn(
                        "aspect-square rounded-lg flex items-center justify-center text-xs font-medium transition-colors",
                        isScheduled 
                          ? "bg-gumzo-orange text-white" 
                          : isToday
                          ? "bg-gumzo-purple text-white"
                          : "bg-muted hover:bg-muted/80"
                      )}
                    >
                      {i + 1}
                    </div>
                  );
                })}
              </div>
              
              <div className="flex gap-2 mt-4 text-xs">
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-gumzo-orange" />
                  Therapy Day
                </span>
                <span className="flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-gumzo-purple" />
                  Today
                </span>
              </div>
              
              <Button className="w-full mt-4 bg-gumzo-orange hover:bg-gumzo-orange/90 text-white">
                <Calendar className="w-4 h-4 mr-2" />
                Manage Schedule
              </Button>
            </div>

            {/* Quick Actions */}
            <div className="bg-card rounded-2xl p-6 shadow-soft">
              <h3 className="font-display font-semibold text-foreground mb-4">
                Quick Actions
              </h3>
              
              <div className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  <FileText className="w-4 h-4 mr-2" />
                  View All Reports
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  <Users className="w-4 h-4 mr-2" />
                  Employee Directory
                </Button>
                <Button className="w-full justify-start bg-gumzo-green hover:bg-gumzo-green/90 text-white">
                  <Download className="w-4 h-4 mr-2" />
                  Export Analytics
                </Button>
              </div>
            </div>

            {/* Alert Card */}
            <div className="bg-gradient-to-br from-gumzo-mustard to-gumzo-orange rounded-2xl p-6">
              <AlertCircle className="w-8 h-8 text-white mb-3" />
              <h4 className="font-semibold text-white mb-2">
                Sales Dept Alert
              </h4>
              <p className="text-white/90 text-sm mb-4">
                Burnout levels at 78%. Consider scheduling wellness check-ins.
              </p>
              <Button variant="outline" size="sm" className="bg-white text-gumzo-orange border-0 hover:bg-white/90">
                Take Action
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
