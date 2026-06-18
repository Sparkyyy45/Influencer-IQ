import React, { useState } from 'react';
import type { Influencer, CampaignBrief, AlgorithmWeights } from '../types';
import { calculateMatchScore, calculateROI, calculateCostPerPost, getCategoryBenchmarkConversionRate, DEFAULT_WEIGHTS, formatFollowers, formatCurrency } from '../utils/matchingAlgorithm';
import { X, BarChart3, Sparkles, TrendingUp, AlertCircle } from 'lucide-react';

interface ComparisonDrawerProps {
  shortlisted: Influencer[];
  brief?: CampaignBrief;
  onRemove: (id: string) => void;
  onClear: () => void;
  currency: 'INR' | 'USD';
  customWeights?: AlgorithmWeights;
}

export const ComparisonDrawer: React.FC<ComparisonDrawerProps> = ({
  shortlisted,
  brief,
  onRemove,
  onClear,
  currency,
  customWeights = DEFAULT_WEIGHTS
}) => {
  const [isOpen, setIsOpen] = useState(false);

  if (shortlisted.length === 0) return null;

  // Calculate combined metrics
  const totalCost = shortlisted.reduce((sum, inf) => sum + calculateCostPerPost(inf, currency), 0);
  
  // Overlap factor: 1 creator = 1.0, 2 creators = 0.94, 3 = 0.89, 4 = 0.85, 5 = 0.82
  const getOverlapFactor = (count: number) => {
    return Math.max(0.75, 1 - (count - 1) * 0.05);
  };

  const calculateAggregateROI = () => {
    if (!brief) return null;
    
    let sumReach = 0;
    let sumEngagement = 0;
    
    shortlisted.forEach(inf => {
      const proj = calculateROI(inf, brief, currency);
      sumReach += proj.estimatedReach.mid;
      sumEngagement += proj.estimatedEngagement.mid;
    });

    const factor = getOverlapFactor(shortlisted.length);
    const aggReach = Math.round(sumReach * factor);
    const aggEngagement = Math.round(sumEngagement * factor);
    const conversionRate = getCategoryBenchmarkConversionRate(brief.category);
    const aggConversions = Math.round(aggEngagement * conversionRate);

    // Sum of GST
    const totalGst = Math.round(totalCost * 0.18);
    const totalWithTax = totalCost + totalGst;

    return {
      reach: {
        low: Math.round(aggReach * 0.85),
        mid: aggReach,
        high: Math.round(aggReach * 1.15)
      },
      engagement: {
        low: Math.round(aggEngagement * 0.85),
        mid: aggEngagement,
        high: Math.round(aggEngagement * 1.15)
      },
      conversions: {
        low: Math.round(aggConversions * 0.85),
        mid: aggConversions,
        high: Math.round(aggConversions * 1.15)
      },
      overlapPercent: Math.round((1 - factor) * 100),
      totalGst,
      totalWithTax
    };
  };

  const aggROI = calculateAggregateROI();

  return (
    <>
      {/* Bottom Summary Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-950/85 backdrop-blur-xl border-t border-white/10 px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4 shadow-2xl">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="flex h-3 w-3 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-primary"></span>
            </span>
            <span className="font-display font-bold text-slate-200">
              Shortlist ({shortlisted.length} of 5)
            </span>
          </div>

          <div className="flex -space-x-3">
            {shortlisted.map((inf) => (
              <img
                key={inf.id}
                src={inf.avatar}
                alt={inf.name}
                className="w-8 h-8 rounded-full object-cover ring-2 ring-slate-900"
              />
            ))}
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={onClear}
            className="text-xs text-slate-400 hover:text-white px-3 py-2 rounded-xl transition-all"
          >
            Clear All
          </button>
          
          <button
            onClick={() => setIsOpen(true)}
            className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-brand-primary/20 transition-all"
          >
            Compare & Forecast <BarChart3 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Full Comparison Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 md:p-8 overflow-y-auto animate-fadeIn">
          <div className="relative w-full max-w-6xl bg-card-dark rounded-3xl border border-border-dark shadow-2xl flex flex-col max-h-[90vh] overflow-hidden">
            {/* Header */}
            <div className="flex justify-between items-center px-6 py-4 border-b border-white/5 bg-slate-950/20">
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-brand-primary" />
                <h2 className="text-lg font-bold font-display text-white">Campaign Shortlist Comparison Matrix</h2>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              
              {/* Aggregated Forecast Box */}
              {aggROI && (
                <div className="glass-panel border-brand-primary/20 bg-brand-primary/5 rounded-2xl p-5 border relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none"></div>
                  
                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-4">
                    <h3 className="text-sm font-bold font-display text-white flex items-center gap-2">
                      <TrendingUp className="w-4 h-4 text-brand-primary" /> Combined Campaign Forecast (Adjusted)
                    </h3>
                    <span className="text-[10px] uppercase font-bold text-slate-400 bg-slate-900 border border-white/10 px-2 py-0.5 rounded flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5 text-brand-accent" /> {aggROI.overlapPercent}% Aud. Overlap Factor applied
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-slate-950/40 rounded-xl p-4 border border-white/5">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Projected Reach</span>
                      <div className="text-lg font-extrabold text-white mt-1">
                        {aggROI.reach.low.toLocaleString()} - {aggROI.reach.high.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-slate-950/40 rounded-xl p-4 border border-white/5">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Projected Engagements</span>
                      <div className="text-lg font-extrabold text-white mt-1">
                        {aggROI.engagement.low.toLocaleString()} - {aggROI.engagement.high.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-slate-950/40 rounded-xl p-4 border border-white/5">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Total Projected Conversions</span>
                      <div className="text-lg font-extrabold text-brand-accent mt-1">
                        {aggROI.conversions.low.toLocaleString()} - {aggROI.conversions.high.toLocaleString()}
                      </div>
                    </div>
                    <div className="bg-slate-950/40 rounded-xl p-4 border border-white/5">
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Agg. Spend + GST (18%)</span>
                      <div className="text-lg font-extrabold text-indigo-400 mt-1">
                        {formatCurrency(aggROI.totalWithTax, currency)}
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Matrix Table */}
              <div className="w-full overflow-x-auto border border-white/5 rounded-2xl bg-white/2 no-scrollbar">
                <table className="w-full border-collapse text-left min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-slate-900/50">
                      <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider">Metrics</th>
                      {shortlisted.map(inf => (
                        <th key={inf.id} className="p-4 border-l border-white/5">
                          <div className="flex items-center gap-3">
                            <img
                              src={inf.avatar}
                              alt={inf.name}
                              className="w-10 h-10 rounded-xl object-cover ring-2 ring-white/10"
                            />
                            <div>
                              <div className="text-sm font-bold text-white font-display">{inf.name}</div>
                              <div className="text-xs text-slate-400 font-mono">{inf.handle}</div>
                            </div>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs">
                    {/* Platform */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Platform</td>
                      {shortlisted.map(inf => (
                        <td key={inf.id} className="p-4 border-l border-white/5 font-mono text-slate-200">
                          {inf.platform}
                        </td>
                      ))}
                    </tr>
                    
                    {/* Match Score */}
                    {brief && (
                      <tr className="bg-brand-primary/5">
                        <td className="p-4 font-bold text-slate-300">Match Score</td>
                        {shortlisted.map(inf => {
                          const breakdown = calculateMatchScore(inf, brief, customWeights);
                          return (
                            <td key={inf.id} className="p-4 border-l border-white/5 font-extrabold text-brand-primary font-display text-sm">
                              {breakdown.totalScore} / 100
                            </td>
                          );
                        })}
                      </tr>
                    )}

                    {/* Followers */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Followers</td>
                      {shortlisted.map(inf => (
                        <td key={inf.id} className="p-4 border-l border-white/5 font-semibold text-slate-200">
                          {formatFollowers(inf.follower_count)}
                        </td>
                      ))}
                    </tr>

                    {/* Engagement Rate */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Engagement Rate</td>
                      {shortlisted.map(inf => (
                        <td key={inf.id} className="p-4 border-l border-white/5 text-slate-200">
                          {inf.engagement_rate}%
                        </td>
                      ))}
                    </tr>

                    {/* Authenticity */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Authenticity Score</td>
                      {shortlisted.map(inf => (
                        <td key={inf.id} className="p-4 border-l border-white/5">
                          <span className={`inline-block px-2 py-0.5 rounded text-xs font-semibold ${
                            inf.authenticity_score >= 85 ? 'bg-emerald-500/10 text-emerald-400' : 'bg-amber-500/10 text-amber-400'
                          }`}>
                            {inf.authenticity_score}%
                          </span>
                        </td>
                      ))}
                    </tr>

                    {/* Location */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Location</td>
                      {shortlisted.map(inf => (
                        <td key={inf.id} className="p-4 border-l border-white/5 text-slate-200 font-medium">
                          {inf.location_city}, {inf.location_state}
                        </td>
                      ))}
                    </tr>

                    {/* Languages */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Languages</td>
                      {shortlisted.map(inf => (
                        <td key={inf.id} className="p-4 border-l border-white/5 text-slate-200">
                          {inf.languages.join(', ')}
                        </td>
                      ))}
                    </tr>

                    {/* Est Cost */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Est. Cost (with GST)</td>
                      {shortlisted.map(inf => {
                        const baseCost = calculateCostPerPost(inf, currency);
                        const withTax = Math.round(baseCost * 1.18);
                        return (
                          <td key={inf.id} className="p-4 border-l border-white/5 font-bold text-indigo-300">
                            {formatCurrency(withTax, currency)}
                          </td>
                        );
                      })}
                    </tr>

                    {/* Actions Row */}
                    <tr>
                      <td className="p-4 font-bold text-slate-300">Actions</td>
                      {shortlisted.map(inf => (
                        <td key={inf.id} className="p-4 border-l border-white/5">
                          <button
                            onClick={() => onRemove(inf.id)}
                            className="text-xs text-rose-400 hover:text-rose-300 hover:underline flex items-center gap-1 font-semibold"
                          >
                            <X className="w-3.5 h-3.5" /> Remove
                          </button>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>

            </div>
          </div>
        </div>
      )}
    </>
  );
};
