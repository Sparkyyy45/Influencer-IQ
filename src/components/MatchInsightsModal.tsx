import React from 'react';
import type { Influencer, CampaignBrief, MatchBreakdown, AlgorithmWeights } from '../types';
import { calculateMatchScore, calculateROI, DEFAULT_WEIGHTS, formatCurrency } from '../utils/matchingAlgorithm';
import { X, TrendingUp, Info, MapPin, Lock, Mail, Phone, Sparkles, RefreshCw, CheckCircle2 } from 'lucide-react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, Radar, BarChart, Bar, XAxis, YAxis, Tooltip } from 'recharts';

interface MatchInsightsModalProps {
  influencer: Influencer;
  brief?: CampaignBrief;
  onClose: () => void;
  currency: 'INR' | 'USD';
  customWeights?: AlgorithmWeights;
  onShortlistToggle?: () => void;
  isShortlisted?: boolean;
  isEasyMode?: boolean;
  onBookSuccess?: (influencerId: string) => void;
}

export const MatchInsightsModal: React.FC<MatchInsightsModalProps> = ({
  influencer,
  brief,
  onClose,
  currency,
  customWeights = DEFAULT_WEIGHTS,
  onShortlistToggle,
  isShortlisted = false,
  isEasyMode = false,
  onBookSuccess
}) => {
  const [isCheckingOut, setIsCheckingOut] = React.useState(false);
  const [paymentSuccess, setPaymentSuccess] = React.useState(false);
  const [isProcessingPayment, setIsProcessingPayment] = React.useState(false);

  const breakdown: MatchBreakdown = brief 
    ? calculateMatchScore(influencer, brief, customWeights)
    : { audienceFit: 80, engagementQuality: 75, categoryFit: 85, authenticity: influencer.authenticity_score, historicalPerformance: 75, languageFit: 100, totalScore: 81 };

  const roi = brief ? calculateROI(influencer, brief, currency) : null;
  const cost = roi ? roi.costPerPost : calculateROI(influencer, { budget: 1000, category: influencer.category_tags[0], target_age_range: ['18-24'], target_gender: 'All', target_geo: [], target_languages: [], platform_preference: 'All', title: 'Default', campaign_goal: 'Engagement' }, currency).costPerPost;
  const costPerPayable = Math.round(cost * 1.18 - cost * 0.01);

  const handleStartCheckout = () => {
    setIsCheckingOut(true);
    setPaymentSuccess(false);
    setIsProcessingPayment(false);
  };

  const handleConfirmPayment = () => {
    setIsProcessingPayment(true);
    setTimeout(() => {
      setIsProcessingPayment(false);
      setPaymentSuccess(true);
      setTimeout(() => {
        setIsCheckingOut(false);
        if (onBookSuccess) {
          onBookSuccess(influencer.id);
        }
      }, 1200);
    }, 1200);
  };

  // Radar chart data structure
  const radarData = [
    { subject: 'Audience Fit', value: breakdown.audienceFit },
    { subject: 'Engagement', value: breakdown.engagementQuality },
    { subject: 'Category Fit', value: breakdown.categoryFit },
    { subject: 'Authenticity', value: breakdown.authenticity },
    { subject: 'History', value: breakdown.historicalPerformance },
    { subject: 'Language Fit', value: breakdown.languageFit }
  ];

  // Age chart data structure
  const ageData = Object.entries(influencer.audience_age_range).map(([age, pct]) => ({
    name: age,
    percentage: pct
  }));

  // Factor breakdown mapping for display
  const factors = [
    { label: 'Audience Fit', value: breakdown.audienceFit, weight: `${customWeights.audienceFit}%`, desc: 'Overlap between influencer audience and campaign demographics.' },
    { label: 'Engagement Quality', value: breakdown.engagementQuality, weight: `${customWeights.engagementQuality}%`, desc: 'Normalized engagement relative to platform & tier benchmarks.' },
    { label: 'Category/Content Fit', value: breakdown.categoryFit, weight: `${customWeights.categoryFit}%`, desc: 'Match between content categories and campaign industries.' },
    { label: 'Language Fit (Regional)', value: breakdown.languageFit, weight: 'Included in Audience', desc: 'Match between brief target languages and creator languages.' },
    { label: 'Authenticity Score', value: breakdown.authenticity, weight: `${customWeights.authenticity}%`, desc: 'Percentage of authentic, non-bot engagement (seeded).' },
    { label: 'Historical Performance', value: breakdown.historicalPerformance, weight: `${customWeights.historicalPerformance}%`, desc: 'Average performance across previous campaigns.' }
  ];

  // Calculate simplified conversion value for shopkeepers
  const baseReach = influencer.follower_count * influencer.reachability_factor;
  const baseEngs = baseReach * (influencer.engagement_rate / 100);
  const estCustomersLow = Math.max(1, Math.round(baseEngs * 0.018));
  const estCustomersHigh = Math.max(2, Math.round(baseEngs * 0.026));
  const estRevLow = estCustomersLow * (currency === 'INR' ? 400 : 12);
  const estRevHigh = estCustomersHigh * (currency === 'INR' ? 600 : 18);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-10 overflow-y-auto bg-black/60 backdrop-blur-sm animate-fadeIn">
      {/* Modal Container */}
      <div className="relative w-full max-w-5xl bg-card-dark rounded-3xl border border-border-dark shadow-2xl overflow-hidden flex flex-col max-h-[90vh]">
        {/* Decorative background glow */}
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-40 -right-40 w-96 h-96 bg-brand-secondary/10 rounded-full blur-3xl pointer-events-none"></div>

        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-white/5 z-10">
          <div className="flex items-center gap-4">
            <img
              src={influencer.avatar}
              alt={influencer.name}
              className="w-12 h-12 rounded-xl object-cover ring-2 ring-white/10"
            />
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-bold font-display text-slate-100">{influencer.name}</h2>
                <span className="text-xs font-semibold px-2 py-0.5 rounded bg-brand-primary/20 text-brand-primary border border-brand-primary/30">
                  {influencer.platform}
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs text-slate-400 font-medium mt-0.5">
                <span className="font-mono">{influencer.handle}</span>
                <span>•</span>
                <span className="flex items-center gap-0.5">
                  <MapPin className="w-3.5 h-3.5" /> {influencer.location_city}, {influencer.location_state}
                </span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {onShortlistToggle && (
              <button
                onClick={onShortlistToggle}
                className={`text-xs px-4 py-2 rounded-xl font-semibold border transition-all cursor-pointer ${
                  isShortlisted 
                    ? 'bg-amber-500/10 border-amber-500/30 text-amber-400' 
                    : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10'
                }`}
              >
                {isShortlisted ? '⭐ Shortlisted' : '⭐ Add Shortlist'}
              </button>
            )}
            <button
              onClick={onClose}
              className="p-2 rounded-xl bg-white/5 border border-white/5 text-slate-400 hover:text-white hover:bg-white/10 transition-all cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6 space-y-8 z-10">
          
          {/* Top Row: Overall Match & Algorithm Breakdown */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Left Box: Overall Score Widget */}
            <div className="lg:col-span-4 glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between items-center text-center relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-brand-primary to-brand-secondary"></div>
              
              <div className="w-full">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 font-display">Match Evaluation</h3>
                <p className="text-[10px] text-slate-500 mt-1">Based on active campaign parameters</p>
              </div>

              {brief ? (
                <div className="my-6 relative flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full bg-brand-primary/20 blur-xl"></div>
                  
                  <div className="w-28 h-28 rounded-full border-4 border-brand-primary/20 flex flex-col items-center justify-center z-10 bg-slate-950/80">
                    <span className="text-3xl font-extrabold font-display text-transparent bg-clip-text bg-gradient-to-r from-brand-primary to-brand-secondary">
                      {breakdown.totalScore}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mt-0.5">Match Score</span>
                  </div>
                </div>
              ) : (
                <div className="my-6 text-slate-500 text-xs py-8 px-4 border border-dashed border-white/10 rounded-xl">
                  Submit a brief to unlock algorithmic match score
                </div>
              )}

              <div className="w-full space-y-1.5 text-xs text-left border-t border-white/5 pt-4 mt-2">
                <div className="flex justify-between text-slate-400">
                  <span>Languages:</span>
                  <span className="text-slate-200 font-medium">{influencer.languages.join(', ')}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Followers:</span>
                  <span className="text-slate-200 font-medium">{influencer.follower_count.toLocaleString()}</span>
                </div>
                <div className="flex justify-between text-slate-400">
                  <span>Est. Base Fee:</span>
                  <span className="text-indigo-300 font-semibold">{formatCurrency(cost, currency)}</span>
                </div>
              </div>
            </div>

            {/* Middle & Right Box Conditional for Easy Mode vs Advanced Mode */}
            {isEasyMode ? (
              <div className="lg:col-span-8 glass-panel rounded-2xl p-6 border border-white/5 flex flex-col justify-between space-y-4">
                <div>
                  <h3 className="text-sm font-bold text-slate-200 font-display flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-brand-primary animate-pulse" /> Easy Match Report for Small Businesses
                  </h3>
                  <p className="text-xs text-slate-400 mt-1">Plain-English check of why this creator fits your campaign goals.</p>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1 pt-2">
                  <div className="bg-white/2 border border-white/5 rounded-xl p-4 flex gap-3 items-start">
                    <span className="text-xl">🗣️</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Language Match</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Speaks <span className="text-slate-200 font-semibold">{influencer.languages.join(' & ')}</span> – Perfect for speaking with your target customers.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white/2 border border-white/5 rounded-xl p-4 flex gap-3 items-start">
                    <span className="text-xl">📍</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Shop Location Match</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Based in <span className="text-slate-200 font-semibold">{influencer.location_city}</span> – Great for getting customers to visit your local shop.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white/2 border border-white/5 rounded-xl p-4 flex gap-3 items-start">
                    <span className="text-xl">👥</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Audience Profile</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Mainly followed by <span className="text-brand-accent font-semibold">{brief?.easy_audience_desc || 'Young Adults'}</span> – Exactly who you want to reach.
                      </p>
                    </div>
                  </div>
                  <div className="bg-white/2 border border-white/5 rounded-xl p-4 flex gap-3 items-start">
                    <span className="text-xl">🛡️</span>
                    <div>
                      <h4 className="text-xs font-bold text-slate-200">Verified Profile Integrity</h4>
                      <p className="text-[11px] text-slate-400 mt-1">
                        Scored <span className="text-emerald-400 font-bold">{influencer.authenticity_score}% trustworthiness</span> – Clean, real followers, verified safe profile.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <>
                {/* Middle Box: 5-Factor Progress Bars */}
                <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-white/5 space-y-3.5">
                  <h3 className="text-sm font-bold text-slate-200 font-display">Algorithm Match Breakdown</h3>
                  <div className="space-y-2.5">
                    {factors.map((f, i) => (
                      <div key={i} className="space-y-1">
                        <div className="flex justify-between text-[11px]">
                          <span className="text-slate-300 font-medium flex items-center gap-1">
                            {f.label}
                            <span className="text-[9px] text-slate-500 font-normal">({f.weight})</span>
                          </span>
                          <span className="text-slate-200 font-bold">{f.value}/100</span>
                        </div>
                        <div className="w-full bg-white/5 h-1.5 rounded-full overflow-hidden">
                          <div
                            className="bg-brand-primary h-full rounded-full transition-all"
                            style={{ 
                              width: `${f.value}%`,
                              background: i === 0 ? 'var(--color-brand-primary)' : i === 1 ? 'var(--color-brand-secondary)' : i === 2 ? '#c084fc' : i === 3 ? 'orange' : i === 4 ? 'var(--color-brand-accent)' : '#a78bfa'
                            }}
                          ></div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Right Box: Radar Graphic */}
                <div className="lg:col-span-3 glass-panel rounded-2xl p-4 border border-white/5 flex items-center justify-center min-h-[220px]">
                  <ResponsiveContainer width="100%" height={200} minWidth={0}>
                    <RadarChart cx="50%" cy="50%" outerRadius="60%" data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.05)" />
                      <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 8 }} />
                      <Radar name="Score" dataKey="value" stroke="var(--color-brand-primary)" fill="var(--color-brand-primary)" fillOpacity={0.25} />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </>
            )}

          </div>

          {/* Middle Row: ROI Predictions & GST Billing Invoice */}
          {roi && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              
              {/* ROI Predictions Panel */}
              <div className="lg:col-span-8 glass-panel rounded-2xl p-6 border border-white/5">
                {isEasyMode ? (
                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-brand-accent" />
                      <h3 className="text-sm font-bold font-display text-slate-200">Expected Customer Orders & Reach</h3>
                    </div>
                    <p className="text-xs text-slate-400">Conservative projections calculated from typical local business conversions.</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                      <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Estimated Local Views</span>
                        <div className="text-xl font-extrabold text-white mt-1">
                          ~{roi.estimatedReach.low.toLocaleString()} to {roi.estimatedReach.high.toLocaleString()}
                        </div>
                        <span className="text-[9px] text-slate-500 mt-1 block">Local people seeing the post</span>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Estimated Customer Orders</span>
                        <div className="text-xl font-extrabold text-brand-accent mt-1">
                          ~{estCustomersLow} to {estCustomersHigh} orders
                        </div>
                        <span className="text-[9px] text-slate-500 mt-1 block">Based on 2.2% typical conversion</span>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4 border border-white/5">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Estimated Sales Revenue</span>
                        <div className="text-xl font-extrabold text-emerald-400 mt-1">
                          {formatCurrency(estRevLow, currency)} - {formatCurrency(estRevHigh, currency)}
                        </div>
                        <span className="text-[9px] text-slate-500 mt-1 block">Assuming small order size spend</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center gap-2 mb-4">
                      <TrendingUp className="w-5 h-5 text-brand-accent" />
                      <h3 className="text-sm font-bold font-display text-slate-200">Model-Based ROI Projections (±15% variance)</h3>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="bg-white/5 rounded-xl p-4">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Estimated Reach</span>
                        <div className="text-xl font-extrabold text-white mt-1">
                          {roi.estimatedReach.low.toLocaleString()} - {roi.estimatedReach.high.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Estimated Engagements</span>
                        <div className="text-xl font-extrabold text-white mt-1">
                          {roi.estimatedEngagement.low.toLocaleString()} - {roi.estimatedEngagement.high.toLocaleString()}
                        </div>
                      </div>
                      <div className="bg-white/5 rounded-xl p-4">
                        <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Estimated Conversions</span>
                        <div className="text-xl font-extrabold text-brand-accent mt-1">
                          {roi.estimatedConversions.low.toLocaleString()} - {roi.estimatedConversions.high.toLocaleString()}
                        </div>
                      </div>
                    </div>
                  </>
                )}
              </div>

              {/* GST Tax Invoice Box (Simulated Agency Invoice) */}
              <div className="lg:col-span-4 glass-panel rounded-2xl p-5 border border-white/5 relative overflow-hidden flex flex-col justify-between">
                <div className="absolute top-0 right-0 w-24 h-24 bg-brand-primary/5 rounded-full blur-2xl pointer-events-none"></div>
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-3">Compliant Tax Invoice</h4>
                
                <div className="space-y-1.5 text-xs text-slate-400">
                  <div className="flex justify-between">
                    <span>Base Creator Fee:</span>
                    <span className="text-slate-200 font-medium">{formatCurrency(roi.costPerPost, currency)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>GST (18% CGST/SGST):</span>
                    <span className="text-slate-200 font-medium">{formatCurrency(roi.gstAmount, currency)}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2 text-rose-400">
                    <span>TDS Deductible (1% Sec 194C):</span>
                    <span>-{formatCurrency(Math.round(roi.costPerPost * 0.01), currency)}</span>
                  </div>
                  <div className="flex justify-between text-slate-200 font-bold text-sm pt-2">
                    <span>Net Amount to Pay:</span>
                    <span className="text-brand-accent font-extrabold">
                      {formatCurrency(Math.round(roi.totalCostWithGst - (roi.costPerPost * 0.01)), currency)}
                    </span>
                  </div>
                </div>

                <div className="mt-3 bg-white/2 border border-white/5 p-2 rounded text-[9px] text-slate-500 space-y-1">
                  <div className="flex justify-between items-center">
                    <span>PAN Verification Status:</span>
                    <span className="text-emerald-400 font-bold">🟢 VERIFIED (Individual)</span>
                  </div>
                  <div className="flex items-center gap-1 text-[8px] text-indigo-400">
                    <span>🛡️</span> Escrow Lock Active: Payout released on post validation.
                  </div>
                </div>

                <button
                  onClick={handleStartCheckout}
                  type="button"
                  className="w-full mt-4 py-2.5 px-4 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary text-white font-extrabold text-xs shadow-md shadow-brand-primary/20 hover:brightness-110 active:scale-95 transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  🚀 Book Instantly via UPI
                </button>
              </div>

            </div>
          )}

          {/* Bottom Row: Demographics & Privacy Masked Contact Card */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            
            {/* Age Split Chart */}
            <div className="lg:col-span-5 glass-panel rounded-2xl p-6 border border-white/5">
              <h3 className="text-sm font-bold text-slate-200 mb-4 font-display">Audience Age Distribution</h3>
              <div className="h-[160px]">
                <ResponsiveContainer width="100%" height="100%" minWidth={0}>
                  <BarChart data={ageData}>
                    <XAxis dataKey="name" stroke="#64748b" fontSize={9} tickLine={false} />
                    <YAxis stroke="#64748b" fontSize={9} tickLine={false} unit="%" />
                    <Tooltip contentStyle={{ background: '#1e293b', border: '1px solid rgba(255,255,255,0.1)', borderRadius: '8px', color: '#fff' }} />
                    <Bar dataKey="percentage" fill="var(--color-brand-secondary)" radius={[4, 4, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Gender and Top locations */}
            <div className="lg:col-span-4 glass-panel rounded-2xl p-5 border border-white/5 flex flex-col justify-between">
              <div>
                <h3 className="text-xs font-bold text-slate-200 mb-3 font-display">Audience Gender & Location</h3>
                <div className="space-y-1.5 mb-4">
                  <div className="flex justify-between text-[10px] text-slate-400">
                    <span className="text-pink-400 font-medium">Female: {influencer.audience_gender_split.female}%</span>
                    <span className="text-cyan-400 font-medium">Male: {influencer.audience_gender_split.male}%</span>
                    <span>Other: {influencer.audience_gender_split.other}%</span>
                  </div>
                  <div className="w-full bg-white/5 h-2 rounded-full overflow-hidden flex">
                    <div className="bg-pink-500 h-full" style={{ width: `${influencer.audience_gender_split.female}%` }}></div>
                    <div className="bg-cyan-500 h-full" style={{ width: `${influencer.audience_gender_split.male}%` }}></div>
                    <div className="bg-slate-500 h-full" style={{ width: `${influencer.audience_gender_split.other}%` }}></div>
                  </div>
                </div>
              </div>

              <div className="space-y-1.5">
                <span className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">Top Audience Hotspots</span>
                <div className="space-y-1">
                  {influencer.audience_geo_top3.map((geo, idx) => (
                    <div key={idx} className="flex justify-between items-center text-[10px] py-1 border-b border-white/5 last:border-0">
                      <span className="text-slate-300 font-medium">{idx + 1}. {geo}</span>
                      <span className="text-slate-500 font-semibold">{idx === 0 ? 'Primary' : idx === 1 ? 'Secondary' : 'Tertiary'}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Privacy Masked Contact Card (SaaS Compliance) */}
            <div className="lg:col-span-3 glass-panel rounded-2xl p-5 border border-white/5 flex flex-col justify-between relative overflow-hidden">
              <h3 className="text-xs font-bold text-slate-200 font-display flex items-center gap-1.5">
                <Lock className="w-3.5 h-3.5 text-brand-primary" /> Verified Contact Card
              </h3>
              
              <div className="my-4 space-y-3">
                <div className="space-y-1">
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Mail className="w-2.5 h-2.5" /> Email Address
                  </span>
                  <div className="text-xs text-slate-400 font-mono truncate blur-[3.5px] select-none">
                    {influencer.contact_email || 'collabs.ria@gmail.com'}
                  </div>
                </div>

                <div className="space-y-1">
                  <span className="text-[9px] text-slate-500 font-bold uppercase tracking-wider flex items-center gap-1">
                    <Phone className="w-2.5 h-2.5" /> Direct Phone
                  </span>
                  <div className="text-xs text-slate-400 font-mono blur-[3.5px] select-none">
                    {influencer.contact_phone || '+91 98234-56789'}
                  </div>
                </div>
              </div>

              <div className="bg-brand-primary/10 border border-brand-primary/20 rounded-lg p-2.5 text-[9px] text-brand-primary leading-normal flex items-start gap-1">
                <Info className="w-3.5 h-3.5 text-brand-primary flex-shrink-0 mt-0.5" />
                <span>Masked for compliance. Shortlist creator and upgrade status to **Contracted** to reveal contact channels.</span>
              </div>
            </div>

          </div>

        </div>
      </div>

      {/* Razorpay UPI payment overlay */}
      {isCheckingOut && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4 sm:p-6 animate-fadeIn animate-duration-150">
          <div className="w-full max-w-md bg-slate-900 border border-indigo-500/20 rounded-2xl overflow-hidden shadow-2xl flex flex-col font-sans">
            
            {/* Header */}
            <div className="bg-[#0b0f19] px-5 py-4 border-b border-white/5 flex justify-between items-center">
              <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded bg-indigo-600 flex items-center justify-center">
                  <span className="text-white text-xs font-black">R</span>
                </div>
                <div>
                  <span className="text-xs font-extrabold tracking-wide text-slate-200 block uppercase">Razorpay Secure</span>
                  <span className="text-[8px] text-indigo-400 flex items-center gap-0.5">
                    🔒 SECURE GATEWAY
                  </span>
                </div>
              </div>
              <button 
                onClick={() => setIsCheckingOut(false)}
                type="button"
                className="p-1 rounded bg-white/5 text-slate-400 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
              {isProcessingPayment ? (
                <div className="text-center py-10 space-y-4 flex flex-col items-center justify-center">
                  <RefreshCw className="w-10 h-10 text-indigo-500 animate-spin mx-auto" />
                  <h4 className="text-sm font-bold text-slate-100">Contacting UPI App...</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto">
                    Please check the notification on your phone (Google Pay/PhonePe) to complete the transfer of {formatCurrency(costPerPayable, currency)}.
                  </p>
                </div>
              ) : paymentSuccess ? (
                <div className="text-center py-10 space-y-4 flex flex-col items-center justify-center">
                  <div className="w-14 h-14 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400 mx-auto animate-bounce">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h4 className="text-sm font-bold text-slate-100">Payment Confirmed!</h4>
                  <p className="text-xs text-slate-400 max-w-xs mx-auto mt-2">
                    {formatCurrency(costPerPayable, currency)} successfully loaded into escrow. Creator @{influencer.handle} has been booked. Unlocking contacts...
                  </p>
                </div>
              ) : (
                <>
                  {/* Amount & Description */}
                  <div className="bg-white/2 border border-white/5 rounded-xl p-4 flex justify-between items-center">
                    <div>
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider">Paying Collaboration Fee</span>
                      <h5 className="text-xs font-bold text-slate-200 truncate max-w-[200px]">@{influencer.handle} Campaign Book</h5>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider block">Total Amount</span>
                      <span className="text-sm font-extrabold text-brand-accent">{formatCurrency(costPerPayable, currency)}</span>
                    </div>
                  </div>

                  {/* Method Selector */}
                  <div className="space-y-3">
                    <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block">Select UPI Provider</span>
                    <div className="grid grid-cols-2 gap-2">
                      {[
                        { name: 'Google Pay', icon: '🟢', desc: 'gpay@paytm' },
                        { name: 'PhonePe', icon: '🟣', desc: 'phonepe@ybl' },
                        { name: 'Paytm UPI', icon: '🔵', desc: 'paytm@upi' },
                        { name: 'BHIM UPI', icon: '🇮🇳', desc: 'bhim@upi' }
                      ].map((provider) => (
                        <button
                          key={provider.name}
                          type="button"
                          onClick={handleConfirmPayment}
                          className="p-3 bg-white/5 border border-white/5 hover:border-indigo-500/30 rounded-xl text-left transition-all hover:bg-white/10 flex items-center gap-2 group cursor-pointer"
                        >
                          <span className="text-sm">{provider.icon}</span>
                          <div>
                            <span className="text-[10px] font-bold text-slate-200 block group-hover:text-white">{provider.name}</span>
                            <span className="text-[8px] text-slate-500 block font-mono">{provider.desc}</span>
                          </div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* QR Code Scan Section */}
                  <div className="border border-white/5 rounded-xl p-4 bg-white/2 flex flex-col sm:flex-row items-center gap-4">
                    {/* Stylized QR Code Graphic */}
                    <div className="w-24 h-24 bg-white rounded-lg p-1.5 flex-shrink-0 relative overflow-hidden flex items-center justify-center">
                      <svg className="w-full h-full text-slate-900" viewBox="0 0 100 100">
                        {/* Outer border check marks */}
                        <rect x="0" y="0" width="30" height="30" fill="currentColor" />
                        <rect x="5" y="5" width="20" height="20" fill="white" />
                        <rect x="10" y="10" width="10" height="10" fill="currentColor" />

                        <rect x="70" y="0" width="30" height="30" fill="currentColor" />
                        <rect x="75" y="5" width="20" height="20" fill="white" />
                        <rect x="80" y="10" width="10" height="10" fill="currentColor" />

                        <rect x="0" y="70" width="30" height="30" fill="currentColor" />
                        <rect x="5" y="75" width="20" height="20" fill="white" />
                        <rect x="10" y="80" width="10" height="10" fill="currentColor" />

                        {/* Random data blocks */}
                        <rect x="40" y="5" width="10" height="15" fill="currentColor" />
                        <rect x="55" y="10" width="10" height="10" fill="currentColor" />
                        <rect x="40" y="25" width="15" height="10" fill="currentColor" />
                        
                        <rect x="5" y="40" width="15" height="10" fill="currentColor" />
                        <rect x="25" y="40" width="10" height="15" fill="currentColor" />
                        <rect x="40" y="40" width="20" height="20" fill="currentColor" />
                        <rect x="70" y="40" width="10" height="25" fill="currentColor" />
                        <rect x="85" y="45" width="10" height="10" fill="currentColor" />

                        <rect x="45" y="70" width="10" height="25" fill="currentColor" />
                        <rect x="60" y="75" width="25" height="10" fill="currentColor" />
                        <rect x="65" y="90" width="10" height="5" fill="currentColor" />
                        <rect x="80" y="90" width="15" height="10" fill="currentColor" />
                      </svg>
                      <div className="absolute inset-x-0 h-0.5 bg-indigo-500 shadow-md shadow-indigo-500/50 animate-bounce top-1/2"></div>
                    </div>
                    <div className="space-y-1 text-center sm:text-left">
                      <span className="text-[10px] font-bold text-slate-300 block uppercase">Or Scan UPI QR Code</span>
                      <p className="text-[9px] text-slate-500 leading-normal">
                        Scan using Google Pay, PhonePe, Paytm or preferred banking app to pay instantly.
                      </p>
                    </div>
                  </div>

                  {/* Pay Button */}
                  <button
                    onClick={handleConfirmPayment}
                    type="button"
                    className="w-full py-3 px-4 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-xs shadow-lg shadow-indigo-600/20 active:scale-95 transition-all text-center cursor-pointer"
                  >
                    Pay via Selected UPI App
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
