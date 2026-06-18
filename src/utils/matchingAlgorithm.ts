import type { Influencer, CampaignBrief, MatchBreakdown, ROIProjection, Platform, AlgorithmWeights } from '../types';

export const DEFAULT_WEIGHTS: AlgorithmWeights = {
  audienceFit: 30,
  engagementQuality: 25,
  categoryFit: 20,
  authenticity: 15,
  historicalPerformance: 10
};

// Benchmark engagement rates by platform and follower tier
export const getEngagementBenchmark = (platform: Platform, followers: number): number => {
  if (platform === 'TikTok') {
    if (followers < 10000) return 8.0;
    if (followers < 50000) return 6.0;
    if (followers < 250000) return 4.5;
    return 3.5;
  } else if (platform === 'YouTube') {
    if (followers < 10000) return 3.5;
    if (followers < 50000) return 2.5;
    if (followers < 250000) return 1.8;
    return 1.2;
  } else { // Instagram
    if (followers < 10000) return 5.0;
    if (followers < 50000) return 3.0;
    if (followers < 250000) return 2.0;
    return 1.5;
  }
};

// Cost model in USD base
export const calculateCostPerPostUSD = (influencer: Influencer): number => {
  let ratePerFollower = 0.012; // Instagram base: $12 per 1k followers
  if (influencer.platform === 'TikTok') {
    ratePerFollower = 0.009; // TikTok base: $9 per 1k followers
  } else if (influencer.platform === 'YouTube') {
    ratePerFollower = 0.022; // YouTube base: $22 per 1k followers
  }

  // Quality multiplier based on engagement and authenticity
  const benchmark = getEngagementBenchmark(influencer.platform, influencer.follower_count);
  const engagementFactor = Math.min(1.5, Math.max(0.7, influencer.engagement_rate / benchmark));
  const authenticityFactor = 0.5 + (influencer.authenticity_score / 100) * 0.5;

  const rawCost = influencer.follower_count * ratePerFollower * engagementFactor * authenticityFactor;
  
  // Format to nice rounded numbers
  if (rawCost < 100) return Math.round(rawCost / 5) * 5;
  if (rawCost < 1000) return Math.round(rawCost / 25) * 25;
  return Math.round(rawCost / 50) * 50;
};

// Dynamic currency and cost calculator
export const calculateCostPerPost = (influencer: Influencer, currency: 'INR' | 'USD' = 'USD'): number => {
  const usdCost = calculateCostPerPostUSD(influencer);
  if (currency === 'INR') {
    return Math.round(usdCost * 83); // 1 USD = 83 INR
  }
  return usdCost;
};

// Related categories mapping for category match score
export const RELATED_CATEGORIES: Record<string, string[]> = {
  skincare: ['beauty', 'cosmetics', 'wellness', 'lifestyle', 'fashion'],
  beauty: ['skincare', 'cosmetics', 'fashion', 'lifestyle'],
  tech: ['gaming', 'gadgets', 'software', 'ai', 'science', 'education'],
  gaming: ['tech', 'esports', 'entertainment', 'anime', 'gadgets'],
  fitness: ['wellness', 'sports', 'health', 'nutrition', 'gym', 'lifestyle'],
  wellness: ['fitness', 'health', 'nutrition', 'yoga', 'skincare', 'lifestyle'],
  travel: ['food', 'photography', 'lifestyle', 'adventure', 'vlog'],
  food: ['travel', 'lifestyle', 'cooking', 'baking', 'wellness'],
  fashion: ['beauty', 'lifestyle', 'luxury', 'modeling', 'skincare']
};

export const getCategoryBenchmarkConversionRate = (category: string): number => {
  const cat = category.toLowerCase();
  if (cat.includes('skincare') || cat.includes('beauty')) return 0.035;
  if (cat.includes('tech') || cat.includes('gadgets')) return 0.020;
  if (cat.includes('fitness') || cat.includes('gym')) return 0.030;
  if (cat.includes('travel')) return 0.025;
  if (cat.includes('fashion')) return 0.040;
  if (cat.includes('gaming')) return 0.018;
  return 0.022; // default 2.2%
};

export const calculateMatchScore = (
  influencer: Influencer,
  brief: CampaignBrief,
  customWeights: AlgorithmWeights = DEFAULT_WEIGHTS
): MatchBreakdown => {
  // 1. Audience Demographics Fit (Age, Gender, Geo)
  // Age split score
  const ageScore = brief.target_age_range.reduce(
    (sum, ageKey) => sum + (influencer.audience_age_range[ageKey] || 0),
    0
  );

  // Gender split score
  let genderScore = 100;
  if (brief.target_gender === 'Female') {
    genderScore = influencer.audience_gender_split.female;
  } else if (brief.target_gender === 'Male') {
    genderScore = influencer.audience_gender_split.male;
  }

  // Geography score: Check how close target geos are to influencer's top 3 geos
  let geoScore = 20; // baseline if no match
  if (brief.target_geo.length === 0) {
    geoScore = 100;
  } else {
    let maxGeoMatch = 20;
    for (const tGeo of brief.target_geo) {
      const index = influencer.audience_geo_top3.findIndex(
        g => g.toLowerCase() === tGeo.toLowerCase()
      );
      if (index === 0) maxGeoMatch = Math.max(maxGeoMatch, 100);
      else if (index === 1) maxGeoMatch = Math.max(maxGeoMatch, 80);
      else if (index === 2) maxGeoMatch = Math.max(maxGeoMatch, 60);
    }
    geoScore = maxGeoMatch;
  }

  // Language Fit Score (New!)
  let languageFit = 100;
  if (brief.target_languages && brief.target_languages.length > 0) {
    const matchedLanguages = brief.target_languages.filter(lang =>
      influencer.languages.some(l => l.toLowerCase() === lang.toLowerCase())
    );
    languageFit = Math.round((matchedLanguages.length / brief.target_languages.length) * 100);
  }

  // Combined Audience Fit Score (Age + Gender + Geo + Language)
  const audienceFit = Math.round((ageScore + genderScore + geoScore + languageFit) / 4);

  // 2. Engagement Quality (Normalized against platform + tier benchmark)
  const engBenchmark = getEngagementBenchmark(influencer.platform, influencer.follower_count);
  const engagementQuality = Math.min(
    100,
    Math.round((influencer.engagement_rate / engBenchmark) * 80)
  );

  // 3. Category/Content Fit
  let categoryFit = 20; // default baseline
  const briefCatLower = brief.category.toLowerCase();
  
  const hasExactCategory = influencer.category_tags.some(
    tag => tag.toLowerCase() === briefCatLower
  );

  if (hasExactCategory) {
    categoryFit = 100;
  } else {
    const related = RELATED_CATEGORIES[briefCatLower] || [];
    const hasRelatedCategory = influencer.category_tags.some(tag =>
      related.includes(tag.toLowerCase())
    );
    if (hasRelatedCategory) {
      categoryFit = 70;
    }
  }

  // 4. Authenticity Score
  const authenticity = influencer.authenticity_score;

  // 5. Historical Performance
  let historicalPerformance = 70; // default midpoint
  if (influencer.historical_campaigns && influencer.historical_campaigns.length > 0) {
    const totalRating = influencer.historical_campaigns.reduce(
      (sum, camp) => sum + camp.outcome_rating,
      0
    );
    historicalPerformance = Math.round(totalRating / influencer.historical_campaigns.length);
  }

  // Calculate customized match score (sum of weights = 100)
  const totalWeight = 
    customWeights.audienceFit +
    customWeights.engagementQuality +
    customWeights.categoryFit +
    customWeights.authenticity +
    customWeights.historicalPerformance;

  const normalizer = totalWeight > 0 ? totalWeight : 100;

  const rawWeightedScore = 
    (customWeights.audienceFit * audienceFit) +
    (customWeights.engagementQuality * engagementQuality) +
    (customWeights.categoryFit * categoryFit) +
    (customWeights.authenticity * authenticity) +
    (customWeights.historicalPerformance * historicalPerformance);

  const totalScore = Math.round(rawWeightedScore / normalizer);

  return {
    audienceFit,
    engagementQuality,
    categoryFit,
    authenticity,
    historicalPerformance,
    languageFit,
    totalScore
  };
};

export const calculateROI = (
  influencer: Influencer,
  brief: CampaignBrief,
  currency: 'INR' | 'USD' = 'USD'
): ROIProjection => {
  // Reach = follower_count * reachability_factor
  const baseReach = influencer.follower_count * influencer.reachability_factor;
  
  // Get cost in selected currency
  const costPerPost = calculateCostPerPost(influencer, currency);
  const budgetMultiplier = brief.budget / costPerPost;
  
  // Compute midpoint estimates
  const midReach = baseReach * budgetMultiplier;
  const midEngagement = midReach * (influencer.engagement_rate / 100);
  const conversionRate = getCategoryBenchmarkConversionRate(brief.category);
  const midConversions = midEngagement * conversionRate;

  // GST Calculation (18% in India for services)
  const gstAmount = Math.round(costPerPost * 0.18);
  const totalCostWithGst = costPerPost + gstAmount;

  return {
    estimatedReach: {
      low: Math.round(midReach * 0.85),
      mid: Math.round(midReach),
      high: Math.round(midReach * 1.15)
    },
    estimatedEngagement: {
      low: Math.round(midEngagement * 0.85),
      mid: Math.round(midEngagement),
      high: Math.round(midEngagement * 1.15)
    },
    estimatedConversions: {
      low: Math.round(midConversions * 0.85),
      mid: Math.round(midConversions),
      high: Math.round(midConversions * 1.15)
    },
    costPerPost,
    gstAmount,
    totalCostWithGst
  };
};

export const formatCurrency = (val: number, currency: 'INR' | 'USD'): string => {
  if (currency === 'INR') {
    return '₹' + val.toLocaleString('en-IN');
  }
  return '$' + val.toLocaleString('en-US');
};

export const formatFollowers = (count: number): string => {
  if (count >= 1000000) return (count / 1000000).toFixed(1).replace(/\.0$/, '') + 'M';
  if (count >= 1000) return (count / 1000).toFixed(1).replace(/\.0$/, '') + 'k';
  return count.toString();
};
