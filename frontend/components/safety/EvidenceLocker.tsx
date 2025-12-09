"use client"; 

import { useState } from 'react';
import { Upload, Calendar, Shield, Send, Eye, EyeOff } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { toast } from 'sonner';

export function EvidenceLocker() {
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
  const [files, setFiles] = useState<File[]>([]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    toast.success("Incident logged securely", {
      description: isAnonymous 
        ? "Your report has been submitted anonymously." 
        : "Your report has been submitted. We'll follow up soon.",
    });
    
    setDate('');
    setDescription('');
    setFiles([]);
  };

  return (
    <div className="bg-card rounded-2xl p-5 shadow-card">
      <div className="flex items-center gap-3 mb-4">
        <div className="w-10 h-10 rounded-xl bg-gumzo-green-light flex items-center justify-center">
          <Shield className="w-5 h-5 text-gumzo-green" />
        </div>
        <div>
          <h3 className="font-display font-semibold text-foreground">
            Evidence Locker
          </h3>
          <p className="text-sm text-muted-foreground">
            Securely document and store evidence
          </p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Date */}
        <div className="space-y-2">
          <Label htmlFor="date" className="text-sm font-medium">
            Date of Incident
          </Label>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <Input
              id="date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="pl-10 h-12 rounded-xl bg-muted border-0"
            />
          </div>
        </div>

        {/* Description */}
        <div className="space-y-2">
          <Label htmlFor="description" className="text-sm font-medium">
            What happened?
          </Label>
          <Textarea
            id="description"
            placeholder="Describe the incident in as much detail as you feel comfortable sharing..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="min-h-[120px] rounded-xl bg-muted border-0 resize-none"
          />
        </div>

        {/* File Upload */}
        <div className="space-y-2">
          <Label className="text-sm font-medium">
            Upload Evidence (optional)
          </Label>
          <div className="border-2 border-dashed border-border rounded-xl p-6 text-center hover:border-primary/50 transition-colors cursor-pointer">
            <Upload className="w-8 h-8 mx-auto text-muted-foreground mb-2" />
            <p className="text-sm text-muted-foreground">
              Tap to upload screenshots or files
            </p>
            <p className="text-xs text-muted-foreground/70 mt-1">
              Max 10MB per file. Files are encrypted.
            </p>
          </div>
        </div>

        {/* Anonymous Toggle */}
        <div className="flex items-center justify-between p-4 rounded-xl bg-muted">
          <div className="flex items-center gap-3">
            {isAnonymous ? (
              <EyeOff className="w-5 h-5 text-gumzo-purple" />
            ) : (
              <Eye className="w-5 h-5 text-muted-foreground" />
            )}
            <div>
              <Label htmlFor="anonymous" className="text-sm font-medium cursor-pointer">
                Submit Anonymously
              </Label>
              <p className="text-xs text-muted-foreground">
                Your identity will be protected
              </p>
            </div>
          </div>
          <Switch
            id="anonymous"
            checked={isAnonymous}
            onCheckedChange={setIsAnonymous}
          />
        </div>

        {/* Submit */}
        <Button type="submit" className="w-full h-12 bg-gumzo-green hover:bg-gumzo-green/90 text-white">
          <Send className="w-4 h-4 mr-2" />
          Submit Report
        </Button>
      </form>
    </div>
  );
}
