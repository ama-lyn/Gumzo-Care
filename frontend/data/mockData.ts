export interface Therapist {
  id: string;
  name: string;
  specialty: string;
  location: string;
  imageUrl: string;
  languages: string[];
  isMobileUnit: boolean;
  bio: string;
  rating: number;
  availability: string;
}

export interface Resource {
  id: string;
  title: string;
  description: string;
  category: 'mental-health' | 'digital-safety' | 'tfgbv' | 'self-care';
  readTime: string;
  icon: string;
}

export interface SurvivorStory {
  id: string;
  quote: string;
  author: string;
  location: string;
}

export interface SupportGroup {
  id: string;
  title: string;
  date: string;
  time: string;
  facilitator: string;
  participants: number;
  maxParticipants: number;
  category: string;
}

export interface HRStats {
  burnoutLevel: number;
  anonymousReports: number;
  resolvedIssues: number;
  activeTherapySessions: number;
  departmentStress: { department: string; level: number }[];
  monthlyTrends: { month: string; reports: number; resolved: number }[];
}

export const therapists: Therapist[] = [
  {
    id: '1',
    name: 'Dr. Amara Okonkwo',
    specialty: 'Trauma & PTSD',
    location: 'Nairobi, Kenya',
    imageUrl: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=150&h=150&fit=crop&crop=face',
    languages: ['English', 'Swahili'],
    isMobileUnit: true,
    bio: 'Specialized in trauma-informed care with 12 years of experience helping survivors heal.',
    rating: 4.9,
    availability: 'Available this week',
  },
  {
    id: '2',
    name: 'Dr. Kwame Mensah',
    specialty: 'Workplace Burnout',
    location: 'Accra, Ghana',
    imageUrl: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=150&h=150&fit=crop&crop=face',
    languages: ['English', 'French', 'Twi'],
    isMobileUnit: false,
    bio: 'Expert in occupational stress and burnout recovery strategies.',
    rating: 4.8,
    availability: 'Next available: Tomorrow',
  },
  {
    id: '3',
    name: 'Dr. Fatima Abdi',
    specialty: 'Anxiety & Depression',
    location: 'Addis Ababa, Ethiopia',
    imageUrl: 'https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=150&h=150&fit=crop&crop=face',
    languages: ['English', 'Amharic', 'Arabic'],
    isMobileUnit: true,
    bio: 'Compassionate approach to mental wellness with focus on holistic healing.',
    rating: 4.9,
    availability: 'Available today',
  },
  {
    id: '4',
    name: 'Dr. Thabo Molefe',
    specialty: 'Gender-Based Violence',
    location: 'Johannesburg, South Africa',
    imageUrl: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=150&h=150&fit=crop&crop=face',
    languages: ['English', 'Zulu', 'Afrikaans'],
    isMobileUnit: false,
    bio: 'Dedicated to supporting survivors of GBV with culturally sensitive care.',
    rating: 4.7,
    availability: 'Available this week',
  },
  {
    id: '5',
    name: 'Dr. Ngozi Eze',
    specialty: 'Digital Trauma',
    location: 'Lagos, Nigeria',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=150&h=150&fit=crop&crop=face',
    languages: ['English', 'Yoruba', 'Igbo'],
    isMobileUnit: true,
    bio: 'Pioneering therapist in cyber harassment and online abuse recovery.',
    rating: 4.8,
    availability: 'Available today',
  },
  {
    id: '6',
    name: 'Dr. Hassan Diallo',
    specialty: 'Relationship Counseling',
    location: 'Dakar, Senegal',
    imageUrl: 'https://images.unsplash.com/photo-1537368910025-700350fe46c7?w=150&h=150&fit=crop&crop=face',
    languages: ['English', 'French', 'Wolof'],
    isMobileUnit: false,
    bio: 'Helping individuals and couples build healthier relationships.',
    rating: 4.6,
    availability: 'Next available: Friday',
  },
];

export const resources: Resource[] = [
  {
    id: '1',
    title: 'Understanding Workplace Trauma',
    description: 'Learn to recognize signs of trauma and begin your healing journey.',
    category: 'mental-health',
    readTime: '5 min read',
    icon: 'brain',
  },
  {
    id: '2',
    title: 'Securing Your Social Media',
    description: 'Step-by-step guide to protecting your online presence.',
    category: 'digital-safety',
    readTime: '8 min read',
    icon: 'shield',
  },
  {
    id: '3',
    title: 'Recognizing Digital Abuse',
    description: 'Identify the warning signs of technology-facilitated violence.',
    category: 'tfgbv',
    readTime: '6 min read',
    icon: 'alert-triangle',
  },
  {
    id: '4',
    title: 'Daily Mindfulness Practice',
    description: 'Simple techniques to center yourself during stressful moments.',
    category: 'self-care',
    readTime: '4 min read',
    icon: 'heart',
  },
  {
    id: '5',
    title: 'Building Your Support Network',
    description: 'How to identify and lean on trusted allies in difficult times.',
    category: 'mental-health',
    readTime: '7 min read',
    icon: 'users',
  },
  {
    id: '6',
    title: 'Legal Rights for Survivors',
    description: 'Know your rights and the resources available to you.',
    category: 'tfgbv',
    readTime: '10 min read',
    icon: 'scale',
  },
];

export const survivorStories: SurvivorStory[] = [
  {
    id: '1',
    quote: "Finding Gumzo Care was a turning point. I finally felt heard and supported in a safe space.",
    author: 'Anonymous',
    location: 'Kenya',
  },
  {
    id: '2',
    quote: "The therapists here understand our culture. Healing feels possible now.",
    author: 'M.T.',
    location: 'Nigeria',
  },
  {
    id: '3',
    quote: "I was afraid to speak up at work, but the anonymous reporting gave me courage.",
    author: 'Anonymous',
    location: 'South Africa',
  },
  {
    id: '4',
    quote: "The survivor circles showed me I'm not alone. We lift each other up.",
    author: 'Grace',
    location: 'Ghana',
  },
];

export const supportGroups: SupportGroup[] = [
  {
    id: '1',
    title: 'Healing After Harassment',
    date: '2024-01-15',
    time: '18:00 EAT',
    facilitator: 'Dr. Amara Okonkwo',
    participants: 8,
    maxParticipants: 12,
    category: 'Cyber Harassment',
  },
  {
    id: '2',
    title: 'Workplace Anxiety Support',
    date: '2024-01-17',
    time: '19:00 EAT',
    facilitator: 'Dr. Kwame Mensah',
    participants: 6,
    maxParticipants: 10,
    category: 'Mental Health',
  },
  {
    id: '3',
    title: 'Rebuilding Confidence',
    date: '2024-01-19',
    time: '17:30 EAT',
    facilitator: 'Dr. Fatima Abdi',
    participants: 10,
    maxParticipants: 15,
    category: 'Recovery',
  },
  {
    id: '4',
    title: 'Digital Safety Workshop',
    date: '2024-01-22',
    time: '16:00 EAT',
    facilitator: 'Dr. Ngozi Eze',
    participants: 4,
    maxParticipants: 20,
    category: 'Digital Safety',
  },
];

export const hrStats: HRStats = {
  burnoutLevel: 68,
  anonymousReports: 23,
  resolvedIssues: 18,
  activeTherapySessions: 45,
  departmentStress: [
    { department: 'Sales', level: 78 },
    { department: 'Engineering', level: 65 },
    { department: 'Marketing', level: 55 },
    { department: 'HR', level: 42 },
    { department: 'Operations', level: 71 },
    { department: 'Finance', level: 58 },
  ],
  monthlyTrends: [
    { month: 'Sep', reports: 12, resolved: 10 },
    { month: 'Oct', reports: 18, resolved: 15 },
    { month: 'Nov', reports: 21, resolved: 17 },
    { month: 'Dec', reports: 15, resolved: 14 },
    { month: 'Jan', reports: 23, resolved: 18 },
  ],
};

export const dailyQuotes = [
  "Your healing is a journey, not a destination. Be patient with yourself.",
  "You are stronger than you know, braver than you believe.",
  "Every step forward, no matter how small, is progress.",
  "Your story isn't over yet. There's still so much beauty to come.",
  "It's okay to ask for help. That's strength, not weakness.",
  "You deserve peace, safety, and happiness.",
  "Healing takes time, and that's perfectly okay.",
];

export const securityChecklist = [
  {
    id: '1',
    title: 'Enable Two-Factor Authentication',
    description: 'Add an extra layer of security to your accounts with 2FA.',
    completed: false,
  },
  {
    id: '2',
    title: 'Review Privacy Settings',
    description: 'Check who can see your posts and personal information.',
    completed: false,
  },
  {
    id: '3',
    title: 'Update Passwords',
    description: 'Use strong, unique passwords for each account.',
    completed: false,
  },
  {
    id: '4',
    title: 'Check Active Sessions',
    description: "Log out of devices you don't recognize.",
    completed: false,
  },
  {
    id: '5',
    title: 'Review App Permissions',
    description: 'Remove access for apps you no longer use.',
    completed: false,
  },
];

export const selfCareTools = [
  {
    id: '1',
    title: 'Breathing Exercises',
    description: 'Calm your mind with guided breathing',
    icon: 'wind',
    duration: '3-5 min',
  },
  {
    id: '2',
    title: 'Journaling Prompts',
    description: 'Express your thoughts safely',
    icon: 'book-open',
    duration: '10-15 min',
  },
  {
    id: '3',
    title: 'Body Scan Meditation',
    description: 'Release tension from your body',
    icon: 'scan',
    duration: '8 min',
  },
  {
    id: '4',
    title: 'Grounding Techniques',
    description: '5-4-3-2-1 sensory exercise',
    icon: 'anchor',
    duration: '5 min',
  },
  {
    id: '5',
    title: 'Sleep Stories',
    description: 'Calming narratives for restful sleep',
    icon: 'moon',
    duration: '15-20 min',
  },
];

export const safetyIssues = [
  { id: '1', title: 'Cyber Harassment', icon: 'message-circle-warning', color: 'purple' },
  { id: '2', title: 'Blackmail', icon: 'lock', color: 'orange' },
  { id: '3', title: 'Image Misuse', icon: 'image-off', color: 'green' },
  { id: '4', title: 'Hacking', icon: 'shield-alert', color: 'mustard' },
  { id: '5', title: 'Stalking', icon: 'eye-off', color: 'purple' },
  { id: '6', title: 'Doxxing', icon: 'user-x', color: 'orange' },
];
