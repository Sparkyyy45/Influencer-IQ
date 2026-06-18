import React, { useState, useMemo, useEffect } from 'react';
import { MOCK_INFLUENCERS, MOCK_BRANDS } from '../data/mockInfluencers';
import type { CampaignBrief, Influencer, AuditLog, ShortlistRecord, AlgorithmWeights, Brand } from '../types';
import { calculateMatchScore, DEFAULT_WEIGHTS } from '../utils/matchingAlgorithm';
import { CampaignBriefForm } from './CampaignBriefForm';
import { InfluencerCard } from './InfluencerCard';
import { MatchInsightsModal } from './MatchInsightsModal';
import { ComparisonDrawer } from './ComparisonDrawer';
import { CrmPipeline } from './CrmPipeline';
import { AdminConsole } from './AdminConsole';
import { 
  Sparkles, Search, Layers, Compass, 
  RefreshCw, BarChart2, CheckCircle2, AlertCircle,
  Building, ArrowRightLeft, Shield, Sliders
} from 'lucide-react';

export const Dashboard: React.FC = () => {
  // Brand / Multi-Tenant State
  const [selectedBrand, setSelectedBrand] = useState<Brand>(MOCK_BRANDS[0]);
  
  // Campaign & Weights States
  const [activeBrief, setActiveBrief] = useState<CampaignBrief | null>(null);
  const [customWeights, setCustomWeights] = useState<AlgorithmWeights>(DEFAULT_WEIGHTS);
  
  // Shortlist & CRM States
  const [shortlisted, setShortlisted] = useState<Influencer[]>([]);
  const [pipelineRecords, setPipelineRecords] = useState<ShortlistRecord[]>([]);
  
  // Operations & Auditing States
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [currentTab, setCurrentTab] = useState<'campaigns' | 'directory' | 'crm' | 'admin' | 'roadmap'>('campaigns');
  
  // Filter/Sort Configuration
  const [searchQuery, setSearchQuery] = useState('');
  const [filterPlatform, setFilterPlatform] = useState<string>('All');
  const [filterCategory, setFilterCategory] = useState<string>('All');
  const [filterTier, setFilterTier] = useState<string>('All');
  const [sortBy, setSortBy] = useState<string>('match');
  
  // Modals & UI States
  const [selectedInfluencer, setSelectedInfluencer] = useState<Influencer | null>(null);
  const [isMatching, setIsMatching] = useState(false);
  const [showWeightsEditor, setShowWeightsEditor] = useState(false);

  // Sync default sorting
  useEffect(() => {
    if (activeBrief) {
      setSortBy('match');
    } else {
      setSortBy('followers');
    }
  }, [activeBrief]);

  // Initial Seed Log
  useEffect(() => {
    logAction('System Boot', `Initialized InfluencerIQ Enterprise engine for brand tenant: ${selectedBrand.name}`);
  }, []);

  // Sync budget/reset when switching Brand Tenant
  const handleBrandChange = (brandId: string) => {
    const nextBrand = MOCK_BRANDS.find(b => b.id === brandId) || MOCK_BRANDS[0];
    setSelectedBrand(nextBrand);
    setActiveBrief(null);
    setShortlisted([]);
    setPipelineRecords([]);
    logAction('Tenant Switched', `Switched active account context to ${nextBrand.name} (${nextBrand.currency})`);
  };

  // Logging System Action Helper
  const logAction = (action: string, details: string) => {
    const timestamp = new Date().toLocaleTimeString('en-US', { hour12: false });
    const newLog: AuditLog = {
      id: Math.random().toString(36).substring(7),
      timestamp,
      brandName: selectedBrand.name,
      action,
      details
    };
    setAuditLogs(prev => [newLog, ...prev]);
  };

  const handleBriefSubmit = (brief: CampaignBrief) => {
    setIsMatching(true);
    logAction('Algorithm Invoked', `Submitted campaign matching brief for "${brief.title}"`);
    
    // Simulate calculation loader
    setTimeout(() => {
      setActiveBrief(brief);
      setIsMatching(false);
      setCurrentTab('campaigns');
      logAction('Matches Computed', `Successfully generated ranked matches across 150 seeds in 45ms`);
    }, 1100);
  };

  const handleToggleShortlist = (influencer: Influencer) => {
    const exists = shortlisted.some(inf => inf.id === influencer.id);
    if (exists) {
      setShortlisted(shortlisted.filter(inf => inf.id !== influencer.id));
      setPipelineRecords(pipelineRecords.filter(r => r.influencerId !== influencer.id));
      logAction('Shortlist Removed', `Removed @${influencer.handle} from active pipeline`);
    } else {
      if (shortlisted.length >= 5) {
        alert("Prototype Limit: You can shortlist up to 5 influencers for side-by-side comparison.");
        return;
      }
      const newRecord: ShortlistRecord = {
        id: Math.random().toString(36).substring(7),
        briefTitle: activeBrief ? activeBrief.title : 'Direct Sourcing',
        influencerId: influencer.id,
        status: 'Identified',
        assignedBudget: activeBrief ? Math.round(activeBrief.budget / 4) : 1000,
        dateAdded: new Date().toLocaleDateString()
      };
      setShortlisted([...shortlisted, influencer]);
      setPipelineRecords([...pipelineRecords, newRecord]);
      logAction('Shortlist Added', `Shortlisted @${influencer.handle} and initialized status stage as "Identified"`);
    }
  };

  // Transition CRM status stage
  const handleUpdateStatus = (influencerId: string, newStatus: ShortlistRecord['status']) => {
    setPipelineRecords(prev => prev.map(rec => {
      if (rec.influencerId === influencerId) {
        const influencer = MOCK_INFLUENCERS.find(i => i.id === influencerId);
        logAction('CRM Transition', `Advanced @${influencer?.handle} pipeline stage to "${newStatus}"`);
        return { ...rec, status: newStatus };
      }
      return rec;
    }));
  };

  // Booking confirmation logic triggered by Razorpay payment gateway
  const handleBookSuccess = (influencerId: string) => {
    const influencer = MOCK_INFLUENCERS.find(i => i.id === influencerId);
    if (!influencer) return;

    // Check if already shortlisted
    const isAlreadyShortlisted = shortlisted.some(inf => inf.id === influencerId);
    
    if (!isAlreadyShortlisted) {
      const newRecord: ShortlistRecord = {
        id: Math.random().toString(36).substring(7),
        briefTitle: activeBrief ? activeBrief.title : 'Direct Sourcing',
        influencerId: influencerId,
        status: 'Contracted',
        assignedBudget: activeBrief ? Math.round(activeBrief.budget / 4) : 1000,
        dateAdded: new Date().toLocaleDateString()
      };
      setShortlisted(prev => [...prev, influencer]);
      setPipelineRecords(prev => [...prev, newRecord]);
      logAction('Instant UPI Booking', `Paid & Confirmed: Shortlisted @${influencer.handle} and advanced status directly to "Contracted"`);
    } else {
      setPipelineRecords(prev => prev.map(rec => {
        if (rec.influencerId === influencerId) {
          return { ...rec, status: 'Contracted' };
        }
        return rec;
      }));
      logAction('Instant UPI Booking', `Paid & Confirmed: Advanced @${influencer.handle} status directly to "Contracted"`);
    }
    
    // Switch to CRM tab automatically to let them see contact info
    setCurrentTab('crm');
    setSelectedInfluencer(null);
  };

  // Adjust Custom Score Weights
  const handleWeightChange = (key: keyof AlgorithmWeights, value: number) => {
    const nextWeights = { ...customWeights, [key]: value };
    setCustomWeights(nextWeights);
  };

  const resetWeights = () => {
    setCustomWeights(DEFAULT_WEIGHTS);
    logAction('Weights Restored', `Matching algorithm weights restored to default parameters`);
  };

  // Get available tags list
  const categoriesList = useMemo(() => {
    const tags = new Set<string>();
    MOCK_INFLUENCERS.forEach(inf => {
      inf.category_tags.forEach(tag => tags.add(tag));
    });
    return Array.from(tags).sort();
  }, []);

  // Filter/Sort matching list
  const processedInfluencers = useMemo(() => {
    let list = [...MOCK_INFLUENCERS];

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(inf => 
        inf.name.toLowerCase().includes(q) || 
        inf.handle.toLowerCase().includes(q) ||
        inf.category_tags.some(tag => tag.toLowerCase().includes(q))
      );
    }

    if (filterPlatform !== 'All') {
      list = list.filter(inf => inf.platform === filterPlatform);
    }

    if (filterCategory !== 'All') {
      list = list.filter(inf => inf.category_tags.includes(filterCategory.toLowerCase()));
    }

    if (filterTier !== 'All') {
      list = list.filter(inf => {
        const f = inf.follower_count;
        if (filterTier === 'Nano') return f < 10000;
        if (filterTier === 'Micro') return f >= 10000 && f < 50000;
        if (filterTier === 'Mid') return f >= 50000 && f < 250000;
        if (filterTier === 'Macro') return f >= 250000;
        return true;
      });
    }

    const listWithScores = list.map(inf => {
      const matchBreakdown = activeBrief ? calculateMatchScore(inf, activeBrief, customWeights) : undefined;
      return {
        influencer: inf,
        matchBreakdown,
        score: matchBreakdown ? matchBreakdown.totalScore : 0
      };
    });

    listWithScores.sort((a, b) => {
      if (sortBy === 'match' && activeBrief) {
        return b.score - a.score;
      }
      if (sortBy === 'followers') {
        return b.influencer.follower_count - a.influencer.follower_count;
      }
      if (sortBy === 'engagement') {
        return b.influencer.engagement_rate - a.influencer.engagement_rate;
      }
      if (sortBy === 'authenticity') {
        return b.influencer.authenticity_score - a.influencer.authenticity_score;
      }
      return 0;
    });

    return listWithScores;
  }, [searchQuery, filterPlatform, filterCategory, filterTier, sortBy, activeBrief, customWeights]);

  return (
    <div className="flex min-h-screen bg-bg-dark text-slate-100 font-sans">
      
      {/* Sidebar Navigation */}
      <aside className="hidden md:flex md:w-64 flex-col fixed inset-y-0 left-0 bg-slate-950/40 border-r border-white/5 p-6 z-30">
        {/* Logo */}
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-brand-primary to-brand-secondary flex items-center justify-center shadow-lg shadow-brand-primary/20">
            <Sparkles className="w-4 h-4 text-white" />
          </div>
          <span className="text-lg font-extrabold tracking-tight font-display bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-300">
            InfluencerIQ
          </span>
        </div>

        {/* Tenant Multi-Switcher */}
        <div className="mb-6 space-y-1.5">
          <label className="text-[10px] uppercase font-bold text-slate-500 flex items-center gap-1">
            <Building className="w-3 h-3 text-brand-primary" /> Active Brand Tenant
          </label>
          <select
            value={selectedBrand.id}
            onChange={e => handleBrandChange(e.target.value)}
            className="w-full bg-slate-900 border border-white/10 text-slate-200 text-xs px-3 py-2.5 rounded-xl focus:outline-none cursor-pointer"
          >
            {MOCK_BRANDS.map(brand => (
              <option key={brand.id} value={brand.id}>{brand.name} ({brand.currency})</option>
            ))}
          </select>
        </div>

        {/* Menu Navigation */}
        <nav className="space-y-1.5 flex-1">
          <button
            onClick={() => setCurrentTab('campaigns')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              currentTab === 'campaigns'
                ? 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
            }`}
          >
            <Layers className="w-4 h-4" /> Match Engine
          </button>
          
          <button
            onClick={() => setCurrentTab('directory')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              currentTab === 'directory'
                ? 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
            }`}
          >
            <Compass className="w-4 h-4" /> Explore Directory
          </button>

          <button
            onClick={() => setCurrentTab('crm')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              currentTab === 'crm'
                ? 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
            }`}
          >
            <ArrowRightLeft className="w-4 h-4" /> Shortlist Pipeline
          </button>

          <button
            onClick={() => setCurrentTab('admin')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              currentTab === 'admin'
                ? 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
            }`}
          >
            <Shield className="w-4 h-4" /> Admin Console
          </button>

          <button
            onClick={() => setCurrentTab('roadmap')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              currentTab === 'roadmap'
                ? 'bg-brand-primary/10 border border-brand-primary/20 text-brand-primary'
                : 'text-slate-400 hover:text-slate-200 hover:bg-white/5 border border-transparent'
            }`}
          >
            <BarChart2 className="w-4 h-4" /> Product Roadmap
          </button>
        </nav>

        {/* Sidebar Info */}
        <div className="bg-white/2 border border-white/5 rounded-xl p-4 text-[10px] text-slate-400">
          <span className="font-semibold text-slate-300 block mb-1">Enterprise Sandbox v1.0</span>
          UPI/GST compliant forecasts, Dynamic weights calculator, DPDP masking enabled.
        </div>
      </aside>

      {/* Main Container */}
      <main className="flex-1 md:pl-64 flex flex-col min-h-screen">
        
        {/* Header Bar */}
        <header className="bg-slate-950/20 border-b border-white/5 px-6 py-4 flex justify-between items-center z-20">
          {/* Mobile switcher */}
          <div className="flex items-center gap-3 md:hidden">
            <div className="w-7 h-7 rounded bg-brand-primary flex items-center justify-center">
              <Sparkles className="w-3.5 h-3.5 text-white" />
            </div>
            <select
              value={selectedBrand.id}
              onChange={e => handleBrandChange(e.target.value)}
              className="bg-slate-900 border border-white/10 text-slate-200 text-xs px-2 py-1.5 rounded-lg focus:outline-none"
            >
              {MOCK_BRANDS.map(brand => (
                <option key={brand.id} value={brand.id}>{brand.name}</option>
              ))}
            </select>
          </div>

          <div className="text-xs text-slate-400 hidden sm:block">
            Tenant Currency: <span className="text-brand-accent font-bold uppercase">{selectedBrand.currency}</span>
          </div>

          {/* Quick Info */}
          <div className="flex gap-4 text-xs font-semibold text-slate-400">
            <div>Shortlist: <span className="text-slate-200 font-bold">{shortlisted.length} / 5</span></div>
            <div>Database: <span className="text-slate-200 font-bold">150 seeds</span></div>
          </div>
        </header>

        {/* Tab Wrapper */}
        <div className="flex-1 p-6 md:p-8 space-y-6 pb-28">
          
          {/* Mobile Navigation Tabs */}
          <div className="flex md:hidden bg-slate-900 border border-white/5 rounded-xl p-1 gap-1">
            {['campaigns', 'directory', 'crm', 'admin'].map(tab => (
              <button
                key={tab}
                onClick={() => setCurrentTab(tab as any)}
                className={`flex-1 py-1.5 rounded-lg text-[10px] font-bold text-center capitalize ${currentTab === tab ? 'bg-brand-primary text-white' : 'text-slate-400'}`}
              >
                {tab === 'crm' ? 'Pipeline' : tab}
              </button>
            ))}
          </div>

          {/* Calculation Shimmer Loading Screen */}
          {isMatching && (
            <div className="space-y-6 animate-pulse">
              <div className="glass-panel border-white/5 rounded-2xl p-8 text-center space-y-4 max-w-xl mx-auto py-16">
                <RefreshCw className="w-10 h-10 text-brand-primary animate-spin mx-auto" />
                <h3 className="text-xl font-bold font-display text-white">Running Weighted Matching Engine</h3>
                <p className="text-sm text-slate-400 max-w-xs mx-auto">Evaluating demographic variables, languages fit, and platform performance parameters...</p>
                <div className="w-full bg-white/5 h-1 rounded-full overflow-hidden max-w-md mx-auto">
                  <div className="bg-brand-primary h-full shimmer-loader w-3/4"></div>
                </div>
              </div>
            </div>
          )}

          {/* 1. MATCH ENGINE TAB */}
          {!isMatching && currentTab === 'campaigns' && (
            <div className="space-y-6">
              {!activeBrief ? (
                <div className="space-y-6">
                  <div className="text-center max-w-xl mx-auto space-y-2 mb-6">
                    <h1 className="text-2xl sm:text-3xl font-extrabold font-display tracking-tight text-white">
                      Discover Perfect Creators Instantly
                    </h1>
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Enter your campaign criteria or select a template. Adjust scoring weights dynamically via the algorithm sidebar panel.
                    </p>
                  </div>
                  <CampaignBriefForm onSubmit={handleBriefSubmit} currency={selectedBrand.currency} />
                </div>
              ) : (
                <div className="space-y-6">
                  
                  {/* Brief Header Widget */}
                  <div className="glass-panel border-white/5 rounded-2xl p-5 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 relative overflow-hidden">
                    <div className="absolute top-0 left-0 bottom-0 w-1 bg-brand-primary"></div>
                    <div className="space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] uppercase font-mono font-bold tracking-wider px-2 py-0.5 rounded bg-brand-primary/10 text-brand-primary border border-brand-primary/20">
                          Active Campaign
                        </span>
                        <span className="text-xs text-slate-400 font-semibold">{activeBrief.category}</span>
                      </div>
                      <h2 className="text-lg font-bold font-display text-white">{activeBrief.title}</h2>
                      
                      {/* Demographics Summary */}
                      <div className="flex flex-wrap gap-2 mt-2">
                        <span className="text-[10px] text-slate-400 bg-white/2 border border-white/5 px-2.5 py-1 rounded">
                          👥 Age: {activeBrief.target_age_range.join(', ')}
                        </span>
                        <span className="text-[10px] text-slate-400 bg-white/2 border border-white/5 px-2.5 py-1 rounded">
                          🚻 Gender: {activeBrief.target_gender}
                        </span>
                        <span className="text-[10px] text-slate-400 bg-white/2 border border-white/5 px-2.5 py-1 rounded flex items-center gap-1">
                          📍 Geos: {activeBrief.target_geo.join(', ')}
                        </span>
                        <span className="text-[10px] text-slate-400 bg-white/2 border border-white/5 px-2.5 py-1 rounded">
                          🗣️ Langs: {activeBrief.target_languages.join(', ')}
                        </span>
                        <span className="text-[10px] text-slate-400 bg-white/2 border border-white/5 px-2.5 py-1 rounded">
                          Goal: <span className="text-brand-accent font-bold">{activeBrief.campaign_goal}</span>
                        </span>
                        <span className="text-[10px] text-slate-400 bg-white/2 border border-white/5 px-2.5 py-1 rounded">
                          Budget: <span className="text-indigo-300 font-bold">{selectedBrand.currency === 'INR' ? '₹' : '$'}{activeBrief.budget.toLocaleString()}</span>
                        </span>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setShowWeightsEditor(!showWeightsEditor);
                          logAction('Weights Menu Toggled', `${showWeightsEditor ? 'Closed' : 'Opened'} algorithm tuning console`);
                        }}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold text-slate-300 hover:text-white border border-white/10 rounded-xl hover:bg-white/5 transition-all"
                      >
                        <Sliders className="w-3.5 h-3.5" /> Recalibrate Weights
                      </button>
                      <button
                        onClick={() => {
                          setActiveBrief(null);
                          logAction('Campaign Reset', `Cleared active matching brief`);
                        }}
                        className="px-4 py-2 text-xs font-bold text-rose-400 hover:text-rose-300 border border-rose-500/10 rounded-xl hover:bg-rose-500/5 transition-all"
                      >
                        Reset Brief
                      </button>
                    </div>
                  </div>

                  {/* Weights Settings Panel (Interactive Slider Controller) */}
                  {showWeightsEditor && (
                    <div className="glass-panel border-brand-primary/20 bg-brand-primary/5 rounded-2xl p-5 border space-y-4 animate-fadeIn">
                      <div className="flex justify-between items-center border-b border-white/5 pb-2">
                        <div className="flex items-center gap-1.5">
                          <Sliders className="w-4 h-4 text-brand-primary" />
                          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">Interactive Algorithm Weights Tuning</h3>
                        </div>
                        <button
                          type="button"
                          onClick={resetWeights}
                          className="text-[10px] font-bold text-brand-primary hover:underline"
                        >
                          Reset to Defaults
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-5 gap-4">
                        {[
                          { key: 'audienceFit', label: 'Audience Demographics' },
                          { key: 'engagementQuality', label: 'Engagement Quality' },
                          { key: 'categoryFit', label: 'Category / Content Niche' },
                          { key: 'authenticity', label: 'Verified Authenticity' },
                          { key: 'historicalPerformance', label: 'Historical outcome' }
                        ].map((item) => (
                          <div key={item.key} className="space-y-1">
                            <div className="flex justify-between text-[10px] font-semibold text-slate-400">
                              <span>{item.label}</span>
                              <span className="text-brand-primary font-bold">{customWeights[item.key as keyof AlgorithmWeights]}%</span>
                            </div>
                            <input
                              type="range"
                              min="0"
                              max="100"
                              value={customWeights[item.key as keyof AlgorithmWeights]}
                              onChange={(e) => {
                                handleWeightChange(item.key as keyof AlgorithmWeights, Number(e.target.value));
                                logAction('Weights Slid', `Customized matching score criteria`);
                              }}
                              className="w-full h-1.5 bg-white/10 rounded-lg appearance-none cursor-pointer accent-brand-primary"
                            />
                          </div>
                        ))}
                      </div>

                      <div className="text-[10px] text-slate-500 text-right">
                        *Matches re-compute instantly client-side using deterministic recalculations based on these ratios.*
                      </div>
                    </div>
                  )}

                  {/* Search / Filters / Sorting header */}
                  <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-4 py-2">
                    <div>
                      <h3 className="text-md font-bold font-display text-white">Matched Creator Shortlists</h3>
                      <p className="text-xs text-slate-400">Ranked by customized matching formula</p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
                      <div className="relative flex-1 lg:flex-initial">
                        <Search className="absolute left-3 top-2.5 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          placeholder="Search matches..."
                          value={searchQuery}
                          onChange={e => setSearchQuery(e.target.value)}
                          className="w-full lg:w-48 bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-brand-primary"
                        />
                      </div>

                      <select
                        value={sortBy}
                        onChange={e => setSortBy(e.target.value)}
                        className="bg-slate-900 border border-white/10 text-slate-300 text-xs px-3 py-2 rounded-xl focus:outline-none"
                      >
                        <option value="match">Match Score</option>
                        <option value="followers">Followers</option>
                        <option value="engagement">Engagement</option>
                        <option value="authenticity">Authenticity</option>
                      </select>
                    </div>
                  </div>

                  {/* Match Results Grid */}
                  {processedInfluencers.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                      {processedInfluencers.map(({ influencer, matchBreakdown }) => (
                        <InfluencerCard
                          key={influencer.id}
                          influencer={influencer}
                          matchBreakdown={matchBreakdown}
                          isShortlisted={shortlisted.some(inf => inf.id === influencer.id)}
                          onToggleShortlist={() => handleToggleShortlist(influencer)}
                          onViewInsights={() => setSelectedInfluencer(influencer)}
                          currency={selectedBrand.currency}
                          isEasyMode={activeBrief?.is_easy_mode}
                        />
                      ))}
                    </div>
                  ) : (
                    <div className="glass-panel border-white/5 rounded-2xl p-12 text-center text-slate-500">
                      No matching records found. Let's try resetting the filters.
                    </div>
                  )}

                </div>
              )}
            </div>
          )}

          {/* 2. EXPLORE DIRECTORY TAB */}
          {!isMatching && currentTab === 'directory' && (
            <div className="space-y-6">
              <div>
                <h1 className="text-xl font-bold font-display text-white">Full Creator Database</h1>
                <p className="text-xs text-slate-400">Search and filter across the complete seeded database of 150 influencers</p>
              </div>

              {/* Filters Box */}
              <div className="glass-panel border-white/5 rounded-2xl p-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
                <div className="relative">
                  <Search className="absolute left-3 top-3 w-4 h-4 text-slate-500" />
                  <input
                    type="text"
                    placeholder="Search handles, state..."
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 rounded-xl pl-9 pr-3 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary"
                  />
                </div>

                <select
                  value={filterPlatform}
                  onChange={e => setFilterPlatform(e.target.value)}
                  className="bg-slate-900 border border-white/10 text-slate-300 text-xs px-3 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="All">All Platforms</option>
                  <option value="Instagram">Instagram</option>
                  <option value="TikTok">TikTok</option>
                  <option value="YouTube">YouTube</option>
                </select>

                <select
                  value={filterCategory}
                  onChange={e => setFilterCategory(e.target.value)}
                  className="bg-slate-900 border border-white/10 text-slate-300 text-xs px-3 py-2.5 rounded-xl focus:outline-none capitalize"
                >
                  <option value="All">All Niches</option>
                  {categoriesList.map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>

                <select
                  value={filterTier}
                  onChange={e => setFilterTier(e.target.value)}
                  className="bg-slate-900 border border-white/10 text-slate-300 text-xs px-3 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="All">All Follower Tiers</option>
                  <option value="Nano">Nano (&lt; 10k)</option>
                  <option value="Micro">Micro (10k - 50k)</option>
                  <option value="Mid">Mid (50k - 250k)</option>
                  <option value="Macro">Macro (&gt; 250k)</option>
                </select>

                <select
                  value={sortBy === 'match' ? 'followers' : sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="bg-slate-900 border border-white/10 text-slate-300 text-xs px-3 py-2.5 rounded-xl focus:outline-none"
                >
                  <option value="followers">Sort by Followers</option>
                  <option value="engagement">Sort by Engagement</option>
                  <option value="authenticity">Sort by Authenticity</option>
                </select>
              </div>

              {!activeBrief && (
                <div className="flex items-center gap-2 text-xs text-slate-400 bg-white/2 border border-white/5 rounded-xl p-3">
                  <AlertCircle className="w-4 h-4 text-brand-primary animate-pulse" />
                  <span>Match Score sorting is hidden. To unlock matching rankings, create a brief under the **Match Engine** tab first.</span>
                </div>
              )}

              {/* Creators Grid */}
              {processedInfluencers.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {processedInfluencers.map(({ influencer, matchBreakdown }) => (
                    <InfluencerCard
                      key={influencer.id}
                      influencer={influencer}
                      matchBreakdown={matchBreakdown}
                      isShortlisted={shortlisted.some(inf => inf.id === influencer.id)}
                      onToggleShortlist={() => handleToggleShortlist(influencer)}
                      onViewInsights={() => setSelectedInfluencer(influencer)}
                      currency={selectedBrand.currency}
                      isEasyMode={activeBrief?.is_easy_mode}
                    />
                  ))}
                </div>
              ) : (
                <div className="glass-panel border-white/5 rounded-2xl p-12 text-center text-slate-500">
                  No creators matches this query.
                </div>
              )}
            </div>
          )}

          {/* 3. CRM COLLABORATION PIPELINE TAB */}
          {!isMatching && currentTab === 'crm' && (
            <CrmPipeline
              shortlisted={shortlisted}
              pipelineRecords={pipelineRecords}
              onUpdateStatus={handleUpdateStatus}
              currency={selectedBrand.currency}
            />
          )}

          {/* 4. ADMIN CONSOLE TAB */}
          {!isMatching && currentTab === 'admin' && (
            <AdminConsole
              auditLogs={auditLogs}
              brand={selectedBrand}
            />
          )}

          {/* 5. ROADMAP TAB */}
          {!isMatching && currentTab === 'roadmap' && (
            <div className="space-y-6 max-w-4xl">
              <div>
                <h1 className="text-xl font-bold font-display text-white">InfluencerIQ Development Roadmap</h1>
                <p className="text-xs text-slate-400">Future scope milestones following this enterprise v1.0 sandbox prototype release</p>
              </div>

              <div className="space-y-4">
                <div className="glass-panel border-white/10 rounded-2xl p-5 flex gap-4 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-primary"></div>
                  <CheckCircle2 className="w-5 h-5 text-brand-primary flex-shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-bold text-white text-sm">Phase 1: Sandbox, Dynamic Weights, and Regional Data Models (Current Version)</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Seed multi-tenant brands context, build 5-factor customizable math config override, add regional language fit calculation, format invoices with GST compliance, and encrypt direct creator contact coordinates under DPDP compliant structures.
                    </p>
                  </div>
                </div>

                <div className="glass-panel border-white/5 rounded-2xl p-5 flex gap-4 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-brand-secondary"></div>
                  <div className="w-5 h-5 rounded-full bg-brand-secondary/15 flex items-center justify-center text-[10px] text-brand-secondary font-bold flex-shrink-0 mt-0.5">
                    2
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Phase 2: Live Graph API node integrations</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Link live social graph hooks to ingest creator data dynamically. Highlight click farm bot networks, track suspicious follower spikes, and automatically build legal agreements.
                    </p>
                  </div>
                </div>

                <div className="glass-panel border-white/5 rounded-2xl p-5 flex gap-4 relative overflow-hidden">
                  <div className="absolute left-0 top-0 bottom-0 w-1 bg-slate-700"></div>
                  <div className="w-5 h-5 rounded-full bg-slate-800 flex items-center justify-center text-[10px] text-slate-400 font-bold flex-shrink-0 mt-0.5">
                    3
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-sm">Phase 3: Automated UPI Contracts & Payouts</h3>
                    <p className="text-xs text-slate-400 mt-1">
                      Enable direct payment release matching Indian banking APIs, release payouts instantly upon content approval verification, and archive GST billing receipts.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

        {/* Shortlist summary comparison drawer overlay */}
        <ComparisonDrawer
          shortlisted={shortlisted}
          brief={activeBrief || undefined}
          onRemove={(id) => handleToggleShortlist(shortlisted.find(i => i.id === id)!)}
          onClear={() => {
            setShortlisted([]);
            setPipelineRecords([]);
            logAction('Shortlist Cleared', `Cleared all items from campaign pipeline`);
          }}
          currency={selectedBrand.currency}
          customWeights={customWeights}
        />

        {/* Match Insights Modal */}
        {selectedInfluencer && (
          <MatchInsightsModal
            influencer={selectedInfluencer}
            brief={activeBrief || undefined}
            onClose={() => setSelectedInfluencer(null)}
            currency={selectedBrand.currency}
            customWeights={customWeights}
            onShortlistToggle={() => handleToggleShortlist(selectedInfluencer)}
            isShortlisted={shortlisted.some(inf => inf.id === selectedInfluencer.id)}
            isEasyMode={activeBrief?.is_easy_mode}
            onBookSuccess={handleBookSuccess}
          />
        )}

      </main>
    </div>
  );
};
