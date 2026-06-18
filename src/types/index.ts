export type Platform = 'Instagram' | 'YouTube' | 'TikTok';

export interface AgeSplit {
  '13-17': number;
  '18-24': number;
  '25-34': number;
  '35-44': number;
  '45+': number;
}

export interface GenderSplit {
  female: number;
  male: number;
  other: number;
}

export interface HistoricalCampaign {
  category: string;
  outcome_rating: number; // 0 to 100 rating
}

export interface Brand {
  id: string;
  name: string;
  gstin: string;
  currency: 'INR' | 'USD';
  plan_tier: 'Standard' | 'Enterprise';
}

export interface Influencer {
  id: string;
  name: string;
  handle: string;
  avatar: string;
  platform: Platform; // Primary channel
  category_tags: string[];
  follower_count: number; // Combined or primary
  engagement_rate: number; // in %
  audience_age_range: AgeSplit;
  audience_gender_split: GenderSplit;
  audience_geo_top3: string[];
  authenticity_score: number; // 0 to 100
  historical_campaigns: HistoricalCampaign[];
  reachability_factor: number;
  languages: string[];
  location_state: string;
  location_city: string;
  contact_email?: string;
  contact_phone?: string;
}

export interface CampaignBrief {
  title: string;
  category: string;
  target_age_range: (keyof AgeSplit)[];
  target_gender: 'Female' | 'Male' | 'All';
  target_geo: string[]; // State/city or country
  target_languages: string[]; // e.g. ["Hindi", "Tamil"]
  platform_preference: Platform | 'All';
  budget: number;
  campaign_goal: 'Awareness' | 'Engagement' | 'Conversions';
  is_easy_mode?: boolean;
  easy_audience_desc?: string;
  easy_location_desc?: string;
}

export interface MatchBreakdown {
  audienceFit: number;
  engagementQuality: number;
  categoryFit: number;
  authenticity: number;
  historicalPerformance: number;
  languageFit: number;
  totalScore: number;
}

export interface ROIProjection {
  estimatedReach: { low: number; mid: number; high: number };
  estimatedEngagement: { low: number; mid: number; high: number };
  estimatedConversions: { low: number; mid: number; high: number };
  costPerPost: number;
  gstAmount: number;
  totalCostWithGst: number;
}

export interface ShortlistRecord {
  id: string;
  briefTitle: string;
  influencerId: string;
  status: 'Identified' | 'Contacted' | 'Negotiating' | 'Contracted' | 'Content_Approved' | 'Completed';
  assignedBudget: number;
  dateAdded: string;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  brandName: string;
  action: string;
  details: string;
}

export interface AlgorithmWeights {
  audienceFit: number;
  engagementQuality: number;
  categoryFit: number;
  authenticity: number;
  historicalPerformance: number;
}
