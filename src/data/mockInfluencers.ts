import type { Influencer, Platform, AgeSplit, GenderSplit, CampaignBrief, Brand } from '../types';

export const MOCK_BRANDS: Brand[] = [
  {
    id: 'brand_mamaearth',
    name: 'Mamaearth Products',
    gstin: '07AAAAA1111A1Z1',
    currency: 'INR',
    plan_tier: 'Enterprise'
  },
  {
    id: 'brand_tata',
    name: 'Tata Consumer Products',
    gstin: '27BBBBB2222B2Z2',
    currency: 'INR',
    plan_tier: 'Enterprise'
  },
  {
    id: 'brand_voxel',
    name: 'Voxel Tech global',
    gstin: '99GSTINEXEMPT11',
    currency: 'USD',
    plan_tier: 'Standard'
  }
];

// Seeded list of hand-curated creators for demo campaigns
const HAND_CURATED_CREATORS: Influencer[] = [
  {
    id: 'inf_1',
    name: 'Ria Sharma',
    handle: '@glow.with.ria',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&h=150&fit=crop',
    platform: 'Instagram',
    category_tags: ['skincare', 'beauty', 'lifestyle'],
    follower_count: 84200,
    engagement_rate: 4.3,
    audience_age_range: {
      '13-17': 10,
      '18-24': 45,
      '25-34': 30,
      '35-44': 10,
      '45+': 5
    },
    audience_gender_split: { female: 78, male: 20, other: 2 },
    audience_geo_top3: ['India', 'UAE', 'UK'],
    authenticity_score: 82,
    historical_campaigns: [
      { category: 'skincare', outcome_rating: 92 },
      { category: 'beauty', outcome_rating: 85 }
    ],
    reachability_factor: 0.42,
    languages: ['Hindi', 'English', 'Punjabi'],
    location_state: 'Maharashtra',
    location_city: 'Mumbai',
    contact_email: 'collabs.ria@gmail.com',
    contact_phone: '+91 98234-56789'
  },
  {
    id: 'inf_2',
    name: 'Sam Chen',
    handle: '@tech.reviews.sam',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop',
    platform: 'YouTube',
    category_tags: ['tech', 'gaming', 'gadgets'],
    follower_count: 345000,
    engagement_rate: 1.9,
    audience_age_range: {
      '13-17': 15,
      '18-24': 35,
      '25-34': 35,
      '35-44': 12,
      '45+': 3
    },
    audience_gender_split: { female: 18, male: 80, other: 2 },
    audience_geo_top3: ['USA', 'Canada', 'UK'],
    authenticity_score: 91,
    historical_campaigns: [
      { category: 'tech', outcome_rating: 88 },
      { category: 'gaming', outcome_rating: 74 }
    ],
    reachability_factor: 0.55,
    languages: ['English', 'Mandarin'],
    location_state: 'California',
    location_city: 'San Francisco',
    contact_email: 'sam.reviews@techmail.com',
    contact_phone: '+1 (415) 555-0192'
  },
  {
    id: 'inf_3',
    name: 'Chloe Shreds',
    handle: '@chloe.shreds',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&h=150&fit=crop',
    platform: 'TikTok',
    category_tags: ['fitness', 'wellness', 'nutrition'],
    follower_count: 520000,
    engagement_rate: 6.2,
    audience_age_range: {
      '13-17': 25,
      '18-24': 40,
      '25-34': 20,
      '35-44': 10,
      '45+': 5
    },
    audience_gender_split: { female: 65, male: 32, other: 3 },
    audience_geo_top3: ['USA', 'Australia', 'UK'],
    authenticity_score: 87,
    historical_campaigns: [
      { category: 'fitness', outcome_rating: 90 },
      { category: 'wellness', outcome_rating: 82 }
    ],
    reachability_factor: 0.48,
    languages: ['English'],
    location_state: 'New South Wales',
    location_city: 'Sydney',
    contact_email: 'chloe.fitness@chloeshreds.com',
    contact_phone: '+61 2 5550 1782'
  },
  {
    id: 'inf_4',
    name: 'Aarav Patel',
    handle: '@aarav.travels',
    avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&h=150&fit=crop',
    platform: 'Instagram',
    category_tags: ['travel', 'photography', 'food'],
    follower_count: 124000,
    engagement_rate: 3.1,
    audience_age_range: {
      '13-17': 8,
      '18-24': 32,
      '25-34': 42,
      '35-44': 14,
      '45+': 4
    },
    audience_gender_split: { female: 52, male: 45, other: 3 },
    audience_geo_top3: ['India', 'Singapore', 'UAE'],
    authenticity_score: 95,
    historical_campaigns: [
      { category: 'travel', outcome_rating: 94 },
      { category: 'food', outcome_rating: 80 }
    ],
    reachability_factor: 0.41,
    languages: ['Hindi', 'English', 'Gujarati'],
    location_state: 'Gujarat',
    location_city: 'Ahmedabad',
    contact_email: 'aarav.patel@travels.in',
    contact_phone: '+91 91122-33445'
  },
  {
    id: 'inf_5',
    name: 'Elena Rostova',
    handle: '@elena.fashion.stylist',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=150&h=150&fit=crop',
    platform: 'Instagram',
    category_tags: ['fashion', 'beauty', 'lifestyle'],
    follower_count: 28000,
    engagement_rate: 5.4,
    audience_age_range: {
      '13-17': 12,
      '18-24': 50,
      '25-34': 25,
      '35-44': 10,
      '45+': 3
    },
    audience_gender_split: { female: 88, male: 10, other: 2 },
    audience_geo_top3: ['USA', 'Germany', 'France'],
    authenticity_score: 79,
    historical_campaigns: [
      { category: 'fashion', outcome_rating: 86 }
    ],
    reachability_factor: 0.45,
    languages: ['German', 'English', 'Russian'],
    location_state: 'Bavaria',
    location_city: 'Munich',
    contact_email: 'elena.rostova@fashionagency.de',
    contact_phone: '+49 89 2019 1234'
  }
];

const FIRST_NAMES = [
  'Emma', 'Liam', 'Olivia', 'Noah', 'Ava', 'Oliver', 'Sophia', 'Elijah', 'Isabella', 'James',
  'Mia', 'Benjamin', 'Charlotte', 'Lucas', 'Amelia', 'Alexander', 'Harper', 'Mason', 'Evelyn', 'Michael',
  'Daniel', 'Jessica', 'David', 'Sarah', 'Karan', 'Priya', 'Yuki', 'Kenji', 'Fatima', 'Zayd',
  'Emily', 'Ryan', 'Ashley', 'Brandon', 'Nicole', 'Tyler', 'Megan', 'Kyle', 'Rachel', 'Justin'
];

const LAST_NAMES = [
  'Smith', 'Johnson', 'Williams', 'Brown', 'Jones', 'Miller', 'Davis', 'Garcia', 'Rodriguez', 'Wilson',
  'Martinez', 'Anderson', 'Taylor', 'Thomas', 'Hernandez', 'Moore', 'Martin', 'Jackson', 'Thompson', 'White',
  'Sharma', 'Patel', 'Kumar', 'Sato', 'Tanaka', 'Al-Mansoori', 'Haddad', 'Nakamura', 'Gupta', 'Singh',
  'Lee', 'Kim', 'Park', 'Wang', 'Zhang', 'Chen', 'Nguyen', 'Tran', 'Rossi', 'Silva'
];

const PLATFORMS: Platform[] = ['Instagram', 'TikTok', 'YouTube'];

const CATEGORY_GROUPS = [
  ['skincare', 'beauty', 'lifestyle'],
  ['tech', 'gadgets', 'software'],
  ['fitness', 'wellness', 'nutrition'],
  ['travel', 'photography', 'lifestyle'],
  ['fashion', 'beauty', 'lifestyle'],
  ['gaming', 'tech', 'esports'],
  ['food', 'cooking', 'travel']
];

const GEOS = [
  ['USA', 'Canada', 'UK'],
  ['India', 'UAE', 'Singapore'],
  ['UK', 'Germany', 'France'],
  ['Australia', 'USA', 'New Zealand'],
  ['Japan', 'Singapore', 'USA'],
  ['Brazil', 'Portugal', 'USA'],
  ['India', 'UK', 'USA']
];

const LANGUAGES = [
  ['English'],
  ['Hindi', 'English'],
  ['Hindi', 'English', 'Punjabi'],
  ['Tamil', 'English'],
  ['Telugu', 'English'],
  ['Kannada', 'English'],
  ['Bengali', 'Hindi'],
  ['Spanish', 'English'],
  ['German', 'English'],
  ['Japanese', 'English']
];

const INDIAN_LOCATIONS = [
  { state: 'Maharashtra', city: 'Mumbai' },
  { state: 'Delhi NCR', city: 'New Delhi' },
  { state: 'Karnataka', city: 'Bangalore' },
  { state: 'Tamil Nadu', city: 'Chennai' },
  { state: 'Telangana', city: 'Hyderabad' },
  { state: 'West Bengal', city: 'Kolkata' },
  { state: 'Gujarat', city: 'Ahmedabad' }
];

const GLOBAL_LOCATIONS = [
  { state: 'New York', city: 'New York City' },
  { state: 'California', city: 'Los Angeles' },
  { state: 'London', city: 'London' },
  { state: 'Ontario', city: 'Toronto' },
  { state: 'Tokyo', city: 'Shibuya' },
  { state: 'New South Wales', city: 'Sydney' }
];

const randomRange = (min: number, max: number): number => {
  return Math.random() * (max - min) + min;
};

const randomPick = <T>(arr: T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};

const generateMockInfluencers = (count: number): Influencer[] => {
  const result: Influencer[] = [...HAND_CURATED_CREATORS];
  
  for (let i = HAND_CURATED_CREATORS.length + 1; i <= count; i++) {
    const firstName = randomPick(FIRST_NAMES);
    const lastName = randomPick(LAST_NAMES);
    const platform = randomPick(PLATFORMS);
    
    let followerCount = 0;
    const tierRoll = Math.random();
    if (tierRoll < 0.35) {
      followerCount = Math.round(randomRange(1500, 9900));
    } else if (tierRoll < 0.70) {
      followerCount = Math.round(randomRange(10000, 49000));
    } else if (tierRoll < 0.92) {
      followerCount = Math.round(randomRange(50000, 245000));
    } else {
      followerCount = Math.round(randomRange(250000, 1200000));
    }

    let baseEngagement = 3.5;
    if (followerCount < 10000) baseEngagement = randomRange(4.5, 8.5);
    else if (followerCount < 50000) baseEngagement = randomRange(2.5, 5.0);
    else if (followerCount < 250000) baseEngagement = randomRange(1.5, 3.5);
    else baseEngagement = randomRange(0.8, 2.2);

    if (platform === 'TikTok') baseEngagement *= 1.3;
    if (platform === 'YouTube') baseEngagement *= 0.7;

    const engagementRate = parseFloat(baseEngagement.toFixed(1));

    const ageRoll = Math.random();
    let audienceAgeRange: AgeSplit;
    if (ageRoll < 0.4) {
      audienceAgeRange = { '13-17': 30, '18-24': 45, '25-34': 18, '35-44': 5, '45+': 2 };
    } else if (ageRoll < 0.8) {
      audienceAgeRange = { '13-17': 10, '18-24': 40, '25-34': 35, '35-44': 12, '45+': 3 };
    } else {
      audienceAgeRange = { '13-17': 5, '18-24': 25, '25-34': 40, '35-44': 20, '45+': 10 };
    }

    const genderRoll = Math.random();
    let audienceGenderSplit: GenderSplit;
    if (genderRoll < 0.35) {
      audienceGenderSplit = { female: Math.round(randomRange(70, 90)), male: 0, other: 0 };
    } else if (genderRoll < 0.7) {
      audienceGenderSplit = { female: 0, male: Math.round(randomRange(70, 90)), other: 0 };
    } else {
      audienceGenderSplit = { female: Math.round(randomRange(40, 55)), male: 0, other: 0 };
    }
    audienceGenderSplit.male = audienceGenderSplit.male || Math.round(randomRange(10, 30));
    audienceGenderSplit.other = 100 - audienceGenderSplit.female - audienceGenderSplit.male;
    if (audienceGenderSplit.other < 0) {
      audienceGenderSplit.female += audienceGenderSplit.other;
      audienceGenderSplit.other = 0;
    }

    const categoryTags = randomPick(CATEGORY_GROUPS);
    const audienceGeoTop3 = randomPick(GEOS);
    const authenticityScore = Math.round(randomRange(65, 98));
    
    let reachFactor = 0.45;
    if (platform === 'Instagram') reachFactor = randomRange(0.35, 0.48);
    else if (platform === 'TikTok') reachFactor = randomRange(0.40, 0.55);
    else if (platform === 'YouTube') reachFactor = randomRange(0.48, 0.65);
    const reachabilityFactor = parseFloat(reachFactor.toFixed(2));

    const historicalCampaigns = [];
    const campaignCount = Math.floor(randomRange(1, 4));
    for (let c = 0; c < campaignCount; c++) {
      historicalCampaigns.push({
        category: randomPick(categoryTags),
        outcome_rating: Math.round(randomRange(60, 96))
      });
    }

    const isFemale = audienceGenderSplit.female > audienceGenderSplit.male;
    const photoId = isFemale 
      ? randomPick(['1494790108377-be9c29b29330', '1534528741775-53994a69daeb', '1524504388940-b1c1722653e1', '1544005313-94ddf0286df2', '1517841905240-472988babdf9'])
      : randomPick(['1507003211169-0a1dd7228f2d', '1506794778202-cad84cf45f1d', '1500648767791-00dcc994a43e', '1539571696357-5a69c17a67c6', '1492562080023-ab3db95bfbce']);
    const avatar = `https://images.unsplash.com/photo-${photoId}?w=150&h=150&fit=crop`;

    const handle = `@${firstName.toLowerCase()}.${categoryTags[0]}.${Math.floor(randomRange(10, 99))}`;
    
    // Pick locations based on audience top geography
    const isIndia = audienceGeoTop3.includes('India');
    const location = isIndia ? randomPick(INDIAN_LOCATIONS) : randomPick(GLOBAL_LOCATIONS);
    const languages = isIndia ? randomPick(LANGUAGES.slice(1, 7)) : randomPick([LANGUAGES[0], LANGUAGES[7], LANGUAGES[8]]);

    result.push({
      id: `inf_${i}`,
      name: `${firstName} ${lastName}`,
      handle,
      avatar,
      platform,
      category_tags: categoryTags,
      follower_count: followerCount,
      engagement_rate: engagementRate,
      audience_age_range: audienceAgeRange,
      audience_gender_split: audienceGenderSplit,
      audience_geo_top3: audienceGeoTop3,
      authenticity_score: authenticityScore,
      historical_campaigns: historicalCampaigns,
      reachability_factor: reachabilityFactor,
      languages,
      location_state: location.state,
      location_city: location.city,
      contact_email: `${firstName.toLowerCase()}.${lastName.toLowerCase()}@creatorco.com`,
      contact_phone: isIndia ? `+91 9${Math.floor(randomRange(10000, 99999))}-${Math.floor(randomRange(10000, 99999))}` : `+1 (555) ${Math.floor(randomRange(100, 999))}-${Math.floor(randomRange(1000, 9999))}`
    });
  }

  return result;
};

export const MOCK_INFLUENCERS = generateMockInfluencers(150);

// High-fidelity pre-set briefs for demo loading
export const DEMO_BRIEFS: CampaignBrief[] = [
  {
    title: 'Glow Skin Summer launch',
    category: 'Skincare',
    target_age_range: ['18-24', '25-34'],
    target_gender: 'Female',
    target_geo: ['Maharashtra', 'Karnataka'],
    target_languages: ['Hindi', 'English'],
    platform_preference: 'Instagram',
    budget: 120000, // INR ₹
    campaign_goal: 'Engagement'
  },
  {
    title: 'Voxel PC Gaming Rig Review',
    category: 'Gaming',
    target_age_range: ['13-17', '18-24'],
    target_gender: 'Male',
    target_geo: ['New York', 'California'],
    target_languages: ['English'],
    platform_preference: 'YouTube',
    budget: 5000, // USD $
    campaign_goal: 'Conversions'
  },
  {
    title: 'Urban Activewear Campaign',
    category: 'Fitness',
    target_age_range: ['18-24', '25-34'],
    target_gender: 'All',
    target_geo: ['Tamil Nadu', 'Delhi NCR'],
    target_languages: ['Tamil', 'English'],
    platform_preference: 'TikTok',
    budget: 250000, // INR ₹
    campaign_goal: 'Awareness'
  }
];
