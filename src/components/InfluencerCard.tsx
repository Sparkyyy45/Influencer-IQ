import React from 'react';
import type { Influencer, MatchBreakdown } from '../types';
import { calculateCostPerPost, formatFollowers, formatCurrency } from '../utils/matchingAlgorithm';
import { Star, ShieldAlert, ShieldCheck, Video, Instagram, Youtube, MapPin } from 'lucide-react';

interface InfluencerCardProps {
  influencer: Influencer;
  matchBreakdown?: MatchBreakdown;
  isShortlisted: boolean;
  onToggleShortlist: () => void;
  onViewInsights: () => void;
  currency: 'INR' | 'USD';
  isEasyMode?: boolean;
}

export const InfluencerCard: React.FC<InfluencerCardProps> = ({
  influencer,
  matchBreakdown,
  isShortlisted,
  onViewInsights,
  onToggleShortlist,
  currency,
  isEasyMode = false
}) => {
  const cost = calculateCostPerPost(influencer, currency);
  
  // Calculate simplified customer yield
  const baseReach = influencer.follower_count * influencer.reachability_factor;
  const baseEngs = baseReach * (influencer.engagement_rate / 100);
  const estCustomers = Math.max(1, Math.round(baseEngs * 0.022));

  // Authenticity status mapping
  const getAuthenticityBadge = (score: number) => {
    if (isEasyMode) {
      if (score >= 85) return <span className="text-[10px] text-emerald-400 font-bold bg-emerald-500/10 px-2 py-0.5 rounded-full border border-emerald-500/20">✅ 100% Real</span>;
      return <span className="text-[10px] text-amber-400 font-bold bg-amber-500/10 px-2 py-0.5 rounded-full border border-amber-500/20">⚠️ Verified Profile</span>;
    }
    if (score >= 85) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-medium">
          <ShieldCheck className="w-3 h-3" /> High Trust
        </span>
      );
    }
    if (score >= 70) {
      return (
        <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 font-medium">
          <ShieldCheck className="w-3 h-3" /> Neutral
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 text-[10px] px-2 py-0.5 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 font-medium">
        <ShieldAlert className="w-3 h-3" /> Watchlist
      </span>
    );
  };

  const renderPlatformIcon = (platform: string) => {
    switch (platform) {
      case 'Instagram':
        return <Instagram className="w-3.5 h-3.5 text-pink-500" />;
      case 'YouTube':
        return <Youtube className="w-3.5 h-3.5 text-red-500" />;
      case 'TikTok':
        return <Video className="w-3.5 h-3.5 text-cyan-400" />;
      default:
        return null;
    }
  };

  const getScoreColorClass = (score: number) => {
    if (score >= 85) return 'text-brand-accent border-brand-accent/30 bg-brand-accent/5';
    if (score >= 70) return 'text-violet-400 border-violet-500/30 bg-violet-500/5';
    return 'text-slate-400 border-white/10 bg-white/5';
  };

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl p-5 relative flex flex-col justify-between group overflow-hidden">
      {/* Top action row */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-1.5">
          {renderPlatformIcon(influencer.platform)}
          <span className="text-[10px] text-slate-400 font-bold tracking-wide uppercase">{influencer.platform}</span>
        </div>
        <div className="flex items-center gap-1.5">
          {getAuthenticityBadge(influencer.authenticity_score)}
          <button
            onClick={(e) => {
              e.stopPropagation();
              onToggleShortlist();
            }}
            className={`p-1.5 rounded-lg transition-all ${
              isShortlisted 
                ? 'bg-amber-500/20 border border-amber-500/40 text-amber-400 shadow-sm' 
                : 'bg-white/5 border border-white/5 text-slate-500 hover:text-slate-300 hover:bg-white/10'
            }`}
            title={isShortlisted ? "Remove from shortlist" : "Add to shortlist"}
          >
            <Star className={`w-3.5 h-3.5 ${isShortlisted ? 'fill-current' : ''}`} />
          </button>
        </div>
      </div>

      {/* Profile Info */}
      <div className="flex gap-4 items-center mb-4">
        <div className="relative flex-shrink-0">
          <img
            src={influencer.avatar}
            alt={influencer.name}
            className="w-12 h-12 rounded-xl object-cover ring-2 ring-white/10 group-hover:ring-brand-primary/40 transition-all"
          />
          {matchBreakdown !== undefined && (
            <div className={`absolute -bottom-1.5 -right-1.5 w-7.5 h-7.5 rounded-full border flex items-center justify-center text-[10px] font-bold font-display shadow-md backdrop-blur-md ${getScoreColorClass(matchBreakdown.totalScore)}`}>
              {matchBreakdown.totalScore}
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0">
          <h3 className="text-slate-100 font-bold truncate font-display group-hover:text-white transition-all text-sm">
            {influencer.name}
          </h3>
          
          <div className="flex items-center gap-1 text-[10px] text-slate-400 font-medium mt-0.5">
            <span className="font-mono truncate">{influencer.handle}</span>
            <span>•</span>
            <span className="flex items-center gap-0.5 text-slate-500 truncate">
              <MapPin className="w-2.5 h-2.5 text-slate-500 flex-shrink-0" /> {influencer.location_city}
            </span>
          </div>
          
          {/* Tags */}
          <div className="flex flex-wrap gap-1 mt-2">
            {influencer.category_tags.slice(0, 2).map((tag) => (
              <span key={tag} className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-white/5 text-slate-300 border border-white/5 font-semibold">
                {tag}
              </span>
            ))}
            {influencer.languages.slice(0, 1).map((lang) => (
              <span key={lang} className="text-[9px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-brand-primary/10 text-brand-primary border border-brand-primary/10 font-semibold">
                🗣️ {lang}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      {isEasyMode ? (
        <div className="grid grid-cols-3 gap-2 py-2.5 px-2 bg-white/5 rounded-xl border border-white/5 mb-4 text-center">
          <div>
            <div className="text-slate-500 text-[9px] font-bold uppercase tracking-wider">Expected Sales</div>
            <div className="text-xs font-black text-brand-accent mt-0.5">{estCustomers} orders</div>
          </div>
          <div>
            <div className="text-slate-500 text-[9px] font-bold uppercase tracking-wider">Popularity</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">
              {influencer.engagement_rate >= 4.0 ? '🔥 Very High' : influencer.engagement_rate >= 2.5 ? '⭐ High' : '👍 Moderate'}
            </div>
          </div>
          <div>
            <div className="text-slate-500 text-[9px] font-bold uppercase tracking-wider">Total Price</div>
            <div className="text-xs font-bold text-indigo-300 mt-0.5">
              {formatCurrency(Math.round(cost * 1.18), currency)}
              <span className="block text-[7px] text-slate-500 font-normal">incl. 18% GST</span>
            </div>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-3 gap-2 py-2.5 px-2.5 bg-white/5 rounded-xl border border-white/5 mb-4 text-center">
          <div>
            <div className="text-slate-500 text-[9px] font-semibold uppercase tracking-wider">Followers</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">{formatFollowers(influencer.follower_count)}</div>
          </div>
          <div>
            <div className="text-slate-500 text-[9px] font-semibold uppercase tracking-wider">Eng. Rate</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">{influencer.engagement_rate}%</div>
          </div>
          <div>
            <div className="text-slate-500 text-[9px] font-semibold uppercase tracking-wider">Est. Cost</div>
            <div className="text-xs font-bold text-slate-100 mt-0.5">{formatCurrency(cost, currency)}</div>
          </div>
        </div>
      )}

      {/* Actions */}
      <div className="grid grid-cols-1 gap-2 mt-auto">
        <button
          onClick={onViewInsights}
          className="w-full py-2 px-4 rounded-xl text-[10px] font-bold text-slate-200 bg-white/5 border border-white/10 hover:bg-brand-primary/10 hover:border-brand-primary/30 hover:text-white transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
        >
          {matchBreakdown ? (isEasyMode ? '🚀 View Booking & ROI' : 'Analyze Fit & ROI') : 'View Profile Details'}
        </button>
      </div>
    </div>
  );
};
