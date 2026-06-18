import { describe, it, expect } from 'vitest';
import { calculateMatchScore, calculateROI, calculateCostPerPost } from './matchingAlgorithm';
import type { Influencer, CampaignBrief, AlgorithmWeights } from '../types';

const testInfluencer: Influencer = {
  id: 'inf_test',
  name: 'Test Creator',
  handle: '@test.creator',
  avatar: 'https://example.com/avatar.jpg',
  platform: 'Instagram',
  category_tags: ['skincare', 'beauty'],
  follower_count: 100000,
  engagement_rate: 4.0,
  audience_age_range: {
    '13-17': 10,
    '18-24': 50,
    '25-34': 30,
    '35-44': 7,
    '45+': 3
  },
  audience_gender_split: { female: 80, male: 18, other: 2 },
  audience_geo_top3: ['India', 'USA', 'UK'],
  authenticity_score: 85,
  historical_campaigns: [
    { category: 'skincare', outcome_rating: 90 },
    { category: 'beauty', outcome_rating: 80 }
  ],
  reachability_factor: 0.45,
  languages: ['Hindi', 'English'],
  location_state: 'Maharashtra',
  location_city: 'Mumbai'
};

const testBrief: CampaignBrief = {
  title: 'Test Skincare Campaign',
  category: 'Skincare',
  target_age_range: ['18-24', '25-34'],
  target_gender: 'Female',
  target_geo: ['India'],
  target_languages: ['Hindi', 'English'],
  platform_preference: 'Instagram',
  budget: 1500,
  campaign_goal: 'Engagement'
};

describe('InfluencerIQ Enterprise Algorithm', () => {
  it('should correctly calculate the cost per post and apply GST', () => {
    const costUsd = calculateCostPerPost(testInfluencer, 'USD');
    const costInr = calculateCostPerPost(testInfluencer, 'INR');
    
    expect(costUsd).toBeGreaterThan(0);
    expect(costInr).toBeCloseTo(costUsd * 83, 0);

    const roiInr = calculateROI(testInfluencer, testBrief, 'INR');
    expect(roiInr.gstAmount).toBeCloseTo(costInr * 0.18, 0);
    expect(roiInr.totalCostWithGst).toBe(roiInr.costPerPost + roiInr.gstAmount);
  });

  it('should calculate match score with custom weights', () => {
    const defaultBreakdown = calculateMatchScore(testInfluencer, testBrief);
    
    // Custom weights where Category Fit is 100% and others are 0
    const customWeights: AlgorithmWeights = {
      audienceFit: 0,
      engagementQuality: 0,
      categoryFit: 100,
      authenticity: 0,
      historicalPerformance: 0
    };

    const customBreakdown = calculateMatchScore(testInfluencer, testBrief, customWeights);
    expect(customBreakdown.totalScore).toBe(customBreakdown.categoryFit);
    expect(customBreakdown.totalScore).not.toBe(defaultBreakdown.totalScore);
  });

  it('should compute language fit score accurately', () => {
    const breakdown = calculateMatchScore(testInfluencer, testBrief);
    expect(breakdown.languageFit).toBe(100); // speaks Hindi and English, both targeted

    const multiLanguageBrief: CampaignBrief = {
      ...testBrief,
      target_languages: ['Hindi', 'English', 'Tamil'] // only 2 out of 3 match
    };
    const partBreakdown = calculateMatchScore(testInfluencer, multiLanguageBrief);
    expect(partBreakdown.languageFit).toBe(67); // Math.round(2/3 * 100)
  });
});
