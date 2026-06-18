import React, { useState } from 'react';
import type { CampaignBrief, Platform, AgeSplit } from '../types';
import { DEMO_BRIEFS } from '../data/mockInfluencers';
import { Target, DollarSign, Users, Sparkles, ArrowRight, ArrowLeft, BrainCircuit, Globe, RefreshCcw } from 'lucide-react';

interface CampaignBriefFormProps {
  onSubmit: (brief: CampaignBrief) => void;
  currency: 'INR' | 'USD';
}

export const CampaignBriefForm: React.FC<CampaignBriefFormProps> = ({ onSubmit, currency }) => {
  // Mode Selector Toggle
  const [isEasyMode, setIsEasyMode] = useState(true);

  // Vernacular & Voice state hooks (VC Pitch upgrades)
  const [isHinglish, setIsHinglish] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');

  // Easy Mode Variables
  const [easyBusiness, setEasyBusiness] = useState<'Restaurant' | 'Fashion' | 'Skincare' | 'Fitness' | 'Tech'>('Skincare');
  const [easyAudience, setEasyAudience] = useState<'Youth' | 'Teenagers' | 'Adults' | 'Women' | 'Men' | 'All'>('Youth');
  const [easyLocation, setEasyLocation] = useState<string>('All India');
  const [easyBudgetPreset, setEasyBudgetPreset] = useState<number>(currency === 'INR' ? 10000 : 250);

  const startVoiceRecording = () => {
    setIsListening(true);
    setTranscript('Listening to voice note (Hinglish/Hindi)... 🎙️');
    
    setTimeout(() => {
      setTranscript('Processing: "Jaipur me sweet shop ke liye food bloggers chahiye, budget das hazaar..."');
      
      setTimeout(() => {
        setIsListening(false);
        setEasyBusiness('Restaurant'); // Sweet shop -> Food/Restaurant
        setEasyLocation('Delhi NCR'); // Closest available geo preset
        setEasyAudience('All');
        setEasyBudgetPreset(currency === 'INR' ? 10000 : 250);
        setTranscript('Matched: Food/Cafe • Budget: ₹10,000 • Location: Delhi NCR');
      }, 1200);
    }, 1200);
  };

  // Advanced Mode Variables
  const [step, setStep] = useState(1);
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState('Skincare');
  const [platform, setPlatform] = useState<Platform | 'All'>('Instagram');
  const [ageRanges, setAgeRanges] = useState<(keyof AgeSplit)[]>(['18-24']);
  const [gender, setGender] = useState<'Female' | 'Male' | 'All'>('Female');
  const [geos, setGeos] = useState<string>('Maharashtra, Karnataka');
  const [languages, setLanguages] = useState<string[]>(['English', 'Hindi']);
  const [budget, setBudget] = useState(currency === 'INR' ? 120000 : 1500);
  const [goal, setGoal] = useState<'Awareness' | 'Engagement' | 'Conversions'>('Engagement');

  // AI NLP Simulation State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isAiOptimizing, setIsAiOptimizing] = useState(false);

  // Load template brief
  const handleLoadTemplate = (index: number) => {
    const brief = DEMO_BRIEFS[index];
    setTitle(brief.title);
    setCategory(brief.category);
    setPlatform(brief.platform_preference);
    setAgeRanges(brief.target_age_range);
    setGender(brief.target_gender);
    setGeos(brief.target_geo.join(', '));
    setLanguages(brief.target_languages || ['English']);
    setGoal(brief.campaign_goal);

    // Dynamic budget currency alignment
    if (currency === 'INR') {
      setBudget(brief.budget * (index === 1 ? 83 : 1)); // scale if template budget was in USD
    } else {
      setBudget(brief.budget / (index === 0 || index === 2 ? 83 : 1)); // scale if template was in INR
    }
    setStep(3);
  };

  // Simulate AI Brief NLP Parser Extraction
  const handleAIExtract = () => {
    if (!aiPrompt.trim()) return;
    setIsAiOptimizing(true);
    
    setTimeout(() => {
      const text = aiPrompt.toLowerCase();
      
      // 1. Niche/Category
      if (text.includes('skin') || text.includes('beauty') || text.includes('cream')) {
        setCategory('Skincare');
      } else if (text.includes('game') || text.includes('gaming') || text.includes('esports')) {
        setCategory('Gaming');
      } else if (text.includes('fit') || text.includes('gym') || text.includes('workout')) {
        setCategory('Fitness');
      } else if (text.includes('tech') || text.includes('phone') || text.includes('gadget')) {
        setCategory('Tech');
      } else if (text.includes('travel') || text.includes('trip') || text.includes('vacation')) {
        setCategory('Travel');
      }

      // 2. Goal
      if (text.includes('sale') || text.includes('conversion') || text.includes('purchase')) {
        setGoal('Conversions');
      } else if (text.includes('reach') || text.includes('aware') || text.includes('brand')) {
        setGoal('Awareness');
      } else {
        setGoal('Engagement');
      }

      // 3. Platform
      if (text.includes('youtube')) setPlatform('YouTube');
      else if (text.includes('tiktok')) setPlatform('TikTok');
      else if (text.includes('instagram') || text.includes('reel')) setPlatform('Instagram');

      // 4. Age groups
      const extractedAges: (keyof AgeSplit)[] = [];
      if (text.includes('teen') || text.includes('13')) extractedAges.push('13-17');
      if (text.includes('young') || text.includes('18') || text.includes('college')) extractedAges.push('18-24');
      if (text.includes('adult') || text.includes('25') || text.includes('millennial')) extractedAges.push('25-34');
      if (extractedAges.length > 0) setAgeRanges(extractedAges);

      // 5. Gender
      if (text.includes('woman') || text.includes('female') || text.includes('girl')) setGender('Female');
      else if (text.includes('man') || text.includes('male') || text.includes('guy')) setGender('Male');
      else setGender('All');

      // 6. Geos
      const locations: string[] = [];
      if (text.includes('mumbai') || text.includes('maharashtra')) locations.push('Maharashtra');
      if (text.includes('delhi') || text.includes('ncr')) locations.push('Delhi NCR');
      if (text.includes('bangalore') || text.includes('karnataka')) locations.push('Karnataka');
      if (text.includes('usa') || text.includes('america') || text.includes('ny') || text.includes('california')) locations.push('California');
      if (locations.length > 0) setGeos(locations.join(', '));

      // 7. Languages
      const langs: string[] = [];
      if (text.includes('hindi')) langs.push('Hindi');
      if (text.includes('english')) langs.push('English');
      if (text.includes('tamil')) langs.push('Tamil');
      if (text.includes('telugu')) langs.push('Telugu');
      if (langs.length > 0) setLanguages(langs);

      // 8. Budget
      const budgetMatch = text.match(/(?:rs\.?|₹|\$)\s?(\d+[,.]?\d*k?)/);
      if (budgetMatch) {
        let valStr = budgetMatch[1].replace(',', '');
        let value = 0;
        if (valStr.endsWith('k')) {
          value = parseFloat(valStr) * 1000;
        } else {
          value = parseFloat(valStr);
        }
        if (value > 100) setBudget(value);
      }

      setTitle('AI Optimized Campaign Brief');
      setIsAiOptimizing(false);
      setStep(3); // skip straight to review
    }, 1100);
  };

  const handleToggleAge = (age: keyof AgeSplit) => {
    if (ageRanges.includes(age)) {
      if (ageRanges.length > 1) {
        setAgeRanges(ageRanges.filter(a => a !== age));
      }
    } else {
      setAgeRanges([...ageRanges, age].sort());
    }
  };

  const handleToggleLanguage = (lang: string) => {
    if (languages.includes(lang)) {
      if (languages.length > 1) {
        setLanguages(languages.filter(l => l !== lang));
      }
    } else {
      setLanguages([...languages, lang]);
    }
  };

  const handleEasySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Map simplified fields to standard parameters
    let mappedCategory = 'Skincare';
    if (easyBusiness === 'Restaurant') mappedCategory = 'Food';
    else if (easyBusiness === 'Fashion') mappedCategory = 'Fashion';
    else if (easyBusiness === 'Fitness') mappedCategory = 'Fitness';
    else if (easyBusiness === 'Tech') mappedCategory = 'Tech';

    let mappedAges: (keyof AgeSplit)[] = ['18-24'];
    let mappedGender: 'Female' | 'Male' | 'All' = 'All';
    if (easyAudience === 'Youth') {
      mappedAges = ['18-24'];
    } else if (easyAudience === 'Teenagers') {
      mappedAges = ['13-17'];
    } else if (easyAudience === 'Adults') {
      mappedAges = ['25-34', '35-44'];
    } else if (easyAudience === 'Women') {
      mappedGender = 'Female';
      mappedAges = ['18-24', '25-34'];
    } else if (easyAudience === 'Men') {
      mappedGender = 'Male';
      mappedAges = ['18-24', '25-34'];
    } else if (easyAudience === 'All') {
      mappedAges = ['18-24', '25-34', '35-44'];
    }

    let mappedGeos = ['India'];
    let mappedLangs = ['English', 'Hindi'];
    if (easyLocation === 'Mumbai / Maharashtra') {
      mappedGeos = ['Maharashtra'];
      mappedLangs = ['Hindi', 'English'];
    } else if (easyLocation === 'Bangalore / Karnataka') {
      mappedGeos = ['Karnataka'];
      mappedLangs = ['English', 'Kannada'];
    } else if (easyLocation === 'Chennai / Tamil Nadu') {
      mappedGeos = ['Tamil Nadu'];
      mappedLangs = ['Tamil', 'English'];
    } else if (easyLocation === 'Hyderabad / Telangana') {
      mappedGeos = ['Telangana'];
      mappedLangs = ['Telugu', 'English'];
    } else if (easyLocation === 'Delhi NCR') {
      mappedGeos = ['Delhi NCR'];
      mappedLangs = ['Hindi', 'English'];
    }

    const finalBrief: CampaignBrief = {
      title: `Campaign for ${easyBusiness} in ${easyLocation}`,
      category: mappedCategory,
      target_age_range: mappedAges,
      target_gender: mappedGender,
      target_geo: mappedGeos,
      target_languages: mappedLangs,
      platform_preference: 'All',
      budget: Number(easyBudgetPreset),
      campaign_goal: mappedCategory === 'Food' || mappedCategory === 'Fashion' ? 'Engagement' : 'Conversions',
      is_easy_mode: true,
      easy_audience_desc: easyAudience,
      easy_location_desc: easyLocation
    };
    onSubmit(finalBrief);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalBrief: CampaignBrief = {
      title: title || `${category} Campaign - ${goal}`,
      category,
      target_age_range: ageRanges,
      target_gender: gender,
      target_geo: geos.split(',').map(g => g.trim()).filter(Boolean),
      target_languages: languages,
      platform_preference: platform,
      budget: Number(budget),
      campaign_goal: goal
    };
    onSubmit(finalBrief);
  };

  const totalSteps = 3;

  return (
    <div className="w-full max-w-3xl mx-auto glass-panel rounded-2xl border border-border-dark p-6 sm:p-8 relative overflow-hidden">
      {/* Background glow decorator */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-glow-violet rounded-full blur-3xl pointer-events-none"></div>
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-display font-bold text-slate-100 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-brand-primary" /> Create Campaign Brief
          </h2>
          <p className="text-xs text-slate-400">Target regional regional demographics, languages, and track forecasting metrics</p>
        </div>
        
        {/* Templates */}
        <div className="flex flex-wrap gap-1.5">
          {DEMO_BRIEFS.map((brief, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => handleLoadTemplate(idx)}
              className="text-[10px] px-2.5 py-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-brand-primary/20 hover:border-brand-primary/40 text-slate-300 transition-all font-medium"
            >
              🚀 {brief.category}
            </button>
          ))}
        </div>
      </div>

      {/* Mode Switcher Tabs */}
      <div className="flex bg-slate-900 border border-white/5 rounded-xl p-1 gap-1 mb-6">
        <button
          type="button"
          onClick={() => {
            setIsEasyMode(true);
            setStep(1);
          }}
          className={`flex-1 py-2 rounded-lg text-xs font-bold text-center transition-all cursor-pointer ${
            isEasyMode
              ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          ✨ Easy Mode (For Local & Small Businesses)
        </button>
        <button
          type="button"
          onClick={() => setIsEasyMode(false)}
          className={`flex-1 py-2 rounded-lg text-xs font-bold text-center transition-all cursor-pointer ${
            !isEasyMode
              ? 'bg-brand-primary text-white shadow-md shadow-brand-primary/20'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          ⚙️ Advanced Mode (For Marketing Agencies)
        </button>
      </div>

      {isEasyMode ? (
        <form onSubmit={handleEasySubmit} className="space-y-6 animate-fadeIn">
          
          {/* AI Voice & Language Assistant Widget */}
          <div className="bg-brand-primary/5 border border-brand-primary/10 rounded-xl p-4 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <button
                type="button"
                onClick={startVoiceRecording}
                className={`w-10 h-10 rounded-full flex items-center justify-center transition-all flex-shrink-0 ${
                  isListening
                    ? 'bg-rose-500 animate-pulse text-white shadow-lg shadow-rose-500/20'
                    : 'bg-brand-primary/20 border border-brand-primary/40 text-brand-primary hover:bg-brand-primary/30'
                }`}
              >
                {isListening ? (
                  <span className="w-2.5 h-2.5 rounded-full bg-white animate-ping"></span>
                ) : (
                  <span className="text-sm">🎙️</span>
                )}
              </button>
              <div className="min-w-0">
                <span className="text-[10px] uppercase font-extrabold text-slate-400 block tracking-wider">
                  {isHinglish ? '🗣️ बोल कर मैच करें / AI Voice Matching' : '🗣️ Speak to Match / AI Voice Matcher'}
                </span>
                <p className="text-[11px] text-slate-500 mt-0.5 truncate max-w-xs md:max-w-md">
                  {transcript || (isHinglish 
                    ? 'माइक दबाकर बोलें। जैसे: "मुंबई में कपड़े की दुकान का बजट दस हजार है"' 
                    : 'Describe your shop campaign. E.g. "Delhi NCR food bloggers budget 10k"')}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1.5 self-end sm:self-auto flex-shrink-0">
              <span className="text-[10px] text-slate-400 font-bold uppercase">Language:</span>
              <button
                type="button"
                onClick={() => setIsHinglish(!isHinglish)}
                className={`px-3 py-1 rounded-lg text-[10px] font-bold border transition-all ${
                  isHinglish 
                    ? 'bg-brand-secondary/20 border-brand-secondary text-brand-secondary' 
                    : 'bg-white/5 border-white/10 text-slate-400'
                }`}
              >
                {isHinglish ? '🇮🇳 Hinglish' : '🇬🇧 English'}
              </button>
            </div>
          </div>

          {/* Step 1: Business Type */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              {isHinglish ? '1. आप क्या बेचते हैं? (Business Niche)' : '1. What kind of business do you run?'}
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
              {[
                { value: 'Skincare', label: '🧼 Cosmetics / Skincare', labelHi: '🧼 कॉस्मेटिक्स / क्रीम' },
                { value: 'Restaurant', label: '🍔 Restaurant / Cafe', labelHi: '🍔 रेस्टोरेंट / ढाबा' },
                { value: 'Fashion', label: '👗 Fashion / Apparel', labelHi: '👗 कपड़े / बुटीक' },
                { value: 'Fitness', label: '💪 Gym / Fitness', labelHi: '💪 जिम / कसरत' },
                { value: 'Tech', label: '💻 Tech / Gadgets', labelHi: '💻 मोबाइल / कंप्यूटर' }
              ].map(item => (
                <button
                  key={item.value}
                  type="button"
                  onClick={() => setEasyBusiness(item.value as any)}
                  className={`p-3 rounded-xl border text-center font-bold text-[10px] sm:text-xs flex flex-col justify-center items-center gap-1.5 min-h-[72px] transition-all cursor-pointer ${
                    easyBusiness === item.value
                      ? 'bg-brand-primary border-brand-primary text-white shadow-lg shadow-brand-primary/10'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <span className="text-center">{isHinglish ? item.labelHi : item.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Step 2: Target Audience & Location */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                {isHinglish ? '2. आपके ग्राहक कौन हैं? (Audience)' : '2. Who is your main target audience?'}
              </label>
              <select
                value={easyAudience}
                onChange={e => setEasyAudience(e.target.value as any)}
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary cursor-pointer"
              >
                {isHinglish ? (
                  <>
                    <option value="Youth">🎓 कॉलेज के बच्चे व युवा (18-24)</option>
                    <option value="Teenagers">🎒 स्कूल के बच्चे (13-17)</option>
                    <option value="Adults">🏢 काम करने वाले लोग (25-44)</option>
                    <option value="Women">👩 केवल महिलाएं (Women)</option>
                    <option value="Men">👨 केवल पुरुष (Men)</option>
                    <option value="All">🌍 सभी लोग / कोई भी (All)</option>
                  </>
                ) : (
                  <>
                    <option value="Youth">🎓 College Students & Youth (18-24)</option>
                    <option value="Teenagers">🎒 School Teenagers (13-17)</option>
                    <option value="Adults">🏢 Working Professionals (25-44)</option>
                    <option value="Women">👩 Women / Girls Only</option>
                    <option value="Men">👨 Men / Boys Only</option>
                    <option value="All">🌍 Everyone / All Demographics</option>
                  </>
                )}
              </select>
            </div>

            <div className="space-y-2">
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
                {isHinglish ? '3. दुकान या ग्राहक कहाँ हैं? (Location)' : '3. Where are your customers located?'}
              </label>
              <select
                value={easyLocation}
                onChange={e => setEasyLocation(e.target.value)}
                className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary cursor-pointer"
              >
                {isHinglish ? (
                  <>
                    <option value="All India">🇮🇳 पूरे भारत में (National)</option>
                    <option value="Mumbai / Maharashtra">🌆 मुंबई व महाराष्ट्र (Local)</option>
                    <option value="Bangalore / Karnataka">🌳 बैंगलोर व कर्नाटक (Local)</option>
                    <option value="Chennai / Tamil Nadu">🛕 चेन्नई व तमिल नाडु (Local)</option>
                    <option value="Hyderabad / Telangana">🕌 हैदराबाद व तेलंगाना (Local)</option>
                    <option value="Delhi NCR">🏛️ दिल्ली NCR (Local)</option>
                  </>
                ) : (
                  <>
                    <option value="All India">🇮🇳 All India (National Audience)</option>
                    <option value="Mumbai / Maharashtra">🌆 Mumbai & Maharashtra (Local)</option>
                    <option value="Bangalore / Karnataka">🌳 Bangalore & Karnataka (Local)</option>
                    <option value="Chennai / Tamil Nadu">🛕 Chennai & Tamil Nadu (Local)</option>
                    <option value="Hyderabad / Telangana">🕌 Hyderabad & Telangana (Local)</option>
                    <option value="Delhi NCR">🏛️ Delhi NCR (Local)</option>
                  </>
                )}
              </select>
            </div>
          </div>

          {/* Step 3: Preset Budget options */}
          <div className="space-y-2.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-slate-400">
              {isHinglish ? '4. आपका कुल बजट (Campaign Budget)' : '4. Choose your maximum campaign budget'} ({currency})
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {(currency === 'INR' ? [5000, 10000, 25000, 50000] : [100, 250, 500, 1000]).map(val => (
                <button
                  key={val}
                  type="button"
                  onClick={() => setEasyBudgetPreset(val)}
                  className={`px-4 py-3 rounded-xl border text-center font-extrabold text-xs transition-all cursor-pointer ${
                    easyBudgetPreset === val
                      ? 'bg-brand-secondary border-brand-secondary text-white shadow-lg shadow-brand-secondary/15'
                      : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                  }`}
                >
                  {currency === 'INR' ? '₹' : '$'}{val.toLocaleString()}
                  <span className="block text-[8px] font-normal text-slate-500 mt-0.5">
                    {val <= (currency === 'INR' ? 10000 : 250) 
                      ? (isHinglish ? 'छोटा प्रचार (Micro)' : 'Micro Campaign') 
                      : (isHinglish ? 'बड़ा प्रचार (Growth)' : 'Growth Plan')}
                  </span>
                </button>
              ))}
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-4 border-t border-white/5 flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-brand-primary/20 transition-all cursor-pointer"
            >
              {isHinglish ? 'क्रिएटर्स ढूँढें' : 'Find Matching Influencers'} <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </form>
      ) : (
        <>
          {/* AI Prompt Input (Simulated AI Brief Optimizer) */}
          {step === 1 && (
            <div className="border border-brand-primary/20 bg-brand-primary/5 rounded-xl p-4 mb-6 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-200">
                <BrainCircuit className="w-4 h-4 text-brand-primary animate-pulse" />
                <span>AI Brief Optimizer</span>
                <span className="text-[10px] font-normal text-slate-500">(Auto-fill parameters using natural language)</span>
              </div>
              <div className="flex gap-2">
                <textarea
                  placeholder="e.g. We are launching a wellness organic cosmetics line in Mumbai & Bangalore, targeting young college women on Instagram. Budget is Rs. 150k for conversions."
                  value={aiPrompt}
                  onChange={e => setAiPrompt(e.target.value)}
                  className="flex-1 min-h-[50px] bg-slate-950/60 border border-white/10 rounded-lg p-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary resize-none placeholder:text-slate-700"
                />
                <button
                  type="button"
                  onClick={handleAIExtract}
                  disabled={isAiOptimizing || !aiPrompt.trim()}
                  className="px-4 rounded-lg bg-brand-primary hover:brightness-110 disabled:opacity-50 text-white font-bold text-xs flex flex-col justify-center items-center gap-1 transition-all"
                >
                  {isAiOptimizing ? (
                    <RefreshCcw className="w-4 h-4 animate-spin" />
                  ) : (
                    <>
                      <span>Extract</span>
                      <span>Parameters</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          )}

          {/* Progress Bar */}
          <div className="w-full bg-white/5 h-1 rounded-full mb-6 overflow-hidden">
            <div 
              className="bg-gradient-to-r from-brand-primary to-brand-secondary h-full transition-all duration-300"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            ></div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* STEP 1: Basic Campaign Details */}
            {step === 1 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Campaign Title</label>
                    <input
                      type="text"
                      placeholder="e.g. Summer Product Launch"
                      value={title}
                      onChange={e => setTitle(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary transition-all placeholder:text-slate-600"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Industry Niche</label>
                    <select
                      value={category}
                      onChange={e => setCategory(e.target.value)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary transition-all"
                    >
                      {['Skincare', 'Beauty', 'Tech', 'Fitness', 'Wellness', 'Travel', 'Fashion', 'Gaming', 'Food'].map(cat => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3">Target Social Platform</label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {['Instagram', 'TikTok', 'YouTube', 'All'].map(plat => (
                      <button
                        key={plat}
                        type="button"
                        onClick={() => setPlatform(plat as any)}
                        className={`px-4 py-2.5 rounded-xl border text-center font-bold text-xs transition-all ${
                          platform === plat
                            ? 'bg-brand-primary border-brand-primary text-white shadow-lg shadow-brand-primary/25'
                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10 hover:border-white/20'
                        }`}
                      >
                        {plat}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {/* STEP 2: Target Demographics & Vernacular Languages */}
            {step === 2 && (
              <div className="space-y-6 animate-fadeIn">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <Users className="w-3.5 h-3.5 text-brand-primary" /> Target Age Distribution
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                    {(['13-17', '18-24', '25-34', '35-44', '45+'] as (keyof AgeSplit)[]).map(age => (
                      <button
                        key={age}
                        type="button"
                        onClick={() => handleToggleAge(age)}
                        className={`px-3 py-2.5 rounded-xl border text-center text-xs font-bold transition-all ${
                          ageRanges.includes(age)
                            ? 'bg-brand-secondary border-brand-secondary text-white'
                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {age}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-3 flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-brand-primary" /> Target Languages (Indian & Global)
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {['English', 'Hindi', 'Tamil', 'Telugu', 'Kannada', 'Bengali', 'German', 'Spanish'].map(lang => (
                      <button
                        key={lang}
                        type="button"
                        onClick={() => handleToggleLanguage(lang)}
                        className={`px-3 py-2 rounded-lg border text-center text-xs font-bold transition-all ${
                          languages.includes(lang)
                            ? 'bg-brand-primary/20 border-brand-primary text-brand-primary'
                            : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                        }`}
                      >
                        {lang}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target Gender Split</label>
                    <div className="grid grid-cols-3 gap-2">
                      {['Female', 'Male', 'All'].map(g => (
                        <button
                          key={g}
                          type="button"
                          onClick={() => setGender(g as any)}
                          className={`px-3 py-2 rounded-xl border text-center text-xs font-bold transition-all ${
                            gender === g
                              ? 'bg-brand-primary border-brand-primary text-white'
                              : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          {g}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Target States/Cities (Comma Separated)</label>
                    <input
                      type="text"
                      placeholder="e.g. Maharashtra, Karnataka, Delhi"
                      value={geos}
                      onChange={e => setGeos(e.target.value)}
                      className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary transition-all placeholder:text-slate-600"
                      required
                    />
                  </div>
                </div>
              </div>
            )}

            {/* STEP 3: Budget & Goals */}
            {step === 3 && (
              <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <Target className="w-3.5 h-3.5 text-brand-primary" /> Campaign KPI Goal
                    </label>
                    <select
                      value={goal}
                      onChange={e => setGoal(e.target.value as any)}
                      className="w-full bg-slate-900 border border-white/10 rounded-xl px-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary transition-all"
                    >
                      <option value="Awareness">Awareness (Maximize Reach)</option>
                      <option value="Engagement">Engagement (Maximize Interaction)</option>
                      <option value="Conversions">Conversions (Maximize Purchases)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1.5">
                      <DollarSign className="w-3.5 h-3.5 text-brand-primary" /> Campaign Budget ({currency})
                    </label>
                    <div className="relative">
                      <span className="absolute left-4 top-3.5 text-xs font-bold text-slate-500">
                        {currency === 'INR' ? '₹' : '$'}
                      </span>
                      <input
                        type="number"
                        min="10"
                        max="10000000"
                        value={budget}
                        onChange={e => setBudget(Number(e.target.value))}
                        className="w-full bg-white/5 border border-white/10 rounded-xl pl-8 pr-4 py-2.5 text-xs text-slate-200 focus:outline-none focus:border-brand-primary transition-all"
                        required
                      />
                    </div>
                  </div>
                </div>

                <div className="bg-white/2 border border-white/5 rounded-xl p-4 space-y-3 text-xs">
                  <h4 className="font-bold text-slate-300">Campaign Brief Checklist</h4>
                  <div className="grid grid-cols-2 gap-y-2 text-slate-400">
                    <div>Category: <span className="text-slate-200 font-semibold">{category}</span></div>
                    <div>Platform: <span className="text-slate-200 font-semibold">{platform}</span></div>
                    <div>Budget: <span className="text-slate-200 font-semibold">{currency === 'INR' ? '₹' : '$'}{budget.toLocaleString()}</span></div>
                    <div>Goal: <span className="text-brand-accent font-bold">{goal}</span></div>
                    <div>Languages: <span className="text-slate-200 font-semibold">{languages.join(', ')}</span></div>
                    <div>Geos: <span className="text-slate-200 font-semibold">{geos}</span></div>
                  </div>
                </div>
              </div>
            )}

            {/* Buttons */}
            <div className="flex justify-between items-center pt-4 border-t border-white/10">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(step - 1)}
                  className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-all font-bold text-xs cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
              ) : (
                <div></div>
              )}

              {step < totalSteps ? (
                <button
                  type="button"
                  onClick={() => setStep(step + 1)}
                  className="flex items-center gap-1.5 px-5 py-2 rounded-xl bg-brand-primary hover:bg-brand-primary/80 text-white shadow-lg shadow-brand-primary/20 transition-all font-bold text-xs ml-auto cursor-pointer"
                >
                  Next <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-r from-brand-primary to-brand-secondary hover:brightness-110 text-white font-bold text-xs shadow-lg shadow-brand-primary/30 transition-all cursor-pointer"
                >
                  Discover Matches <Sparkles className="w-4 h-4" />
                </button>
              )}
            </div>
          </form>
        </>
      )}
    </div>
  );
};
