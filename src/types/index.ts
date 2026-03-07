export interface User {
  id: string;
  name: string;
  username: string;
  avatar: string;
  country: string;
  countryFlag: string;
  bio: string;
  languages: string[];
  cookingLevel: 'beginner' | 'intermediate' | 'advanced' | 'professional';
  role: 'learner' | 'host' | 'both' | 'admin';
  sessionsHosted: number;
  rating: number;
  followers: number;
  cuisines: string[];
  isVerified: boolean;
  badges: string[];
  cookTags?: string[];
  presentedCuisines?: string[];
  spotlightSessionTopics?: string[];
  spotlightRecipeNames?: string[];
  isDiscoverableCook?: boolean;
}

export interface Ingredient {
  name: string;
  amount: string;
  unit?: string;
  notes?: string;
  optional?: boolean;
}

export interface RecipeStep {
  order: number;
  title: string;
  description: string;
  imageUrl?: string;
  duration?: number; // minutes
  tip?: string;
}

export interface Session {
  id: string;
  hostId: string;
  host: User;
  title: string;
  description: string;
  coverImage: string;
  dishName: string;
  cultureOrigin: string;
  cultureFlag: string;
  cultureName: string;
  cuisineTags: string[];
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  scheduledAt: Date;
  durationMinutes: number;
  maxParticipants: number;
  currentParticipants: number;
  status: 'draft' | 'scheduled' | 'live' | 'ended' | 'cancelled';
  recordingUrl?: string;
  ingredients: Ingredient[];
  kitchenTools: string[];
  isFeatured: boolean;
  isTrending: boolean;
  weeklyChallenge: boolean;
}

export interface Recipe {
  id: string;
  authorId: string;
  author: User;
  sessionId?: string;
  name: string;
  description: string;
  story: string;
  coverImage: string;
  cultureOrigin: string;
  cultureFlag: string;
  tags: string[];
  prepTimeMin: number;
  cookTimeMin: number;
  servings: number;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  rating: number;
  savedCount: number;
  ingredients: { name: string; amount: string; notes?: string }[];
  steps: RecipeStep[];
}

export interface Message {
  id: string;
  senderId: string;
  sender?: User;
  recipientId?: string;
  sessionId?: string;
  body: string;
  type: 'text' | 'emoji' | 'system';
  createdAt: Date;
}

export interface Notification {
  id: string;
  type: 'session_starting' | 'new_follower' | 'message' | 'session_reminder' | 'challenge';
  title: string;
  body: string;
  avatarUrl?: string;
  createdAt: Date;
  isRead: boolean;
  actionUrl?: string;
}

export interface CountryInfo {
  code: string;
  name: string;
  flag: string;
  cuisine: string;
}

export interface ChallengeGalleryItem {
  id: string;
  title: string;
  note: string;
  image: string;
}

export interface ChallengeOutcomeTag {
  label: string;
  type: 'occasion' | 'style' | 'cuisine' | 'difficulty' | 'diet';
}

export interface WeeklyChallenge {
  week: number;
  country: string;
  flag: string;
  dish: string;
  description: string;
  participants: number;
  endDate: Date;
  timeToMakeMinutes: number;
  difficulty: SkillLevel;
  servings: string;
  story: string;
  instructions: string[];
  motivation: string[];
  submissionChecklist: string[];
  judgingCriteria: string[];
  tags: ChallengeOutcomeTag[];
  gallery: ChallengeGalleryItem[];
}

export interface CuisineDish {
  id: string;
  cuisineCode: string;
  name: string;
  subtitle: string;
  images: string[];
  story: string;
  funFacts: string[];
  prepTimeMin: number;
  cookTimeMin: number;
  servings: number;
  skillLevel: SkillLevel;
  ingredients: { name: string; amount: string; notes?: string }[];
  steps: RecipeStep[];
}

export type SkillLevel = 'beginner' | 'intermediate' | 'advanced';
export type SessionStatus = 'scheduled' | 'live' | 'ended';
export type UserRole = 'learner' | 'host' | 'both';

export interface CreateSessionInput {
  title: string;
  description: string;
  dishName: string;
  cultureOrigin: string;
  cultureFlag: string;
  cultureName: string;
  skillLevel: 'beginner' | 'intermediate' | 'advanced';
  language: string;
  maxParticipants: number;
  scheduledAt: Date;
  durationMinutes: number;
  ingredients: Ingredient[];
  kitchenTools: string[];
  coverImage?: string;
  cuisineTags?: string[];
  isFeatured?: boolean;
  isTrending?: boolean;
  weeklyChallenge?: boolean;
}
