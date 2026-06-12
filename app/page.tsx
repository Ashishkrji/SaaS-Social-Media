'use client';

import React, { useState, useEffect } from 'react';
import { 
  Instagram, 
  Facebook, 
  Linkedin, 
  Sparkles, 
  AlertTriangle, 
  CheckCircle, 
  TrendingUp, 
  Target, 
  Award, 
  PenTool, 
  FileText, 
  RefreshCw, 
  Settings, 
  Copy, 
  Plus, 
  Search, 
  HelpCircle, 
  Check, 
  Calendar, 
  ChevronRight, 
  Download, 
  Layout, 
  Users, 
  Flame, 
  Zap, 
  AlertCircle, 
  Heart, 
  MessageSquare, 
  Printer, 
  Eye, 
  Cpu,
  UserCheck,
  Briefcase,
  Share2,
  FileCheck,
  Code,
  DollarSign,
  Globe,
  Layers,
  Radio,
  PlayCircle,
  Hash
} from 'lucide-react';
import { PRESET_PROFILES, SocialProfile } from '@/lib/presets';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, BarChart, Bar } from 'recharts';

interface AuditResponse {
  overall_score: number;
  grade: string;
  platform: string;
  profile_details: {
    name: string;
    handle: string;
    bio: string;
    followers: number;
    following: number;
    posts_count: number;
    website: string;
  };
  category_scores: Array<{
    name: string;
    score: number;
    maxScore: number;
    assessment: string;
  }>;
  issues: Array<{
    id: string;
    severity: string;
    issue: string;
    hinglishTitle: string;
    recommendation: string;
    hinglishRecommendation: string;
  }>;
  ai_recommendations: {
    bio_optimization_suggestions: string[];
    bio_rewrites: string[];
    headline_rewrites: string[];
    seo_keywords: string[];
    growth_strategy: string[];
    lead_generation_campaigns: string[];
    thirty_day_plan: Array<{
      day: number;
      theme: string;
      postTitle: string;
      description: string;
      captions_hinglish_hook: string;
      recommended_hashtags: string;
    }>;
  };
}

interface PostAnalysisResult {
  readability_score_out_of_100: number;
  virality_meter_percentage: number;
  overall_critique: string;
  qualitative_checks: Array<{
    name: string;
    status: string;
    feedback: string;
  }>;
  structural_rephrasings: {
    proposed_cta: string;
    alternative_hooks: string[];
  };
  hashtag_audit: {
    quantity_count: number;
    assessment: string;
    recommended_hashtags: string[];
  };
  hinglish_tips: string[];
}

export default function SocialAuditorApp() {
  // SaaS Website viewport states: 'landing' | 'login' | 'signup' | 'app'
  const [viewport, setViewport] = useState<string>('landing');

  // Contact / Newsletter interactive state
  const [newsletterEmail, setNewsletterEmail] = useState<string>('');
  const [newsletterSubscribed, setNewsletterSubscribed] = useState<boolean>(false);
  const [contactName, setContactName] = useState<string>('');
  const [contactEmail, setContactEmail] = useState<string>('');
  const [contactMsg, setContactMsg] = useState<string>('');
  const [contactSubmitted, setContactSubmitted] = useState<boolean>(false);

  // Authentication states
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');
  const [authFullName, setAuthFullName] = useState<string>('');
  const [authBusinessName, setAuthBusinessName] = useState<string>('');
  const [authTermsChecked, setAuthTermsChecked] = useState<boolean>(false);
  const [authIsLoading, setAuthIsLoading] = useState<boolean>(false);
  const [authError, setAuthErrorState] = useState<string>('');

  // Interactive mockup state inside the landing page
  const [demoSelectedTab, setDemoSelectedTab] = useState<'growth' | 'engagement' | 'audits'>('growth');

  // Navigation & Core tab states
  const [activeTab, setActiveTab ] = useState<string>('run-audit');
  
  // Custom or preset input control state
  const [selectedPresetKey, setSelectedPresetKey] = useState<string>('socialpilot_corp');
  const [inputProfile, setInputProfile] = useState<SocialProfile>(PRESET_PROFILES.socialpilot_corp);
  
  // Manual text entry state instead of preset
  const [manualMode, setManualMode] = useState<boolean>(false);
  const [typedHandle, setTypedHandle] = useState<string>('');
  const [typedName, setTypedName] = useState<string>('');
  const [typedBio, setTypedBio] = useState<string>('');
  const [typedPlatform, setTypedPlatform] = useState<'instagram' | 'facebook_profile' | 'facebook_page' | 'linkedin' | 'twitter_x' | 'threads' | 'tiktok' | 'pinterest' | 'youtube'>('instagram');
  const [typedFollowers, setTypedFollowers] = useState<number>(5000);
  const [typedWebsite, setTypedWebsite] = useState<string>('');
  const [typedPostCount, setTypedPostCount] = useState<number>(45);
  const [pastedJson, setPastedJson] = useState<string>('');
  const [jsonError, setJsonError] = useState<string>('');

  // SaaS brand identity states
  const [brandName, setBrandName] = useState<string>('SocialPilot Labs');
  const [brandVoice, setBrandVoice] = useState<string>('Professional, Modern & Insightful (Data-Driven)');
  const [brandPlatform, setBrandPlatform] = useState<string>('instagram');
  const [brandPillars, setBrandPillars] = useState<string>('AI Social Hacks, Audit Diagnostic Teardowns, Engagement Optimization, Organic Audience Conversion');
  const [isGeneratingBrand, setIsGeneratingBrand] = useState<boolean>(false);
  const [brandOutput, setBrandOutput] = useState<any>(null);
  const [brandError, setBrandError] = useState<string>('');

  // Bulk cross-platform repurposer states
  const [generatorText, setGeneratorText] = useState<string>('Traditional social tools only schedule static posts. SocialPilot AI breaks boundaries with automatic profile scoring models, cross-platform caption conversion, and competitive intelligence diagnostics.');
  const [isRepurposing, setIsRepurposing] = useState<boolean>(false);
  const [repurposeOutput, setRepurposeOutput] = useState<any>(null);
  const [repurposeError, setRepurposeError] = useState<string>('');

  // Hashtag Discovery states
  const [hashtagSearch, setHashtagSearch] = useState<string>('socialpilot');

  // Subscription Builder states
  const [isAnnualBilling, setIsAnnualBilling] = useState<boolean>(false);
  const [pricingCurrency, setPricingCurrency] = useState<'USD' | 'INR'>('INR');

  // Loaded audit report
  const [auditResult, setAuditResult] = useState<AuditResponse | null>(null);
  const [isLoadingAudit, setIsLoadingAudit] = useState<boolean>(false);
  const [auditError, setAuditError] = useState<string>('');
  const [loadingProgressText, setLoadingProgressText] = useState<string>('');

  // Post sandbox states
  const [postSandboxText, setPostSandboxText] = useState<string>(
    "Are you using old social tools that only queue posts without telling you why your engagement is down? It's time to upgrade. SocialPilot AI analyzes your layout conversion funnel with Gemini models."
  );
  const [postSandboxPlatform, setPostSandboxPlatform] = useState<string>('instagram');
  const [postSandboxAudience, setPostSandboxAudience] = useState<string>('B2B Tech Founders & Marketing Teams');
  const [postAnalysis, setPostAnalysis] = useState<PostAnalysisResult | null>(null);
  const [isAnalyzingPost, setIsAnalyzingPost] = useState<boolean>(false);
  const [postError, setPostError] = useState<string>('');

  // Live optimize/Direct Fixing features
  const [fixEditableBio, setFixEditableBio] = useState<string>('');
  const [bioOptimizedScore, setBioOptimizedScore] = useState<number | null>(null);
  const [bioScoreIsFixing, setBioScoreIsFixing] = useState<boolean>(false);

  // Completed items trackers (local checks)
  const [resolvedIssues, setResolvedIssues] = useState<string[]>([]);
  const [activeDayPlan, setActiveDayPlan] = useState<number>(1);
  const [copiedNotification, setCopiedNotification] = useState<string>('');

  // Report Exporter states
  const [companyName, setCompanyName] = useState<string>('SocialPilot Labs');
  const [hideWatermark, setHideWatermark] = useState<boolean>(false);
  const [savedAuditsList, setSavedAuditsList] = useState<AuditResponse[]>([]);

  // Trigger loading feedback animation cycle
  useEffect(() => {
    if (!isLoadingAudit) return;
    const progressMessages = [
      "🔄 Initializing Apify scraper simulation channels...",
      "🔍 Extracting biographical tags and SEO elements...",
      "📈 Calculating Engagement-to-Follower metrics...",
      "🎨 Auditing visual theme consistency and logo presence...",
      "🤖 Consulting Gemini AI model for Hinglish recommendations...",
      "📋 Formatting action calendar structure...",
      "✨ Wrapping finalized report..."
    ];
    let index = 0;
    Promise.resolve().then(() => {
      setLoadingProgressText(progressMessages[0]);
    });
    const interval = setInterval(() => {
      index = (index + 1) % progressMessages.length;
      setLoadingProgressText(progressMessages[index]);
    }, 2000);
    return () => clearInterval(interval);
  }, [isLoadingAudit]);

  // Load Saved Audits from local storage on component mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('social_media_ai_audits');
      if (stored) {
        Promise.resolve().then(() => {
          setSavedAuditsList(JSON.parse(stored));
        });
      }
    } catch (e) {
      console.error(e);
    }
  }, []);

  // Update input profile when preset changes
  const handlePresetSelect = (key: string) => {
    setSelectedPresetKey(key);
    setInputProfile(PRESET_PROFILES[key]);
    setManualMode(false);
  };

  const handlePastedJsonChange = (val: string) => {
    setPastedJson(val);
    if (!val.trim()) {
      setJsonError('');
      return;
    }
    try {
      const parsed = JSON.parse(val);
      // Try to intelligently detect fields
      const name = parsed.name || parsed.pageName || parsed.username || 'Scraped Profile';
      const handle = parsed.username || parsed.handle || parsed.pageName || '@scraped';
      const bio = parsed.bio || parsed.about || parsed.description || '';
      const followers = parsed.followersCount || parsed.followers || parsed.likes || 1500;
      const website = parsed.externalUrl || parsed.website || '';
      const postsCount = parsed.postsCount || parsed.posts?.length || 10;
      
      setTypedName(name);
      setTypedHandle(handle);
      setTypedBio(bio);
      setTypedFollowers(followers);
      setTypedWebsite(website);
      setTypedPostCount(postsCount);
      setJsonError('');
    } catch (err) {
      setJsonError('⚠️ Invalid JSON structure. Paste the exact array/object scraped from Apify.');
    }
  };

  // Run the primary audit
  const runProfileAudit = async () => {
    setIsLoadingAudit(true);
    setAuditError('');
    setResolvedIssues([]);
    setBioOptimizedScore(null);
    
    // Choose active dataset based on mode
    const finalProfileData = manualMode ? {
      name: typedName || 'Custom Local Business',
      handle: typedHandle || '@custom',
      bio: typedBio || 'No biography text found.',
      followers: typedFollowers,
      following: 250,
      posts_count: typedPostCount,
      website: typedWebsite
    } : {
      name: inputProfile.name,
      handle: inputProfile.handle,
      bio: inputProfile.bio,
      followers: inputProfile.followers,
      following: inputProfile.following,
      posts_count: inputProfile.postsCount,
      website: inputProfile.website || ''
    };

    const finalPlatform = manualMode ? typedPlatform : inputProfile.platform;

    try {
      const response = await fetch('/api/audit', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          platform: finalPlatform,
          profileData: finalProfileData,
          customText: JSON.stringify(manualMode ? null : inputProfile.recentPosts)
        })
      });

      const data = await response.json();
      
      if (!response.ok) {
        throw new Error(data.error || "Failed to parse API responses.");
      }

      setAuditResult(data);
      setFixEditableBio(data.profile_details?.bio || finalProfileData.bio);

      // Save into historical state list
      const updatedList = [data, ...savedAuditsList.filter(item => item.profile_details?.handle !== data.profile_details?.handle)].slice(0, 8);
      setSavedAuditsList(updatedList);
      localStorage.setItem('social_media_ai_audits', JSON.stringify(updatedList));

      // Auto route to results tab
      setActiveTab('dashboard');
    } catch (err: any) {
      console.error(err);
      setAuditError(err.message || "Something went wrong during analysis.");
    } finally {
      setIsLoadingAudit(false);
    }
  };

  // Run Post analytical sandbox
  const runPostAnalysis = async () => {
    setIsAnalyzingPost(true);
    setPostError('');
    try {
      const response = await fetch('/api/post-analyzer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          captionText: postSandboxText,
          platform: postSandboxPlatform,
          targetAudience: postSandboxAudience
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Post analysis endpoint returned an error.");
      }
      setPostAnalysis(data);
    } catch (err: any) {
      console.error(err);
      setPostError(err.message || "Could not analyze post draft.");
    } finally {
      setIsAnalyzingPost(false);
    }
  };

  // Run Brand Voice & Pillars Map generator
  const runBrandGeneration = async () => {
    setIsGeneratingBrand(true);
    setBrandError('');
    setBrandOutput(null);
    try {
      const response = await fetch('/api/brand', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          brandName,
          brandVoice,
          brandPillars,
          primaryPlatform: brandPlatform
        })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Brand generation returned an error.");
      }
      setBrandOutput(data);
    } catch (err: any) {
      console.error(err);
      setBrandError(err.message || "Could not generate brand identity blueprint.");
    } finally {
      setIsGeneratingBrand(false);
    }
  };

  // Run Cross-Platform Content Repurposing
  const runRepurposing = async () => {
    setIsRepurposing(true);
    setRepurposeError('');
    setRepurposeOutput(null);
    try {
      const response = await fetch('/api/repurpose', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ draftText: generatorText })
      });

      const data = await response.json();
      if (!response.ok) {
        throw new Error(data.error || "Content repurposing returned an error.");
      }
      setRepurposeOutput(data);
    } catch (err: any) {
      console.error(err);
      setRepurposeError(err.message || "Could not repurpose drafted concept.");
    } finally {
      setIsRepurposing(false);
    }
  };

  // Re-audit optimized Bio (Direct Fixing Feature)
  const auditLocalBioFix = () => {
    if (!fixEditableBio || fixEditableBio.trim() === '') return;
    setBioScoreIsFixing(true);
    
    // Simulate real-time re-scrutinizing of the bio text blocks
    setTimeout(() => {
      // Calculate length
      const length = fixEditableBio.length;
      let newScore = 85; // baseline good score
      
      // Look for CTA criteria
      const hasCta = /(click|link|dm|order|visit|buy|call|👇|👉|subscribe|register)/i.test(fixEditableBio);
      
      if (length < 50) {
        newScore -= 20; // deduction for low keyword density
      }
      if (!hasCta) {
        newScore -= 15; // deduction for lack of conversions triggers
      }
      if (fixEditableBio.includes('@') || fixEditableBio.includes('#')) {
        newScore += 10; // extra points for structural links
      }

      setBioOptimizedScore(Math.min(98, Math.max(40, newScore)));
      setBioScoreIsFixing(false);
      
      // Auto toggle the issues
      if (length >= 50 && resolvedIssues.indexOf('bio_length') === -1) {
        setResolvedIssues(prev => [...prev, 'bio_length']);
      }
      if (hasCta && resolvedIssues.indexOf('missing_cta') === -1) {
        setResolvedIssues(prev => [...prev, 'missing_cta']);
      }

      // Briefly update primary details
      if (auditResult) {
        setAuditResult(prev => {
          if (!prev) return null;
          return {
            ...prev,
            profile_details: {
              ...prev.profile_details,
              bio: fixEditableBio
            }
          };
        });
      }
    }, 1200);
  };

  // Copy helper
  const copyToClipboard = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedNotification(label);
    setTimeout(() => setCopiedNotification(''), 2500);
  };

  // Simulate applying auto-fix
  const applyAutoIssueFix = (issueId: string, fixText: string) => {
    if (resolvedIssues.includes(issueId)) return;
    setResolvedIssues(prev => [...prev, issueId]);
    
    if (issueId === 'missing_cta' || issueId === 'bio_length') {
      setFixEditableBio(fixText);
    }
  };

  // Overall platform badge style
  const getSeverityColor = (sev: string) => {
    switch(sev.toLowerCase()) {
      case 'high':
      case 'critical':
        return 'bg-red-500/10 text-red-400 border border-red-500/20';
      case 'medium':
        return 'bg-amber-500/10 text-amber-300 border border-amber-500/20';
      default:
        return 'bg-blue-500/10 text-blue-300 border border-blue-500/20';
    }
  };

  // Preset platforms listing
  const getPlatformIcon = (platform: string, size = 18) => {
    switch (platform.toLowerCase()) {
      case 'instagram':
        return <Instagram size={size} className="text-orange-500" />;
      case 'facebook_profile':
      case 'facebook_page':
        return <Facebook size={size} className="text-blue-500" />;
      case 'linkedin':
        return <Linkedin size={size} className="text-sky-500" />;
      case 'twitter_x':
        return <Share2 size={size} className="text-slate-300" />;
      case 'threads':
        return <Flame size={size} className="text-pink-400" />;
      case 'tiktok':
        return <Radio size={size} className="text-cyan-400 animate-pulse" />;
      case 'pinterest':
        return <Target size={size} className="text-red-500" />;
      case 'youtube':
        return <PlayCircle size={size} className="text-red-500" />;
      default:
        return <Sparkles size={size} className="text-purple-500" />;
    }
  };

  // Circular dial calculation
  const getScoreColor = (score: number) => {
    if (score >= 90) return '#00C853'; // Excellent
    if (score >= 75) return '#FF6B00'; // Good / Premium
    if (score >= 60) return '#FF9800'; // Amber
    return '#EF5350'; // Red
  };

  // SaaS LANDING PAGE VIEW
  const renderSaaSLandingPage = () => {
    const previewGrowthData = [
      { month: 'Jan', followers: 12400, organic: 9200, competitors: 18500 },
      { month: 'Feb', followers: 16800, organic: 13000, competitors: 19800 },
      { month: 'Mar', followers: 23100, organic: 18500, competitors: 21500 },
      { month: 'Apr', followers: 35500, organic: 29000, competitors: 23000 },
      { month: 'May', followers: 48900, organic: 41200, competitors: 25400 },
      { month: 'Jun', followers: 65400, organic: 57400, competitors: 27100 },
    ];

    const previewEngagementData = [
      { platform: 'Instagram', userRate: 4.8, industryAvg: 1.2 },
      { platform: 'LinkedIn', userRate: 6.2, industryAvg: 2.1 },
      { platform: 'Twitter / X', userRate: 3.9, industryAvg: 0.9 },
      { platform: 'YouTube', userRate: 5.4, industryAvg: 1.8 },
    ];

    return (
      <div className="min-h-screen bg-[#07070f] text-slate-100 font-sans selection:bg-[#FF6B00]/30 selection:text-white overflow-x-hidden">
        {/* Sticky Header with glowing backdrop */}
        <header className="sticky top-0 z-50 w-full border-b border-[#14142b]/80 bg-[#07070f]/90 backdrop-blur-md">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center gap-3">
              <div className="bg-gradient-to-tr from-[#FF6B00] to-[#6C3483] p-2 rounded-xl text-white shadow-xl shadow-[#FF6B00]/10 flex items-center justify-center">
                <Cpu className="w-5 h-5" />
              </div>
              <span className="text-xl font-bold font-display tracking-tight text-white flex items-center gap-1">
                Social<span className="text-[#FF6B00]">Pilot</span><span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent text-xs font-mono font-bold tracking-widest ml-1 uppercase">AI</span>
              </span>
            </div>

            {/* Desktop Navbar menu */}
            <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-300">
              <a href="#features" className="hover:text-[#FF6B00] hover:scale-105 transition-all">Features</a>
              <a href="#how-it-works" className="hover:text-[#FF6B00] hover:scale-105 transition-all">How It Works</a>
              <a href="#interactive-preview" className="hover:text-[#FF6B00] hover:scale-105 transition-all">Live Preview</a>
              <a href="#pricing" className="hover:text-[#FF6B00] hover:scale-105 transition-all">Pricing Plans</a>
              <a href="#testimonials" className="hover:text-[#FF6B00] hover:scale-105 transition-all">Customer Stories</a>
            </nav>

            {/* Header Right Action CTA */}
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setViewport('login')}
                className="hidden sm:inline-block px-4 py-2 text-sm font-semibold text-slate-300 hover:text-white transition-all duration-200"
              >
                Login
              </button>
              <button 
                onClick={() => setViewport('signup')}
                className="px-5 py-2.5 rounded-xl text-sm font-bold bg-[#FF6B00] hover:bg-[#ff802b] text-white shadow-lg shadow-[#FF6B00]/10 hover:shadow-[#FF6B00]/25 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
              >
                Start Free Trial
              </button>
            </div>
          </div>
        </header>

        {/* Epic Hero Section with radial ambient lights */}
        <section className="relative pt-12 pb-24 md:pt-20 md:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex flex-col items-center text-center">
          {/* Subtle tech tag */}
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#1b122c] border border-[#2e1d51]/80 text-[#FF6B00] text-xs font-semibold mb-6 animate-fade-in font-mono">
            <Sparkles className="w-3.5 h-3.5 animate-spin-slow text-yellow-300" />
            Next-Gen Social Intelligence Engine
          </div>

          <h2 className="text-4xl sm:text-5xl md:text-6.5xl font-extrabold font-display tracking-tight text-white max-w-4xl leading-[1.1] mb-6">
            Grow Your Social Media <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF6B00] via-[#c63dc0] to-[#7C3AED]">10x Faster</span> with AI-Powered Automation
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-slate-300 max-w-3xl leading-relaxed mb-10 font-sans">
            Analyze profile layouts, generate highly engaging cross-platform content, track competitor gaps, discover viral hashtags, and automate publishing across networks.
          </p>

          {/* Core CTAs */}
          <div className="flex flex-col sm:flex-row items-center gap-4 w-full justify-center mb-16">
            <button 
              onClick={() => setViewport('signup')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-gradient-to-r from-[#FF6B00] to-[#7C3AED] hover:from-[#ff802b] hover:to-[#8c4ded] text-white shadow-xl shadow-[#FF6B00]/20 hover:shadow-[#FF6B00]/33 hover:-translate-y-0.5 transition-all duration-200"
            >
              Start Free Trial (Get 5,000 AI Credits)
            </button>
            <button 
              onClick={() => setViewport('app')}
              className="w-full sm:w-auto px-8 py-4 rounded-xl text-base font-bold bg-[#14142b] hover:bg-[#1a1a36] text-slate-200 border border-[#2e2e5c] transition-all duration-200 flex items-center justify-center gap-2 hover:border-[#FF6B00]"
            >
              <Zap className="w-4 h-4 text-[#FF6B00]" />
              Explore Premium Live Demo
            </button>
          </div>

          {/* Social Proof metrics */}
          <div className="w-full max-w-4xl border-t border-[#1a1a36] pt-10">
            <p className="text-xs font-semibold text-gray-400 uppercase tracking-widest mb-6">TRUSTED BY DIGITAL AGENCIES, CREATORS & ENTERPRISES GLOBALLY</p>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-8 items-center justify-items-center opacity-60">
              <span className="text-white font-bold font-sans tracking-tight text-base sm:text-lg">Google Partners</span>
              <span className="text-white font-bold font-sans tracking-tight text-base sm:text-lg">Canva Hubs</span>
              <span className="text-white font-bold font-sans tracking-tight text-base sm:text-lg">HubSpot</span>
              <span className="text-white font-bold font-sans tracking-tight text-base sm:text-lg">Notion Team</span>
              <span className="text-white font-bold font-sans tracking-tight text-base sm:text-lg">Shopify Corp</span>
            </div>
          </div>
        </section>

        {/* INTERACTIVE DASHBOARD PREVIEW SCREEN - Highly requested high-converting SaaS visualizer */}
        <section id="interactive-preview" className="py-20 bg-[#07070f] border-t border-b border-[#14142b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-3xl mx-auto mb-12">
              <span className="text-xs uppercase font-bold tracking-widest text-[#FF6B00] font-mono block mb-2">💎 PLATFORM EXPERIENCE</span>
              <h3 className="text-2xl sm:text-4xl font-extrabold font-display text-white tracking-tight">Interactive Platform Dashboard Sandbox</h3>
              <p className="text-slate-300 text-sm sm:text-base mt-2">Toggle the interactive sandbox options below to preview real-time responsive analytics, growth scoring model and competitive gap diagnostics.</p>
            </div>

            {/* Sandbox Container mockup with glassmorphic styling */}
            <div className="w-full max-w-5xl mx-auto bg-[#0a0a16] border border-[#23234d] rounded-2.5xl shadow-2xl p-4 sm:p-8 relative">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 h-0.5 w-1/3 bg-gradient-to-r from-transparent via-[#FF6B00] to-transparent" />
              
              {/* Mockup Top row tabs selector */}
              <div className="flex flex-wrap items-center justify-between border-b border-[#181832] pb-6 gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3.5 h-3.5 rounded-full bg-red-500/20 border border-red-500/30" />
                  <div className="w-3.5 h-3.5 rounded-full bg-yellow-500/20 border border-yellow-500/30" />
                  <div className="w-3.5 h-3.5 rounded-full bg-green-500/20 border border-green-500/30" />
                  <span className="text-xs font-mono text-gray-400 ml-2 uppercase tracking-tight">SocialPilot App Live Simulator Dashboard</span>
                </div>

                <div className="flex bg-[#0f0f26] p-1 rounded-xl border border-[#212140] gap-1 shrink-0">
                  <button 
                    onClick={() => setDemoSelectedTab('growth')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${demoSelectedTab === 'growth' ? 'bg-[#FF6B00] text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                  >
                    Follower Growth Metrics
                  </button>
                  <button 
                    onClick={() => setDemoSelectedTab('engagement')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${demoSelectedTab === 'engagement' ? 'bg-[#FF6B00] text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                  >
                    Engagement Comparison
                  </button>
                  <button 
                    onClick={() => setDemoSelectedTab('audits')}
                    className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all duration-150 ${demoSelectedTab === 'audits' ? 'bg-[#FF6B00] text-white shadow-sm' : 'text-gray-400 hover:text-white'}`}
                  >
                    AI Audits Scorecard
                  </button>
                </div>
              </div>

              {/* Dynamic view inside the sandbox mockup depending on selected state */}
              <div className="pt-8 min-h-[340px] flex flex-col justify-between">
                
                {demoSelectedTab === 'growth' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#00C853] flex items-center gap-1.5 font-bold">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#00C853] animate-ping" /> Real-Time Scraped Tracker active
                        </span>
                        <h4 className="text-lg font-bold text-white mt-1">Sustained Organic Growth Curve</h4>
                        <p className="text-xs text-slate-400">Illustrating average follower gain trends post SocialPilot bio changes.</p>
                      </div>
                      <div className="text-right">
                        <p className="text-2xl font-bold font-mono text-emerald-400 tracking-tight">65,400</p>
                        <p className="text-[10px] uppercase text-gray-500 font-bold">Followers Target Crossed</p>
                      </div>
                    </div>

                    <div className="h-56 w-full -ml-3">
                      <ResponsiveContainer width="100%" height="100%">
                        <LineChart data={previewGrowthData}>
                          <CartesianGrid stroke="#1e1e3b" strokeDasharray="3 3" />
                          <XAxis dataKey="month" stroke="#718096" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                          <YAxis stroke="#718096" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                          <Tooltip contentStyle={{ backgroundColor: '#07070f', border: '1px solid #1e1e3b', color: '#f7fafc', fontSize: '11px', borderRadius: '8px' }} />
                          <Legend wrapperStyle={{ fontSize: '10px', marginTop: '5px' }} />
                          <Line type="monotone" name="SocialPilot Optimize (@user)" dataKey="followers" stroke="#FF6B00" strokeWidth={3} activeDot={{ r: 8 }} />
                          <Line type="monotone" name="Organic Baseline Trend" dataKey="organic" stroke="#00C853" strokeWidth={2} />
                          <Line type="monotone" name="Stagnant Industry Avg" dataKey="competitors" stroke="#2a2a50" strokeWidth={1} strokeDasharray="4 4" />
                        </LineChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {demoSelectedTab === 'engagement' && (
                  <div className="space-y-6">
                    <div className="flex justify-between items-start">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-[#FF6B00] font-bold">ENGAGEMENT PERCENTAGE BENCHMARK</span>
                        <h4 className="text-lg font-bold text-white mt-1">Cross-Platform Response Indicators</h4>
                        <p className="text-xs text-slate-400">Comparing your optimize engagement score against general industry averages.</p>
                      </div>
                    </div>

                    <div className="h-56 w-full -ml-3">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={previewEngagementData}>
                          <CartesianGrid stroke="#1e1e3b" strokeDasharray="3 3" />
                          <XAxis dataKey="platform" stroke="#718096" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                          <YAxis stroke="#718096" style={{ fontSize: '10px', fontFamily: 'monospace' }} />
                          <Tooltip contentStyle={{ backgroundColor: '#07070f', border: '1px solid #1e1e3b', color: '#f7fafc', fontSize: '11px', borderRadius: '8px' }} />
                          <Legend wrapperStyle={{ fontSize: '10px' }} />
                          <Bar name="Your Optimize Rate %" dataKey="userRate" fill="#FF6B00" radius={[4, 4, 0, 0]} />
                          <Bar name="General Competitor Avg %" dataKey="industryAvg" fill="#1b122c" stroke="#2e1d51" radius={[4, 4, 0, 0]} />
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                )}

                {demoSelectedTab === 'audits' && (
                  <div className="space-y-4">
                    <div className="flex justify-between items-start pb-2 border-b border-[#1a1a36]">
                      <div>
                        <span className="text-[10px] uppercase font-mono tracking-widest text-cyan-400 font-bold">DIAGNOSTIC CRITIQUE PREVIEW</span>
                        <h4 className="text-lg font-bold text-white">Dynamic Scoring Model Indicators</h4>
                      </div>
                      <span className="px-3 py-1.5 bg-[#FF6B00]/10 border border-[#FF6B00]/30 text-[#FF6B00] font-mono text-xs font-bold rounded-xl animate-pulse">89 / 100 • EXCELLENT SaaS RATING</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
                      <div className="bg-[#0e0e1a]/80 p-4.5 rounded-2xl border border-[#1d1d40]">
                        <h5 className="text-white text-xs font-semibold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Bio Call-To-Action (CTA)</h5>
                        <p className="text-xs text-gray-300 mt-1.5 leading-normal">Your bio was restructured with a active lead trigger and direct link above the page fold.</p>
                      </div>
                      <div className="bg-[#0e0e1a]/80 p-4.5 rounded-2xl border border-[#1d1d40]">
                        <h5 className="text-white text-xs font-semibold flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> SEO Location Tags</h5>
                        <p className="text-xs text-gray-300 mt-1.5 leading-normal">Optimally integrated relevant keyword combinations representing your software category.</p>
                      </div>
                      <div className="bg-[#0e0e1a]/80 p-4.5 rounded-2xl border border-[#1d1d40]">
                        <h5 className="text-white text-xs font-semibold flex items-center gap-1.5 text-amber-300"><AlertTriangle className="w-3.5 h-3.5 text-amber-300" /> Posting Density Schedule</h5>
                        <p className="text-xs text-gray-300 mt-1.5 leading-normal">Posting frequency remains slightly sparse. Schedulers recommend posting 1 more video weekly.</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Simulated quick audit bar */}
                <div className="mt-6 border-t border-[#181832] pt-4.5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
                  <p className="text-gray-400 flex items-center gap-1.5">
                    <Zap className="w-3.5 h-3.5 text-[#FF6B00]" />
                    Want to run this full automated audit on your proprietary social handles?
                  </p>
                  <button 
                    onClick={() => {
                      setViewport('app');
                      setActiveTab('run-audit');
                    }}
                    className="px-4 py-2 bg-gradient-to-r from-[#FF6B00] to-[#7C3AED] text-white hover:opacity-90 font-bold rounded-lg shrink-0 transition-opacity"
                  >
                    Run Real Scraper Audit Now
                  </button>
                </div>

              </div>
            </div>
          </div>
        </section>

        {/* 6 HIGH-TECH GLOWING FEATURE CARDS */}
        <section id="features" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20 animate-fade-in">
            <span className="text-xs uppercase font-bold tracking-widest text-[#FF6B00] font-mono block mb-2">⚡ CORE CAPABILITIES</span>
            <h3 className="text-3xl sm:text-5xl font-extrabold font-display text-white tracking-tight">Everything You Need to Track and Explode Your Digital Channels</h3>
            <p className="text-slate-300 text-sm sm:text-base mt-3">We replace duplicate disjointed software tools by unifying audits, hashtag scorecards, re-writers, calendar workflows and competition maps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Feature 1: AI Profile Audit */}
            <div className="group bg-[#0a0a16] border border-[#1a1a36] hover:border-[#FF6B00] p-8 rounded-2.5xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF6B00]/5 flex flex-col justify-between">
              <div>
                <div className="bg-[#1b122c] border border-[#2e1d51] p-3 rounded-xl inline-flex text-[#FF6B00] mb-6 mb-7 group-hover:scale-105 transition-transform">
                  <CheckCircle className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <h4 className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2 group-hover:text-[#FF6B00] transition-colors">
                  AI Profile Audit
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Analyze social biographies, layouts and clickable links with fine-tuned metrics. Get instant bilingual Hinglish recommendations to double page conversion rates.
                </p>
              </div>
              <span className="text-[#FF6B00] text-xs font-bold mt-6 inline-flex items-center gap-1 group-hover:underline cursor-pointer">Explore Audits →</span>
            </div>

            {/* Feature 2: Content Repurpose Generator */}
            <div className="group bg-[#0a0a16] border border-[#1a1a36] hover:border-[#FF6B00] p-8 rounded-2.5xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF6B00]/5 flex flex-col justify-between">
              <div>
                <div className="bg-[#1b122c] border border-[#2e1d51] p-3 rounded-xl inline-flex text-purple-400 mb-6 mb-7 group-hover:scale-105 transition-transform">
                  <PenTool className="w-6 h-6 text-purple-400" />
                </div>
                <h4 className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2 group-hover:text-[#FF6B00] transition-colors">
                  Multi-Platform Re-Writer
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Drop secondary scrap captions inside our generator to transform them into perfectly formatted posts for LinkedIn, YouTube tags, Threads triggers and X handles in 1 click.
                </p>
              </div>
              <span className="text-purple-400 text-xs font-bold mt-6 inline-flex items-center gap-1 group-hover:underline cursor-pointer font-mono">5,000 AI Credits →</span>
            </div>

            {/* Feature 3: Competitor Intelligence */}
            <div className="group bg-[#0a0a16] border border-[#1a1a36] hover:border-[#FF6B00] p-8 rounded-2.5xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF6B00]/5 flex flex-col justify-between">
              <div>
                <div className="bg-[#1b122c] border border-[#2e1d51] p-3 rounded-xl inline-flex text-cyan-400 mb-6 mb-7 group-hover:scale-105 transition-transform">
                  <Target className="w-6 h-6 text-cyan-400" />
                </div>
                <h4 className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2 group-hover:text-[#FF6B00] transition-colors">
                  Competitive Gaps Mapping
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Track follower count velocity and compare engagement percentages with matching competitors. Highlight their exact hashtag hooks to copy their secret formulas.
                </p>
              </div>
              <span className="text-cyan-400 text-xs font-bold mt-6 inline-flex items-center gap-1 group-hover:underline cursor-pointer">Compare Gaps →</span>
            </div>

            {/* Feature 4: Hashtag Engine */}
            <div className="group bg-[#0a0a16] border border-[#1a1a36] hover:border-[#FF6B00] p-8 rounded-2.5xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF6B00]/5 flex flex-col justify-between">
              <div>
                <div className="bg-[#1b122c] border border-[#2e1d51] p-3 rounded-xl inline-flex text-emerald-400 mb-6 mb-7 group-hover:scale-105 transition-transform">
                  <Hash className="w-6 h-6 text-emerald-400" />
                </div>
                <h4 className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2 group-hover:text-[#FF6B00] transition-colors">
                  Hashtag Discovery Engine
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Discover trending keyword indices inside standard categories. Our scorecards assign concrete difficulty levels and overall recommendation pointers.
                </p>
              </div>
              <span className="text-emerald-400 text-xs font-bold mt-6 inline-flex items-center gap-1 group-hover:underline cursor-pointer">Check Keywords →</span>
            </div>

            {/* Feature 5: Automated Calendars */}
            <div className="group bg-[#0a0a16] border border-[#1a1a36] hover:border-[#FF6B00] p-8 rounded-2.5xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF6B00]/5 flex flex-col justify-between">
              <div>
                <div className="bg-[#1b122c] border border-[#2e1d51] p-3 rounded-xl inline-flex text-[#FF6B00] mb-6 mb-7 group-hover:scale-105 transition-transform">
                  <Calendar className="w-6 h-6 text-[#FF6B00]" />
                </div>
                <h4 className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2 group-hover:text-[#FF6B00] transition-colors">
                  30-Day Action Calendar
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  No more post writer blockages! Get complete 30-day posting strategies customized completely to audited profiles, with custom hooks, ideas and tags.
                </p>
              </div>
              <span className="text-[#FF6B00] text-xs font-bold mt-6 inline-flex items-center gap-1 group-hover:underline cursor-pointer">Generate Day Map →</span>
            </div>

            {/* Feature 6: Enterprise Analytics */}
            <div className="group bg-[#0a0a16] border border-[#1a1a36] hover:border-[#FF6B00] p-8 rounded-2.5xl transition-all duration-300 hover:shadow-2xl hover:shadow-[#FF6B00]/5 flex flex-col justify-between">
              <div>
                <div className="bg-[#1b122c] border border-[#2e1d51] p-3 rounded-xl inline-flex text-rose-400 mb-6 mb-7 group-hover:scale-105 transition-transform">
                  <TrendingUp className="w-6 h-6 text-rose-400" />
                </div>
                <h4 className="text-xl font-bold font-display text-white mb-3 flex items-center gap-2 group-hover:text-[#FF6B00] transition-colors">
                  Unified Growth Analytics
                </h4>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                  Follow historic audit histories and create clean PDF print files to send directly to your clients. Our systems offer clean offline-first print layers.
                </p>
              </div>
              <span className="text-rose-400 text-xs font-bold mt-6 inline-flex items-center gap-1 group-hover:underline cursor-pointer font-mono">Ready to Audit →</span>
            </div>
          </div>
        </section>

        {/* HOW IT WORKS SECTION */}
        <section id="how-it-works" className="py-24 bg-[#0a0a16] border-t border-b border-[#14142b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-20">
              <span className="text-xs uppercase font-bold tracking-widest text-[#FF6B00] font-mono block mb-2">⚡ STEP-BY-STEP FLOW</span>
              <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white">How SocialPilot AI Boosts Your Accounts</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 relative mt-12">
              {/* Connector line for desktop */}
              <div className="hidden md:block absolute top-10 left-16 right-16 h-0.5 bg-gradient-to-r from-[#FF6B00]/10 via-[#7C3AED]/20 to-transparent" />

              {/* Step 1 */}
              <div className="bg-gradient-to-b from-[#101026] to-[#0a0a16] p-6 rounded-2xl border border-[#1b1b3b] relative group hover:border-[#FF6B00] transition-colors">
                <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-[#1b122c] text-[#FF6B00] border border-[#2e1d51] flex items-center justify-center text-sm font-bold font-mono">01</span>
                <h5 className="text-white font-bold text-base mt-3 mb-2 font-display">Connect Target Handle</h5>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">Enter your public handle (e.g. @socialpilot_growth), selection of targets or paste bio text parameters.</p>
              </div>

              {/* Step 2 */}
              <div className="bg-gradient-to-b from-[#101026] to-[#0a0a16] p-6 rounded-2xl border border-[#1b1b3b] relative group hover:border-purple-500 transition-colors">
                <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-[#150a2e] text-purple-400 border border-[#2d114f] flex items-center justify-center text-sm font-bold font-mono">02</span>
                <h5 className="text-white font-bold text-base mt-3 mb-2 font-display">AI Evaluates Conversion</h5>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">Our scraper logic audits biographical text, CTA density, keyword visibility and engagement rates.</p>
              </div>

              {/* Step 3 */}
              <div className="bg-gradient-to-b from-[#101026] to-[#0a0a16] p-6 rounded-2xl border border-[#1b1b3b] relative group hover:border-cyan-500 transition-colors">
                <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-[#0a1b2c] text-cyan-400 border border-[#11314f] flex items-center justify-center text-sm font-bold font-mono">03</span>
                <h5 className="text-white font-bold text-base mt-3 mb-2 font-display">Instant Diagnostic Score</h5>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">Get a weighted grade out of 100 with clear problem notifications and custom localized rephrasings.</p>
              </div>

              {/* Step 4 */}
              <div className="bg-gradient-to-b from-[#101026] to-[#0a0a16] p-6 rounded-2xl border border-[#1b1b3b] relative group hover:border-emerald-500 transition-colors">
                <span className="absolute -top-4 left-6 w-9 h-9 rounded-xl bg-[#0a2318] text-emerald-400 border border-[#113d28] flex items-center justify-center text-sm font-bold font-mono">04</span>
                <h5 className="text-white font-bold text-base mt-3 mb-2 font-display">Publish & Outrank</h5>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">Feed viral caption re-writes into your schedulers and use the action calendars to stay consistent.</p>
              </div>
            </div>
          </div>
        </section>

        {/* PRICING SECTION - Toggle monthly or annual */}
        <section id="pricing" className="py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-xs uppercase font-bold tracking-widest text-[#FF6B00] font-mono block mb-2">💎 HONEST BILLING</span>
            <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white tracking-tight">Flexible SaaS Subscription Plans</h3>
            <p className="text-slate-300 text-sm sm:text-base mt-2">Get access to unlimited profile audits. Save 20% by locking in annual billing today.</p>

            {/* Toggle pricing state */}
            <div className="flex items-center justify-center gap-3 mt-8">
              <span className={`text-xs font-semibold ${!isAnnualBilling ? 'text-white' : 'text-gray-400'}`}>Monthly Billing</span>
              <button 
                onClick={() => setIsAnnualBilling(!isAnnualBilling)}
                className="w-11 h-6 rounded-full bg-[#1b122c] border border-[#2e1d51] flex items-center p-1 cursor-pointer transition-all duration-300"
              >
                <div className={`w-4.5 h-4.5 rounded-full bg-[#FF6B00] transition-transform duration-300 ${isAnnualBilling ? 'translate-x-5' : ''}`} />
              </button>
              <span className={`text-xs font-semibold ${isAnnualBilling ? 'text-white' : 'text-gray-400'} flex items-center gap-1.5`}>
                Annual Billing Account <span className="bg-[#00C853]/15 text-[#00C853] text-[9.5px] font-mono py-0.5 px-2 rounded-full border border-[#00C853]/10 font-bold">20% Discount</span>
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Starter Plan */}
            <div className="bg-[#0a0a16] border border-[#1a1a36] hover:border-[#1d1d4d] p-8 rounded-2.5xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold font-mono tracking-widest text-[#FF6B00] uppercase block">STARTER TIERS</span>
                <h4 className="text-2xl font-bold font-display text-white mt-1">SaaS Starter</h4>
                <p className="text-xs text-gray-400 leading-normal mt-1">Perfect for small creators and indie consultants start organic loops.</p>
                
                <div className="my-8 text-left">
                  <span className="text-4xl font-extrabold font-mono text-white select-all">
                    {isAnnualBilling ? '$23' : '$29'}
                  </span>
                  <span className="text-slate-400 text-xs"> / month billed flat</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-300 border-t border-[#151532] pt-6">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> 5 Connected Social Handles</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> Real-Time AI Profile Scraper Audit</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> Hashtag Research Difficulty Meter</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> 500 AI Automation Credits</li>
                  <li className="flex items-center gap-2 text-gray-500"><Check className="w-4 h-4 text-gray-600 shrink-0" /> Advanced Competitor Map comparisons</li>
                </ul>
              </div>

              <button 
                onClick={() => setViewport('signup')}
                className="w-full py-3.5 bg-[#14142b] text-slate-200 hover:text-white hover:bg-[#1c1c3f] font-semibold text-xs rounded-xl border border-[#23234d] transition-all mt-8"
              >
                Sign Up and Start Trial
              </button>
            </div>

            {/* Pro Plan (Recommended) */}
            <div className="bg-[#0d0d21] border-2 border-[#FF6B00] p-8 rounded-2.5xl transition-all duration-300 flex flex-col justify-between relative shadow-xl shadow-[#FF6B00]/5">
              <span className="absolute top-4 right-4 bg-[#FF6B00] text-white text-[9.5px] font-mono font-bold tracking-wider uppercase px-2.5 py-1 rounded-full">MOST POPULAR CHOICE</span>
              <div>
                <span className="text-[10px] font-bold font-mono tracking-widest text-purple-400 uppercase block">AGENCY GROWTH</span>
                <h4 className="text-2xl font-bold font-display text-white mt-1">Growth Pro</h4>
                <p className="text-xs text-gray-300 leading-normal mt-1">Best value plan for medium boutique digital agencies & scaling D2C brands.</p>
                
                <div className="my-8 text-left">
                  <span className="text-4xl font-extrabold font-mono text-white select-all">
                    {isAnnualBilling ? '$79' : '$99'}
                  </span>
                  <span className="text-slate-300 text-xs"> / month billed flat</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-200 border-t border-[#232352] pt-6">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> 25 Connected Social Handles</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> Advanced AI Profile Scraper Auditing</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> Full Competitor Deep-Dives</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> 5,000 AI Automation Credits / mo</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> Offline CRM PDF Exporter (Watermark free)</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-[#00C853] shrink-0" /> 30-Day Automated Custom Posting Steps</li>
                </ul>
              </div>

              <button 
                onClick={() => setViewport('signup')}
                className="w-full py-3.5 bg-[#FF6B00] hover:bg-[#ff802b] text-white font-bold text-xs rounded-xl shadow-lg transition-all mt-8"
              >
                Get Started Right Away
              </button>
            </div>

            {/* Enterprise Plan */}
            <div className="bg-[#0a0a16] border border-[#1a1a36] hover:border-[#1d1d4d] p-8 rounded-2.5xl transition-all duration-300 flex flex-col justify-between">
              <div>
                <span className="text-[10px] font-bold font-mono tracking-widest text-cyan-400 uppercase block">LARGE CAPABILITIES</span>
                <h4 className="text-2xl font-bold font-display text-white mt-1">Scale Enterprise</h4>
                <p className="text-xs text-gray-400 leading-normal mt-1">Ultimate configuration tier for corporations and global enterprise suites.</p>
                
                <div className="my-8 text-left flex items-baseline gap-1">
                  <span className="text-3.5xl font-extrabold font-mono text-white">Custom Tiers</span>
                </div>

                <ul className="space-y-3.5 text-xs text-slate-300 border-t border-[#151532] pt-6">
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400 shrink-0" /> Unlimited Registered Handles</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400 shrink-0" /> Dedicated Account Growth manager</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400 shrink-0" /> Customized Gemini AI scoring models</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400 shrink-0" /> Infinite System Scrape Runs / hr</li>
                  <li className="flex items-center gap-2"><Check className="w-4 h-4 text-cyan-400 shrink-0" /> Priority API endpoints and SSO layers</li>
                </ul>
              </div>

              <button 
                onClick={() => setViewport('signup')}
                className="w-full py-3.5 bg-[#14142b] text-slate-200 hover:text-white hover:bg-[#1c1c3f] font-semibold text-xs rounded-xl border border-[#23234d] transition-all mt-8"
              >
                Contact Sales Experts
              </button>
            </div>
          </div>
        </section>

        {/* CUSTOMER TESTIMONIALS */}
        <section id="testimonials" className="py-24 bg-[#0a0a16] border-t border-[#14142b]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center max-w-2xl mx-auto mb-20 animate-fade-in">
              <span className="text-xs uppercase font-bold tracking-widest text-[#FF6B00] font-mono block mb-2">🎓 SOCIAL PROOF SUCCESS</span>
              <h3 className="text-3xl sm:text-4xl font-extrabold font-display text-white">Unfiltered Feedback From Creators</h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Testimonial 1 */}
              <div className="bg-[#0f0f26] border border-[#1b1b3d] p-8 rounded-2xl relative shadow-md">
                <div className="flex gap-1 text-amber-400 text-sm mb-4">★ ★ ★ ★ ★</div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic mb-6">
                  &quot;Implementing the Hinglish bio suggestion immediately grew our Direct Message client pipeline by 80%! The 30-day action schedule saved our software business 20 hours of manual writing every single month.&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-slate-700 font-bold text-xs flex items-center justify-center text-white font-mono border border-slate-600">
                    VJ
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white">Vikram Jha</h5>
                    <p className="text-[10px] text-gray-500 uppercase font-mono">Founder, BharatD2C Agency</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 2 */}
              <div className="bg-[#0f0f26] border border-[#1b1b3d] p-8 rounded-2xl relative shadow-md">
                <div className="flex gap-1 text-amber-400 text-sm mb-4">★ ★ ★ ★ ★</div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic mb-6">
                  &quot;We track 12 local competitor profiles inside Mumbai with the Competitor intelligence map. Finding their gaps and borrowing high-traction hashtag scores became incredibly simple. Highly recommended SaaS.&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-700 font-bold text-xs flex items-center justify-center text-white font-mono border border-purple-600">
                    NS
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white">Neha Sharma</h5>
                    <p className="text-[10px] text-gray-500 uppercase font-mono">Digital Marketing Lead, EthnicHues</p>
                  </div>
                </div>
              </div>

              {/* Testimonial 3 */}
              <div className="bg-[#0f0f26] border border-[#1b1b3d] p-8 rounded-2xl relative shadow-md">
                <div className="flex gap-1 text-amber-400 text-sm mb-4">★ ★ ★ ★ ★</div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed italic mb-6">
                  &quot;The offline PDF export options are flawless. We print audits with customizable watermarks and send directly to clients to pitch bio audits. It instantly positions us as tech-forward experts.&quot;
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-700 font-bold text-xs flex items-center justify-center text-white font-mono border border-emerald-600">
                    AD
                  </div>
                  <div>
                    <h5 className="text-sm font-bold text-white">Aniket Deshmukh</h5>
                    <p className="text-[10px] text-gray-500 uppercase font-mono">Independent Brand Consultant</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FEEDBACK & INTERACTIVE NEWSLETTER SIGNUP */}
        <section className="py-20 bg-gradient-to-t from-[#04040a] to-[#07070f] border-t border-[#131326] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Left Column: Interactive Contact Us */}
            <div className="bg-[#0a0a16] p-8 rounded-2.5xl border border-[#23234d] space-y-6">
              <div>
                <h4 className="text-xl font-bold font-display text-white">Direct Message Our Success Advisors</h4>
                <p className="text-xs text-gray-400 mt-1">Have customized questions regarding enterprise API custom layers? Drop us a prompt.</p>
              </div>

              {contactSubmitted ? (
                <div className="p-5 bg-[#00C853]/10 border border-[#00C853]/30 rounded-xl text-[#00C853] text-xs font-semibold animate-pulse flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 shrink-0" />
                  Sanyukt Sandesh received! Our consultants will contact you inside 12 hours.
                </div>
              ) : (
                <form onSubmit={(e) => { e.preventDefault(); setContactSubmitted(true); }} className="space-y-4 text-xs">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Your Full Name</label>
                      <input 
                        type="text" 
                        required
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                        placeholder="e.g. Ashish Gupta"
                        className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Your Work Email</label>
                      <input 
                        type="email" 
                        required
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                        placeholder="e.g. ashish@business.in"
                        className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Brief Inquiry Prompt</label>
                    <textarea 
                      rows={3}
                      required
                      value={contactMsg}
                      onChange={(e) => setContactMsg(e.target.value)}
                      placeholder="Write your custom workspace integration requests..."
                      className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600 resize-none"
                    />
                  </div>
                  <button 
                    type="submit"
                    className="w-full py-3 bg-[#FF6B00] hover:bg-[#ff802b] text-white font-bold rounded-xl shadow-md uppercase tracking-wider text-[11px] font-mono transition-transform active:scale-[0.98]"
                  >
                    Send Direct Message
                  </button>
                </form>
              )}
            </div>

            {/* Right Column: Newsletter interactive signup */}
            <div className="space-y-6 lg:pl-8">
              <span className="text-xs uppercase font-mono font-bold tracking-widest text-[#FF6B00]">🎁 EXCLUSIVE HACKS REGISTER</span>
              <h4 className="text-2xl sm:text-4xl font-extrabold font-display text-white leading-tight">Subscribe to Weekly Social Growth Diagnostics</h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                We periodically analyze viral Instagram layout revisions and LinkedIn biography changes, condensing diagnostic steps into 3-minute crisp summaries. Zero spam guaranteed.
              </p>

              {newsletterSubscribed ? (
                <div className="p-4 bg-[#00C853]/10 border border-[#00C853]/30 text-xs font-semibold text-[#00C853] rounded-xl flex items-center gap-2">
                  <CheckCircle className="w-4.5 h-4.5 shrink-0" />
                  Shabaash! You have successfully subscribed to SocialPilot hacks. Check inbox soon!
                </div>
              ) : (
                <form 
                  onSubmit={(e) => { e.preventDefault(); if (newsletterEmail) setNewsletterSubscribed(true); }}
                  className="flex flex-col sm:flex-row items-stretch gap-3 text-xs"
                >
                  <input 
                    type="email" 
                    required 
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Enter your professional work email..." 
                    className="flex-1 bg-[#0a0a16] border border-[#23234d] focus:border-[#FF6B00] outline-none rounded-xl py-4 px-4 text-white placeholder-gray-600"
                  />
                  <button 
                    type="submit" 
                    className="px-6 py-4 bg-gradient-to-r from-purple-600 to-[#7C3AED] hover:from-purple-500 hover:to-indigo-500 text-white font-bold rounded-xl transition-all font-mono tracking-tight"
                  >
                    Subscribe Hacks
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>

        {/* Elegant Minimal Footer */}
        <footer className="border-t border-[#131326] bg-[#04040a] py-12 text-xs">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center gap-2">
              <div className="bg-gradient-to-tr from-[#FF6B00] to-[#6C3483] p-1.5 rounded-lg text-white">
                <Cpu className="w-4 h-4" />
              </div>
              <span className="font-bold text-white uppercase tracking-wider">SocialPilot AI</span>
            </div>

            <p className="text-center text-gray-500 font-mono tracking-tight text-[11px]">
              &copy; 2026 SocialPilot AI Inc. All rights reserved. Sanyukt Growth Automation Systems.
            </p>

            <div className="flex gap-4.5 text-gray-400">
              <span className="hover:text-[#FF6B00] cursor-pointer">Privacy Policy</span>
              <span>•</span>
              <span className="hover:text-[#FF6B00] cursor-pointer">Terms of Service</span>
              <span>•</span>
              <span className="hover:text-[#FF6B00] cursor-pointer">Support Channels</span>
            </div>
          </div>
        </footer>
      </div>
    );
  };


  // SaaS LOGIN PAGE VIEW
  const renderSaaSLoginPage = () => {
    const handleLoginSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!authEmail || !authPassword) {
        setAuthErrorState('Please fill out all credential fields.');
        return;
      }
      setAuthErrorState('');
      setAuthIsLoading(true);
      setTimeout(() => {
        setAuthIsLoading(false);
        setViewport('app'); // Unlock the dashboard workspace!
      }, 1000);
    };

    return (
      <div className="min-h-screen bg-[#07070f] flex items-stretch text-slate-100 font-sans">
        {/* Left column info panel - Hidden on small mobile */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#0c0c1a] via-[#101026] to-[#04040a] border-r border-[#151532] flex-col justify-between p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

          {/* Top Brand logo */}
          <div className="flex items-center gap-2.5 z-10 cursor-pointer" onClick={() => setViewport('landing')}>
            <div className="bg-gradient-to-tr from-[#FF6B00] to-[#6C3483] p-2 rounded-xl text-white">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">SocialPilot AI</span>
          </div>

          {/* Middle quote / metrics highlight */}
          <div className="space-y-6 z-10">
            <span className="px-3 py-1.5 rounded-full bg-[#1b122c] border border-[#2e1d51] text-[#FF6B00] text-[10px] uppercase font-mono font-bold">
              ✓ Advanced Scraper Active
            </span>
            <h3 className="text-3xl sm:text-4.5xl font-extrabold font-display leading-tight text-white">
              Manage and score conversion rates in one simple portal.
            </h3>
            <ul className="space-y-3.5 text-slate-300 text-xs sm:text-sm">
              <li className="flex items-center gap-2">✓ Real-time audit scorecard out of 100</li>
              <li className="flex items-center gap-2">✓ Automated multi-channel scheduler lists</li>
              <li className="flex items-center gap-2">✓ High-volume competitor strategical maps</li>
              <li className="flex items-center gap-2">✓ Watermark-free customized PDF exporters</li>
            </ul>
          </div>

          {/* Bottom attribution */}
          <p className="text-[10px] text-gray-500 font-mono tracking-tight uppercase z-10">
            SocialPilot AI Engine v1.0 • Built for Enterprises
          </p>
        </div>

        {/* Right column form card wrapper */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12 relative">
          <div className="w-full max-w-md bg-[#0a0a16] border border-[#1e1e40] p-8 sm:p-10 rounded-2.5xl shadow-2xl relative">
            
            {/* Back button */}
            <button 
              onClick={() => setViewport('landing')}
              className="absolute top-4 left-4 text-xs text-gray-400 hover:text-white flex items-center gap-1 font-semibold"
            >
              ← Back to Home
            </button>

            <div className="text-center mb-8">
              <h4 className="text-2xl font-bold font-display text-white">Welcome Back</h4>
              <p className="text-xs text-gray-400 mt-1">Provide your credentials below to access key scraper models.</p>
            </div>

            {authError && (
              <div className="p-3 mb-5 bg-red-500/10 border border-red-500/30 text-xs text-red-400 font-semibold rounded-xl flex items-center gap-2 animate-shake">
                <AlertCircle className="w-4 h-4 shrink-0" />
                {authError}
              </div>
            )}

            <form onSubmit={handleLoginSubmit} className="space-y-5 text-xs text-slate-300">
              <div>
                <label className="block text-[11.5px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Email Address</label>
                <input 
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="e.g. ashish@socialpilot.ai"
                  className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600 font-mono"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-[11.5px] font-bold text-gray-400 uppercase font-mono">Password</label>
                  <span 
                    onClick={() => alert("Simulated password retrieval. Enter any password on trial accounts.")}
                    className="text-[10px] text-[#FF6B00] hover:underline cursor-pointer"
                  >
                    Forgot Password?
                  </span>
                </div>
                <input 
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="••••••••••••"
                  className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600 font-mono"
                />
              </div>

              {/* Remember me bar */}
              <div className="flex items-center justify-between pt-1">
                <label className="flex items-center gap-2 cursor-pointer select-none">
                  <input type="checkbox" defaultChecked className="rounded border-gray-700 bg-gray-900 text-[#FF6B00] focus:ring-0" />
                  <span className="text-[11px] text-gray-400">Remember session on this device</span>
                </label>
              </div>

              <button 
                type="submit"
                disabled={authIsLoading}
                className="w-full py-3.5 bg-[#FF6B00] hover:bg-[#ff802b] disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg transition-transform text-[11.5px] font-mono tracking-wider uppercase"
              >
                {authIsLoading ? 'Connecting Secure Portal...' : 'Sign In To Account'}
              </button>
            </form>

            {/* Quick prefill for speed demo testing */}
            <div className="mt-4 text-center">
              <span 
                onClick={() => {
                  setAuthEmail('ashish@socialpilot.ai');
                  setAuthPassword('ashishgupta123');
                }}
                className="text-[10px] text-gray-500 hover:text-[#FF6B00] cursor-pointer select-none font-mono hover:underline"
              >
                ⚡ Prefill Quick Demo Session credentials
              </span>
            </div>

            {/* Federation Quick buttons */}
            <div className="mt-6 border-t border-[#181832] pt-6 text-center space-y-4">
              <span className="text-[10px] uppercase font-mono font-semibold text-gray-500 tracking-wider">Or federate login with</span>
              <div className="grid grid-cols-3 gap-3">
                <button 
                  onClick={() => { setAuthIsLoading(true); setTimeout(() => { setAuthIsLoading(false); setViewport('app'); }, 800); }}
                  className="py-2.5 bg-[#101026] hover:bg-[#18183c] border border-[#1e1e40] rounded-xl text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Cpu className="w-3.5 h-3.5 text-blue-400" /> Google
                </button>
                <button 
                  onClick={() => { setAuthIsLoading(true); setTimeout(() => { setAuthIsLoading(false); setViewport('app'); }, 800); }}
                  className="py-2.5 bg-[#101026] hover:bg-[#18183c] border border-[#1e1e40] rounded-xl text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Linkedin className="w-3.5 h-3.5 text-sky-500" /> LinkedIn
                </button>
                <button 
                  onClick={() => { setAuthIsLoading(true); setTimeout(() => { setAuthIsLoading(false); setViewport('app'); }, 800); }}
                  className="py-2.5 bg-[#101026] hover:bg-[#18183c] border border-[#1e1e40] rounded-xl text-xs font-semibold text-slate-300 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Facebook className="w-3.5 h-3.5 text-blue-500" /> Facebook
                </button>
              </div>

              <p className="text-[11px] text-gray-400 mt-4">
                Don&apos;t have an registered account?{' '}
                <span onClick={() => { setViewport('signup'); }} className="text-[#FF6B00] font-bold hover:underline cursor-pointer">Register Trial</span>
              </p>
            </div>

          </div>
        </div>
      </div>
    );
  };


  // SaaS SIGNUP PAGE VIEW
  const renderSaaSSignupPage = () => {
    const handleRegisterSubmit = (e: React.FormEvent) => {
      e.preventDefault();
      if (!authFullName || !authEmail || !authPassword) {
        setAuthErrorState('Please fill out all input fields.');
        return;
      }
      if (!authTermsChecked) {
        setAuthErrorState('Please accept terms and condition policies before proceeding.');
        return;
      }
      setAuthErrorState('');
      setAuthIsLoading(true);
      setTimeout(() => {
        setAuthIsLoading(false);
        setViewport('app'); // Unlock the main app!
      }, 1000);
    };

    return (
      <div className="min-h-screen bg-[#07070f] flex items-stretch text-slate-100 font-sans">
        {/* Left column info list */}
        <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-[#0c0c1a] via-[#101026] to-[#04040a] border-r border-[#151532] flex-col justify-between p-12 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF6B00]/5 rounded-full blur-3xl" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-500/5 rounded-full blur-3xl" />

          {/* Top Brand logo */}
          <div className="flex items-center gap-2.5 z-10 cursor-pointer" onClick={() => setViewport('landing')}>
            <div className="bg-gradient-to-tr from-[#FF6B00] to-[#6C3483] p-2 rounded-xl text-white">
              <Cpu className="w-5 h-5" />
            </div>
            <span className="text-lg font-bold text-white tracking-tight">SocialPilot AI</span>
          </div>

          {/* Middle benefits highlights */}
          <div className="space-y-6 z-10">
            <span className="px-3 py-1.5 rounded-full bg-[#150a2e] border border-[#2d114f] text-purple-400 text-[10px] uppercase font-mono font-bold">
              ★ Startup Trial Registry active
            </span>
            <h3 className="text-3xl sm:text-4.5xl font-extrabold font-display leading-tight text-white animate-fade-in">
              Lock in your 14-day free trial and get 5,000 AI credits immediately.
            </h3>
            <p className="text-slate-300 text-xs sm:text-sm max-w-md">
              No credit card required. Instantly deploy SEO bio rewrites, multi-channel generator engines, difficulty meters, and competitor scorecard maps.
            </p>
          </div>

          <p className="text-[10px] text-gray-500 font-mono tracking-tight uppercase z-10">
            Secure GDPR compliant storage active
          </p>
        </div>

        {/* Right column Form registration */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-6 sm:p-12">
          <div className="w-full max-w-md bg-[#0a0a16] border border-[#1e1e40] p-8 sm:p-10 rounded-2.5xl shadow-2xl relative">
            
            {/* Back button */}
            <button 
              onClick={() => setViewport('landing')}
              className="absolute top-4 left-4 text-xs text-gray-400 hover:text-white flex items-center gap-1 font-semibold"
            >
              ← Back to Home
            </button>

            <div className="text-center mb-6">
              <h4 className="text-2xl font-bold font-display text-white">Create Trial Account</h4>
              <p className="text-xs text-gray-400 mt-1">Get instant access to social audit scraping channels.</p>
            </div>

            {authError && (
              <div className="p-3 mb-5 bg-red-500/10 border border-red-500/30 text-xs text-red-400 font-semibold rounded-xl flex items-center gap-2 animate-shake">
                <AlertCircle className="w-4.5 h-4.5 shrink-0" />
                {authError}
              </div>
            )}

            <form onSubmit={handleRegisterSubmit} className="space-y-4.5 text-xs text-slate-300">
              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Full Name</label>
                <input 
                  type="text"
                  required
                  value={authFullName}
                  onChange={(e) => setAuthFullName(e.target.value)}
                  placeholder="e.g. Ashish Gupta"
                  className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Business / Agency Name</label>
                <input 
                  type="text"
                  value={authBusinessName}
                  onChange={(e) => setAuthBusinessName(e.target.value)}
                  placeholder="e.g. SocialPilot Growth Labs (Optional)"
                  className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Work Email</label>
                <input 
                  type="email"
                  required
                  value={authEmail}
                  onChange={(e) => setAuthEmail(e.target.value)}
                  placeholder="e.g. ashish@socialpilot.ai"
                  className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600 font-mono"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-gray-400 mb-1.5 uppercase font-mono">Create Password</label>
                <input 
                  type="password"
                  required
                  value={authPassword}
                  onChange={(e) => setAuthPassword(e.target.value)}
                  placeholder="•••••••••••• (min 6 characters)"
                  className="w-full bg-[#0c0c16] border border-[#222244] focus:border-[#FF6B00] outline-none rounded-xl py-3 px-4 text-white placeholder-gray-600 font-mono"
                />
              </div>

              {/* Checkbox consent */}
              <div className="pt-1">
                <label className="flex items-start gap-2 cursor-pointer select-none">
                  <input 
                    type="checkbox" 
                    checked={authTermsChecked}
                    onChange={(e) => setAuthTermsChecked(e.target.checked)}
                    className="mt-0.5 rounded border-gray-700 bg-gray-900 text-[#FF6B00] focus:ring-0" 
                  />
                  <span className="text-[11px] text-gray-400 leading-normal">
                    I agree to public handle auditing terms of service, and consent to receiving weekly growth hacks.
                  </span>
                </label>
              </div>

              <button 
                type="submit"
                disabled={authIsLoading}
                className="w-full py-3.5 bg-gradient-to-r from-[#FF6B00] to-[#7C3AED] hover:from-[#ff802b] hover:to-[#8c4ded] disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-bold rounded-xl shadow-lg transition-transform text-[11.5px] font-mono tracking-wider uppercase"
              >
                {authIsLoading ? 'Creating Trial Workspace...' : 'Register Free Trial'}
              </button>
            </form>

            <div className="mt-6 border-t border-[#181832] pt-5 text-center">
              <p className="text-[11px] text-gray-400">
                Already registered?{' '}
                <span onClick={() => { setViewport('login'); }} className="text-[#FF6B00] font-bold hover:underline cursor-pointer">Sign In Here</span>
              </p>
            </div>

          </div>
        </div>
      </div>
    );
  };

  // BRANCH RENDERING CONDITIONALLY BASED ON DYNAMIC VIEWPORT
  if (viewport === 'landing') {
    return renderSaaSLandingPage();
  }
  if (viewport === 'login') {
    return renderSaaSLoginPage();
  }
  if (viewport === 'signup') {
    return renderSaaSSignupPage();
  }

  // STANDARD APPLICATION WORKSPACE RENDER BLOCK WHEN VIEWPORT IS 'APP'
  return (
    <div className="flex min-h-screen bg-[#0e0e1a] text-slate-100 font-sans selection:bg-[#FF6B00]/30 selection:text-white">
      
      {/* 1. Left Sidebar - Matches Stitch Navy Style */}
      <aside className="w-80 border-r border-[#1e1e38] bg-[#0c0c16] shrink-0 hidden lg:flex flex-col z-20 print:hidden">
        
        {/* Brand identity */}
        <div className="p-6 border-b border-[#1e1e38] flex items-center gap-3">
          <div className="bg-gradient-to-tr from-[#FF6B00] to-[#6C3483] p-2.5 rounded-xl text-white shadow-xl shadow-[#FF6B00]/10 flex items-center justify-center">
            <Cpu className="w-6 h-6 animate-pulse" />
          </div>
          <div>
            <h1 className="text-lg font-bold font-display tracking-tight text-white flex items-center gap-1.5 leading-none">
              Social<span className="text-[#FF6B00]">AI</span>Auditor
            </h1>
            <p className="text-[10px] text-gray-400 mt-1 uppercase tracking-wider font-mono">Apify Scraped Audit • v1.0</p>
          </div>
        </div>

        {/* Navigation lists */}
        <div className="flex-1 px-4 py-4 space-y-6 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-800">
          
          <div>
            <span className="px-3 text-[10px] font-mono font-bold tracking-widest text-[#FF6B00] uppercase block mb-2">
              📊 Data & Audit Layer
            </span>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setActiveTab('run-audit')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'run-audit'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Zap size={15} />
                    Run Live Profile Audit
                  </span>
                  <span className="text-[9px] font-mono py-0.5 px-1.5 rounded-md bg-[#0c0c16] text-[#FF6B00]/90">SCRAPE</span>
                </button>
              </li>
              
              <li>
                <button
                  onClick={() => {
                    if (!auditResult) {
                      setAuditError("⚠️ Please run or load a profile audit first to view the dashboard summary.");
                      setActiveTab('run-audit');
                      return;
                    }
                    setActiveTab('dashboard');
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'dashboard'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  } ${!auditResult ? 'opacity-50' : ''}`}
                >
                  <span className="flex items-center gap-2.5">
                    <Layout size={15} />
                    Audit Scorecard
                  </span>
                  {auditResult && (
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-400 border border-emerald-500/20 px-1.5 rounded font-mono">
                      {auditResult.overall_score}
                    </span>
                  )}
                </button>
              </li>

              <li>
                <button
                  onClick={() => setActiveTab('saved-reports')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'saved-reports'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <FileText size={15} />
                    Saved Audits Log
                  </span>
                  <span className="text-[9px] font-mono bg-indigo-500/20 text-indigo-300 px-1.5 rounded">
                    {savedAuditsList.length}
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <span className="px-3 text-[10px] font-mono font-bold tracking-widest text-[#FF6B00] uppercase block mb-2">
              ✨ AI Content Automation
            </span>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setActiveTab('content-generator')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'content-generator'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Globe size={15} />
                    Cross-Platform Generator
                  </span>
                  <span className="text-[8px] bg-violet-500/20 text-violet-300 font-mono py-0.5 px-1 rounded-md">BULK</span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => setActiveTab('brand-creator')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'brand-creator'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Sparkles size={15} />
                    Brand Identity & Voice
                  </span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => {
                    if (!auditResult) {
                      setAuditError("⚠️ Please compute or select an audit profile first to map the action items plan.");
                      setActiveTab('run-audit');
                      return;
                    }
                    setActiveTab('action-plan');
                  }}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'action-plan'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  } ${!auditResult ? 'opacity-50' : ''}`}
                >
                  <span className="flex items-center gap-2.5">
                    <Calendar size={15} />
                    30-Day Content Plan
                  </span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => setActiveTab('post-analyzer')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-250 ${
                    activeTab === 'post-analyzer'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <PenTool size={15} />
                    Hinglish Caption Auditor
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <span className="px-3 text-[10px] font-mono font-bold tracking-widest text-[#FF6B00] uppercase block mb-2">
              📈 Growth & Benchmarks
            </span>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setActiveTab('growth-benchmarking')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'growth-benchmarking'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <TrendingUp size={15} />
                    Follower Growth Curves
                  </span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => setActiveTab('hashtag-engine')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'hashtag-engine'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Hash size={14} />
                    Hashtag Discovery & Scores
                  </span>
                </button>
              </li>
            </ul>
          </div>

          <div>
            <span className="px-3 text-[10px] font-mono font-bold tracking-widest text-[#FF6B00] uppercase block mb-2">
              🛠️ Architect Blueprint
            </span>
            <ul className="space-y-1">
              <li>
                <button
                  onClick={() => setActiveTab('system-architecture')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'system-architecture'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Code size={15} />
                    13-Table ER & Blueprint
                  </span>
                  <span className="text-[8px] bg-red-400/20 text-red-300 font-mono py-0.5 px-1 rounded">INFRA</span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => setActiveTab('pricing')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'pricing'
                      ? 'bg-[#FF6B00] text-white shadow-md shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <DollarSign size={15} />
                    SaaS Pricing Plans
                  </span>
                </button>
              </li>

              <li>
                <button
                  onClick={() => setActiveTab('settings')}
                  className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs transition-all duration-200 ${
                    activeTab === 'settings'
                      ? 'bg-[#FF6B00] text-white shadow-[#FF6B00]/20 font-medium'
                      : 'text-gray-400 hover:text-white hover:bg-[#1a1a2e]'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Settings size={15} />
                    Corporate White-Label PDF
                  </span>
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* User profile section matching workspace metadata */}
        <div className="p-4 border-t border-[#1e1e38] bg-[#090912] m-3 rounded-2xl flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-tr from-[#6C3483] to-[#FF6B00] text-white rounded-xl flex items-center justify-center font-bold font-mono">
            AG
          </div>
          <div className="overflow-hidden">
            <p className="text-xs font-semibold text-white truncate">ashishgupta82106</p>
            <p className="text-[9px] text-[#00C853] flex items-center gap-1 mt-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#00C853] animate-pulse" />
              Active Operator
            </p>
          </div>
        </div>

      </aside>

      {/* 2. Main Workspace Layout */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Navbar */}
        <header className="h-16 @apply border-b border-[#1e1e38] bg-[#0c0c16] flex items-center justify-between px-6 lg:px-8 shrink-0 print:hidden">
          
          <div className="flex items-center gap-4">
            <h2 className="text-sm lg:text-base font-semibold text-white">
              {activeTab === 'run-audit' && "🛠️ Social Profile Scraping Setup"}
              {activeTab === 'dashboard' && `📊 Audit Dashboard: ${auditResult?.profile_details?.name || 'Scrutiny Output'}`}
              {activeTab === 'post-analyzer' && "🖊️ Post & Caption Evaluator"}
              {activeTab === 'action-plan' && "📅 30-Day Content Improvement Calendar"}
              {activeTab === 'content-generator' && "✨ AI Bulk Cross-Platform Content Repurposing"}
              {activeTab === 'brand-creator' && "🎯 AI Brand Identity, Voice & Pillars Map"}
              {activeTab === 'growth-benchmarking' && "📈 Follower Growth Trends & Competitor Benchmark"}
              {activeTab === 'hashtag-engine' && "🏷️ Trending Hashtag Discovery & Scorecard"}
              {activeTab === 'system-architecture' && "💻 Developer Panel: SaaS System Architecture & ER Diagram"}
              {activeTab === 'pricing' && "💎 SaaS Membership & Subscription Plans"}
              {activeTab === 'saved-reports' && "🗃️ Historical Scrapes"}
              {activeTab === 'settings' && "⚙️ General Options"}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            {/* API Status Gauge */}
            <div className="hidden sm:flex items-center gap-2 bg-[#1a1a2e] border border-[#2e2e4f] px-3 py-1.5 rounded-xl">
              <Sparkles size={14} className="text-[#FF6B00]" />
              <span className="text-[11px] text-gray-300 font-mono">
                Gemini State: <span className="text-emerald-400 font-medium">Ready</span>
              </span>
            </div>

            {/* Quick action button */}
            {auditResult && (
              <button
                onClick={() => window.print()}
                className="bg-[#1a1a2e] hover:bg-[#FF6B00] hover:text-white border border-[#2e2e4f] transition-all duration-200 px-3.5 py-1.5 rounded-xl text-xs flex items-center gap-2 text-gray-200 font-medium font-display"
              >
                <Printer size={14} />
                Export PDF
              </button>
            )}
          </div>

        </header>

        {/* 3. Primary Content Workspace */}
        <main className="flex-1 p-6 lg:p-8 space-y-6 overflow-y-auto">
          
          {/* Notifications bar for user feedback */}
          {copiedNotification && (
            <div className="fixed bottom-6 right-6 z-50 bg-[#00C853] text-[#0c0c16] font-semibold text-sm px-4.5 py-3 rounded-2xl shadow-2xl flex items-center gap-2.5 animate-bounce">
              <CheckCircle size={18} />
              {copiedNotification} copied directly!
            </div>
          )}

          {/* TAB 1: RUN PROFILE AUDIT */}
          {activeTab === 'run-audit' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-tr from-[#1a1a2e] to-[#25152a] p-8 rounded-3xl border border-[#2e1d3e] relative overflow-hidden">
                <div className="absolute top-0 right-0 p-8 opacity-5">
                  <Cpu className="w-48 h-48" />
                </div>
                <span className="text-xs bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25 px-2.5 py-1 rounded-full uppercase font-mono tracking-widest font-semibold">
                  Operator Portal
                </span>
                <h2 className="text-3xl font-bold font-display mt-3 text-white">Advanced Profile & Content Auditor</h2>
                <p className="text-sm text-gray-300 mt-2 max-w-2xl leading-relaxed">
                  Analyze Instagram, Linkedin, and Facebook handles using scraped inputs. Get deep indicators across SEO, Hook potency, Conversions, Brand voice consistency, and a customized day-by-day roadmap.
                </p>
              </div>

              {/* Error Alert Display */}
              {auditError && (
                <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-5 rounded-2xl flex flex-col gap-2">
                  <div className="flex items-center gap-2 font-bold text-red-400">
                    <AlertTriangle size={18} />
                    Audit Execution Interrupted
                  </div>
                  <p className="text-xs leading-relaxed">{auditError}</p>
                  <p className="text-[11px] text-gray-400 mt-1">
                    👉 Make sure you have checked the <strong className="text-gray-200">GEMINI_API_KEY</strong> environment secret configuration in Google AI Studio Settings.
                  </p>
                </div>
              )}

              {/* Two Column Section Selection */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                
                {/* Selector column */}
                <div className="md:col-span-2 space-y-5 bg-[#0c0c16] border border-[#1e1e38] p-5 rounded-3xl">
                  <div>
                    <h3 className="text-xs uppercase font-mono text-gray-400 font-semibold tracking-wider">Choose Analysis Mode</h3>
                    <div className="grid grid-cols-2 gap-2 mt-3">
                      <button
                        onClick={() => setManualMode(false)}
                        className={`py-2 px-3 text-xs rounded-xl transition ${
                          !manualMode 
                            ? 'bg-[#FF6B00] text-white font-medium shadow-md shadow-[#FF6B00]/15' 
                            : 'bg-[#141426] text-gray-400 hover:text-white'
                        }`}
                      >
                        Preset Scraped Logs
                      </button>
                      <button
                        onClick={() => {
                          setManualMode(true);
                          setTypedName(typedName || 'My Local Retail Store');
                          setTypedHandle(typedHandle || '@localbrand');
                          setTypedBio(typedBio || 'Boutique collection. Finest handloom outfits, pure hand-crafted organic tea. Shipping daily across New Delhi. Order via link below 👇');
                        }}
                        className={`py-2 px-3 text-xs rounded-xl transition ${
                          manualMode 
                            ? 'bg-[#FF6B00] text-white font-medium shadow-md shadow-[#FF6B00]/15' 
                            : 'bg-[#141426] text-gray-400 hover:text-white'
                        }`}
                      >
                        Custom Payload
                      </button>
                    </div>
                  </div>

                  {!manualMode ? (
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono text-gray-400 font-semibold">Select Realistic Indian Presets</h4>
                      <div className="space-y-2">
                        {Object.keys(PRESET_PROFILES).map((key) => {
                          const profile = PRESET_PROFILES[key];
                          return (
                            <button
                              key={key}
                              onClick={() => handlePresetSelect(key)}
                              className={`w-full text-left p-3.5 rounded-2xl transition border flex items-center justify-between ${
                                selectedPresetKey === key && !manualMode
                                  ? 'bg-[#FF6B00]/5 border-[#FF6B00] text-white font-medium'
                                  : 'bg-[#141426] border-transparent text-gray-300 hover:bg-[#1a1a32] hover:text-white'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <div className="bg-[#1e1e38] p-2 rounded-xl">
                                  {getPlatformIcon(profile.platform, 16)}
                                </div>
                                <div className="leading-tight min-w-0">
                                  <p className="text-xs font-semibold text-white truncate">{profile.name}</p>
                                  <p className="text-[10px] text-gray-400 font-mono mt-0.5 truncate">{profile.handle}</p>
                                </div>
                              </div>
                              <div className="text-right shrink-0">
                                <span className="text-[10px] font-mono bg-[#0c0c16] border border-[#2e2e4f] px-2 py-0.5 rounded text-gray-300">
                                  {(profile.followers / 1000).toFixed(1)}k
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-3">
                      <h4 className="text-xs font-mono text-gray-400">Custom Scraped Details</h4>
                      
                      <div className="space-y-2">
                        <div>
                          <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Target Platform</label>
                          <select
                            value={typedPlatform}
                            onChange={(e: any) => setTypedPlatform(e.target.value)}
                            className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                          >
                            <option value="instagram">Instagram Account</option>
                            <option value="linkedin">LinkedIn Profile</option>
                            <option value="facebook_page">Facebook Business Page</option>
                            <option value="facebook_profile">Facebook Standard Profile</option>
                            <option value="twitter_x">Twitter/X Profile</option>
                            <option value="threads">Threads Account</option>
                            <option value="tiktok">TikTok Profile</option>
                            <option value="pinterest">Pinterest Board/Account</option>
                            <option value="youtube">YouTube Video Channel</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[10px] uppercase font-mono text-gray-400 block mb-1">Profile Scrape JSON</label>
                          <textarea
                            value={pastedJson}
                            onChange={(e) => handlePastedJsonChange(e.target.value)}
                            placeholder='{"username": "@socialpilot_growth", "followers": 65400, "bio": "AI-powered social audits & diagnostic scorecards. Leverage tools to scale conversion rates."}'
                            className="w-full h-32 bg-[#141426] border border-[#2e2e4f] rounded-xl p-2 font-mono text-[9px] text-gray-300 placeholder-gray-500 focus:outline-none focus:border-[#FF6B00]"
                          />
                          {jsonError && <p className="text-[9px] text-amber-300 leading-tight mt-1">{jsonError}</p>}
                          <p className="text-[9px] text-gray-500 italic mt-1 font-mono">Tip: Paste Apify scraper logs. It automatically extracts biographical and visual attributes.</p>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

                {/* Main Config Column */}
                <div className="md:col-span-3 bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-5">
                  <h3 className="text-xs uppercase font-mono text-gray-400 font-semibold tracking-wider">Scraped Attributes Blueprint</h3>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="text-[10px] text-gray-500 font-mono block mb-1 uppercase">Profile/Business Name</label>
                      <input
                        type="text"
                        disabled={!manualMode}
                        value={manualMode ? typedName : inputProfile.name}
                        onChange={(e) => setTypedName(e.target.value)}
                        className="w-full bg-[#141426] disabled:opacity-60 border border-[#2e2e4f] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 font-mono block mb-1 uppercase">Handle/Username</label>
                      <input
                        type="text"
                        disabled={!manualMode}
                        value={manualMode ? typedHandle : inputProfile.handle}
                        onChange={(e) => setTypedHandle(e.target.value)}
                        className="w-full bg-[#141426] disabled:opacity-60 border border-[#2e2e4f] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-500 font-mono block mb-1 uppercase">Scraped Biography/Headline</label>
                    <textarea
                      disabled={!manualMode}
                      value={manualMode ? typedBio : inputProfile.bio}
                      onChange={(e) => setTypedBio(e.target.value)}
                      rows={3}
                      className="w-full bg-[#141426] disabled:opacity-60 border border-[#2e2e4f] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#FF6B00] leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-3 gap-3.5">
                    <div>
                      <label className="text-[10px] text-gray-500 font-mono block mb-1 uppercase">Follower Count</label>
                      <input
                        type="number"
                        disabled={!manualMode}
                        value={manualMode ? typedFollowers : inputProfile.followers}
                        onChange={(e) => setTypedFollowers(Number(e.target.value))}
                        className="w-full bg-[#141426] disabled:opacity-60 border border-[#2e2e4f] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 font-mono block mb-1 uppercase">Posts Scraped</label>
                      <input
                        type="number"
                        disabled={!manualMode}
                        value={manualMode ? typedPostCount : inputProfile.postsCount}
                        onChange={(e) => setTypedPostCount(Number(e.target.value))}
                        className="w-full bg-[#141426] disabled:opacity-60 border border-[#2e2e4f] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-gray-500 font-mono block mb-1 uppercase">External Website</label>
                      <input
                        type="text"
                        placeholder="Missing"
                        disabled={!manualMode}
                        value={manualMode ? typedWebsite : inputProfile.website}
                        onChange={(e) => setTypedWebsite(e.target.value)}
                        className="w-full bg-[#141426] disabled:opacity-60 border border-[#2e2e4f] rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00] placeholder-amber-400/80 italic"
                      />
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#1e1e38] flex justify-end">
                    <button
                      onClick={runProfileAudit}
                      disabled={isLoadingAudit}
                      className="w-full sm:w-auto bg-[#FF6B00] hover:bg-orange-600 disabled:bg-orange-800 disabled:opacity-50 text-white font-medium font-display px-6 py-3.5 rounded-xl text-sm transition-all flex items-center justify-center gap-3 shadow-lg shadow-orange-500/20"
                    >
                      {isLoadingAudit ? (
                        <>
                          <RefreshCw size={16} className="animate-spin" />
                          <span>Generating AI Scrapes...</span>
                        </>
                      ) : (
                        <>
                          <Sparkles size={16} />
                          <span>Instigate Live AI Audit</span>
                        </>
                      )}
                    </button>
                  </div>

                </div>

              </div>

              {/* Loader with progress messages */}
              {isLoadingAudit && (
                <div className="bg-[#141426] border border-[#2e2e4f] p-8 rounded-3xl text-center space-y-4 shadow-xl">
                  <div className="flex justify-center">
                    <div className="relative">
                      <div className="w-16 h-16 rounded-full border-4 border-gray-700 border-t-[#FF6B00] animate-spin" />
                      <Cpu className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white animate-pulse" size={20} />
                    </div>
                  </div>
                  <h4 className="text-sm font-semibold font-display text-white">Evaluating Digital Footprint</h4>
                  <p className="text-xs text-gray-300 font-mono italic animate-pulse">{loadingProgressText}</p>
                </div>
              )}

            </div>
          )}

          {/* TAB 2: AUDIT REPORTS CENTER */}
          {activeTab === 'dashboard' && auditResult && (
            <div className="space-y-6 max-w-6xl mx-auto">
              
              {/* Profile details header widget */}
              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl flex flex-col md:flex-row items-start md:items-center justify-between gap-6 print:bg-white print:text-black print:border-black print:p-4 print:rounded-none">
                
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-[#6C3483] to-[#FF6B00] p-0.5 shadow-lg shrink-0">
                    <img 
                      src={manualMode ? 'https://picsum.photos/seed/custom/100/100' : inputProfile.profilePicture} 
                      alt="" 
                      className="w-full h-full object-cover rounded-2xl"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="text-xl font-bold font-display text-white print:text-black">{auditResult.profile_details.name}</h3>
                      <span className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-gray-800 text-gray-200 border border-gray-700">
                        {getPlatformIcon(auditResult.platform, 11)}
                        {auditResult.platform.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-xs text-gray-400 font-mono mt-0.5 print:text-gray-700">{auditResult.profile_details.handle}</p>
                    <p className="text-xs text-gray-300 mt-2 max-w-xl truncate print:text-gray-900 italic font-mono">
                      &quot;{auditResult.profile_details.bio}&quot;
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4 shrink-0 font-mono w-full md:w-auto mt-4 md:mt-0 pt-4 md:pt-0 border-t md:border-t-0 border-[#1e1e38]">
                  <div className="bg-[#141426] p-3 rounded-2xl text-center print:bg-slate-100">
                    <p className="text-[10px] text-gray-400 uppercase">Followers</p>
                    <p className="text-sm font-bold text-white mt-1 print:text-black">
                      {auditResult.profile_details.followers.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-[#141426] p-3 rounded-2xl text-center print:bg-slate-100">
                    <p className="text-[10px] text-gray-400 uppercase">Posts Scraped</p>
                    <p className="text-sm font-bold text-white mt-1 print:text-black">
                      {auditResult.profile_details.posts_count}
                    </p>
                  </div>
                </div>

              </div>

              {/* Main Scorecard Overview */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Circular Gauge Score Widget */}
                <div className="bg-gradient-to-tr from-[#141426] to-[#1d143c] border border-[#2e1f48] p-6 rounded-3xl text-center flex flex-col justify-between relative overflow-hidden print:bg-white print:border-black print:text-black">
                  
                  <div>
                    <h4 className="text-xs uppercase font-mono text-gray-400 font-semibold tracking-wider">Sanyukt Audit Score</h4>
                    <p className="text-[10px] text-gray-500 font-mono uppercase mt-0.5">Aggregate Weighted Average</p>
                  </div>

                  <div className="my-6 flex justify-center items-center relative">
                    {/* SVG circular arc */}
                    <div className="relative flex items-center justify-center">
                      <svg width="150" height="150" className="rotate-[-90deg]">
                        <circle 
                          cx="75" 
                          cy="75" 
                          r="60" 
                          className="stroke-gray-800" 
                          strokeWidth="10" 
                          fill="transparent" 
                        />
                        <circle 
                          cx="75" 
                          cy="75" 
                          r="60" 
                          stroke={getScoreColor(auditResult.overall_score)} 
                          strokeWidth="10" 
                          fill="transparent" 
                          strokeDasharray={2 * Math.PI * 60}
                          style={{
                            strokeDashoffset: (2 * Math.PI * 60) - (auditResult.overall_score / 100) * (2 * Math.PI * 60),
                            transition: 'stroke-dashoffset 1.5s ease-in-out'
                          }}
                          strokeLinecap="round"
                        />
                      </svg>
                      <div className="absolute flex flex-col items-center">
                        <span className="text-3xl font-extrabold text-white print:text-black">{auditResult.overall_score}<span className="text-xs text-gray-400 ml-0.5">/100</span></span>
                        <span className="text-[10px] uppercase font-mono tracking-wider font-semibold bg-gray-800 text-gray-100 border border-gray-700 px-2 py-0.5 rounded-full mt-1.5">
                          {auditResult.grade}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="text-xs text-gray-300 px-4 leading-relaxed print:text-black">
                    Your account falls in the <strong className="text-[#FF6B00]">{auditResult.grade}</strong> bucket. Resolve the critical issues below to cross the <span className="text-[#00C853] font-medium font-mono">90+ Excellent</span> mark!
                  </div>

                </div>

                {/* Categories scores bars */}
                <div className="md:col-span-2 bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl flex flex-col justify-between print:bg-white print:border-black print:text-black">
                  
                  <div>
                    <h4 className="text-xs uppercase font-mono text-gray-400 font-semibold tracking-wider">Weighted Dimensions Performance</h4>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">6-Core Weighted Audits breakdown</p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 my-5">
                    {auditResult.category_scores.map((cat, idx) => {
                      const pct = (cat.score / cat.maxScore) * 100;
                      return (
                        <div key={idx} className="bg-[#141426] p-3.5 rounded-2xl flex flex-col justify-between print:bg-slate-100">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-gray-300 print:text-black">{cat.name}</span>
                            <span className="text-white font-mono print:text-black">{cat.score} / {cat.maxScore}</span>
                          </div>
                          
                          {/* Progress Line */}
                          <div className="w-full h-1.5 bg-gray-800 rounded-full mt-2 relative overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-[#FF6B00] to-[#6C3483] rounded-full"
                              style={{ width: `${pct}%` }}
                            />
                          </div>
                          <p className="text-[9px] text-gray-400 mt-1.5 italic line-clamp-2 leading-tight print:text-gray-700">
                            {cat.assessment}
                          </p>
                        </div>
                      );
                    })}
                  </div>

                  <p className="text-[11px] text-gray-500 font-mono mt-1 text-center">Weights: Profile Optimization (20%), Content Quality (20%), Engagement (15%), SEO (15%), Branding (15%), Leads (15%)</p>

                </div>

              </div>

              {/* Quick bio optimizations (Direct Fixing Feature) */}
              <div className="bg-[#101021] border border-[#2e1e3e]/30 p-6 rounded-3xl space-y-4 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 shrink-0">
                  <span className="text-[10px] uppercase font-mono bg-[#6C3483]/10 text-purple-300 border border-[#6C3483]/30 px-2.5 py-0.5 rounded-md">
                    Direct Fixing Feature
                  </span>
                </div>
                
                <div>
                  <h3 className="text-sm font-bold font-display text-white flex items-center gap-2">
                    <PenTool size={16} className="text-[#FF6B00]" />
                    Bio & Headline Live Rescorer (Bio/Headline Sudhaar Box)
                  </h3>
                  <p className="text-xs text-gray-300 mt-1">
                    Tweak your scraped biography or punch-headline below to test your keyword density, length, and call-to-action indicators in real-time.
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                  
                  <div className="md:col-span-2 space-y-2">
                    <textarea
                      value={fixEditableBio}
                      onChange={(e) => setFixEditableBio(e.target.value)}
                      rows={3}
                      className="w-full bg-[#0c0c16] border border-[#2e2e4f] rounded-2xl p-3 text-xs text-gray-200 focus:outline-none focus:border-[#FF6B00] leading-relaxed"
                      placeholder="Write your optimized social media bio here..."
                    />
                    <div className="flex items-center justify-between text-[11px] font-mono text-gray-400">
                      <span>Length: <strong className={fixEditableBio.length < 50 ? 'text-amber-300' : 'text-emerald-400'}>{fixEditableBio.length}</strong> characters</span>
                      <span>Target: &gt; 50 chars with 1 conversion CTA trigger</span>
                    </div>
                  </div>

                  <div className="p-4 bg-[#141426] rounded-2xl flex flex-col justify-between border border-[#2e2e4f]">
                    <div>
                      <p className="text-[10px] text-gray-500 font-mono uppercase">Rescore Result</p>
                      
                      {bioScoreIsFixing ? (
                        <div className="mt-4 flex items-center gap-2 text-xs text-[#FF6B00]">
                          <RefreshCw size={14} className="animate-spin" />
                          <span>Scanning optimized syntax...</span>
                        </div>
                      ) : bioOptimizedScore !== null ? (
                        <div className="mt-2 space-y-2">
                          <div className="flex items-end gap-2">
                            <span className="text-3xl font-extrabold text-emerald-400">{bioOptimizedScore}</span>
                            <span className="text-[10px] text-emerald-500 font-mono mb-1">/100 points</span>
                          </div>
                          <p className="text-[10px] text-emerald-300 bg-emerald-500/10 p-1 px-1.5 rounded-md border border-emerald-500/15 flex items-center gap-1.5">
                            <Check size={10} strokeWidth={3} /> Re-scrutiny Passed Successfully!
                          </p>
                        </div>
                      ) : (
                        <p className="text-xs text-gray-400 mt-2">Modify the text box and press calculate to test improvements.</p>
                      )}
                    </div>

                    <button
                      onClick={auditLocalBioFix}
                      className="bg-[#6C3483] hover:bg-[#83469d] text-white text-xs font-medium px-4 py-2 mt-4 rounded-xl transition flex items-center justify-center gap-2"
                    >
                      <Cpu size={14} />
                      Calculate Optimized Score
                    </button>
                  </div>

                </div>

              </div>

              {/* Identified Issues & Recommended Fixes List (Muddey Aur Samadhaan) */}
              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4 print:bg-white print:border-black print:text-black">
                
                <div className="flex items-center justify-between flex-wrap gap-3">
                  <div>
                    <h4 className="text-xs uppercase font-mono text-gray-400 font-semibold tracking-wider">Platform Issues & Recommended Fixes</h4>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">Muddey Aur Sudhaar Upay</p>
                  </div>
                  
                  <div className="flex gap-2">
                    <span className="text-[10px] bg-red-500/10 text-red-400 border border-red-500/10 px-2 py-0.5 rounded-md font-mono">
                      {auditResult.issues.filter(i => i.severity.toLowerCase() === 'high' && !resolvedIssues.includes(i.id)).length} HIGH
                    </span>
                    <span className="text-[10px] bg-amber-500/10 text-amber-300 border border-amber-500/10 px-2 py-0.5 rounded-md font-mono">
                      {auditResult.issues.filter(i => i.severity.toLowerCase() === 'medium' && !resolvedIssues.includes(i.id)).length} MEDIUM
                    </span>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  {auditResult.issues.map((issue) => {
                    const isResolved = resolvedIssues.includes(issue.id);
                    return (
                      <div 
                        key={issue.id} 
                        className={`p-4 rounded-2xl border transition duration-200 ${
                          isResolved 
                            ? 'bg-emerald-500/5 border-emerald-500/30 opacity-75' 
                            : 'bg-[#141426] border-[#2e2e4f] hover:border-gray-700'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          
                          <div className="space-y-1 min-w-0">
                            
                            {/* Title & Severity Badge */}
                            <div className="flex items-center gap-2 flex-wrap">
                              <span className={`text-[8px] uppercase font-mono px-2 py-0.5 rounded font-semibold ${getSeverityColor(issue.severity)}`}>
                                {issue.severity}
                              </span>
                              <h5 className={`text-xs font-bold leading-snug ${isResolved ? 'text-gray-400 line-through' : 'text-white'}`}>
                                {issue.issue}
                              </h5>
                              <span className="text-[10px] text-[#FF6B00] font-mono whitespace-nowrap">
                                ({issue.hinglishTitle})
                              </span>
                            </div>

                            <p className="text-xs text-slate-300 leading-relaxed pt-1.5 font-display max-w-2xl">
                              💡 <strong>Upay (Fix):</strong> {issue.recommendation}
                            </p>
                            
                            <p className="text-[11px] text-gray-400 italic font-mono leading-relaxed max-w-2xl">
                              {issue.hinglishRecommendation}
                            </p>

                          </div>

                          {/* Trigger simulated fix */}
                          <div className="shrink-0 pt-1">
                            {isResolved ? (
                              <span className="text-emerald-400 text-xs font-mono font-semibold flex items-center gap-1.5 bg-emerald-500/10 px-2.5 py-1 rounded-xl">
                                <CheckCircle size={14} className="text-emerald-400" />
                                Checked
                              </span>
                            ) : (
                              <button
                                onClick={() => applyAutoIssueFix(issue.id, `🚀 Elevate your brand with ${auditResult.profile_details.name}!\n🔥 High-growth strategies, detailed profile analytics diagnostics and tools.\n👇 Book your free audits diagnostic below:\nsocialpilot.ai/free-consultation`)}
                                className="bg-[#FF6B00]/10 hover:bg-[#FF6B00] text-[#FF6B00] hover:text-white border border-[#FF6B00]/25 transition-all text-[10px] font-semibold px-2.5 py-1.5 rounded-lg"
                              >
                                Auto Suggest Fix
                              </button>
                            )}
                          </div>

                        </div>
                      </div>
                    );
                  })}

                  {auditResult.issues.length === 0 && (
                    <div className="text-center p-6 bg-[#141426] rounded-2xl border border-dashed border-[#2e2e4f]">
                      <CheckCircle className="mx-auto text-[#00C853] mb-2" size={28} />
                      <p className="text-xs font-semibold text-white">Pratishthit Balance! No problems detected.</p>
                      <p className="text-[11px] text-gray-400 mt-0.5">Your scraping profiles hit all automated parameters accurately.</p>
                    </div>
                  )}
                </div>

              </div>

              {/* Recommendations and copywriting rewrites (Sudhaar Recommendations) */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Visual Bio Copy Studio */}
                <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4 print:bg-white print:border-black print:text-black">
                  <div>
                    <h4 className="text-xs uppercase font-mono text-gray-400 font-semibold tracking-wider">AI Generated Copy Studio</h4>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">Bio & Headline Rewrites for Indian Markets</p>
                  </div>

                  <div className="space-y-3.5">
                    {auditResult.ai_recommendations.bio_rewrites.map((bioOption, index) => (
                      <div key={index} className="bg-[#141426] p-4 rounded-2xl border border-[#2e2e4f] space-y-2 relative font-mono text-xs text-gray-200 leading-relaxed print:bg-slate-100">
                        <span className="absolute top-3.5 right-3.5 text-[9px] text-[#FF6B00] uppercase font-mono tracking-wider font-semibold">Option {index + 1}</span>
                        <p className="whitespace-pre-line pr-12">{bioOption}</p>
                        
                        <div className="pt-2.5 border-t border-[#1e1e38] flex items-center justify-between">
                          <button
                            onClick={() => {
                              setFixEditableBio(bioOption);
                              setCopiedNotification(`Suggestion ${index + 1} Bio text applied to editing box`);
                            }}
                            className="text-[10px] text-purple-300 hover:text-white flex items-center gap-1 transition"
                          >
                            <RefreshCw size={10} /> Use in Rescorer
                          </button>
                          <button
                            onClick={() => copyToClipboard(bioOption, `AI Suggestion Option ${index + 1} Bio`)}
                            className="bg-[#1e1e38] hover:bg-[#2e2e4f] p-1.5 rounded-lg text-gray-400 hover:text-white transition"
                          >
                            <Copy size={12} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>

                </div>

                {/* Growth Strategy & SEO keywords lists */}
                <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-5 print:bg-white print:border-black print:text-black">
                  
                  <div>
                    <h4 className="text-xs uppercase font-mono text-gray-400 font-semibold tracking-wider">Custom growth Tactics</h4>
                    <p className="text-[10px] text-gray-500 font-mono mt-0.5">Competitor Hooks & Campaign Opportunities</p>
                  </div>

                  <div className="space-y-3 text-xs leading-relaxed">
                    <h5 className="text-[10px] font-mono text-[#FF6B00] uppercase tracking-wider font-bold">SEO & Hashtag Targets:</h5>
                    <div className="flex flex-wrap gap-1.5">
                      {auditResult.ai_recommendations.seo_keywords.map((word, idx) => (
                        <span key={idx} className="bg-[#141426] border border-[#2e2e4f] text-[10px] text-gray-300 font-mono p-1 px-2.5 rounded-full print:bg-slate-100">
                          #{word.replace(/\s+/g, '')}
                        </span>
                      ))}
                    </div>

                    <h5 className="text-[10px] font-mono text-purple-400 uppercase tracking-wider font-bold pt-2">Campaign Ideas:</h5>
                    <ul className="space-y-2 list-none pl-0">
                      {auditResult.ai_recommendations.growth_strategy.slice(0, 3).map((strat, idx) => (
                        <li key={idx} className="flex gap-2.5 items-start bg-[#141426] p-3 rounded-2xl border border-[#2e2e4f] text-gray-300">
                          <TrendingUp size={14} className="text-[#00C853] shrink-0 mt-0.5" />
                          <span>{strat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                </div>

              </div>

              {/* Competitor Insights Box */}
              <div className="bg-[#141426] border border-[#2e2e4f] p-5 rounded-3xl flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="bg-orange-500/15 p-2 rounded-xl text-orange-400">
                    <Target size={20} />
                  </div>
                  <div>
                    <h4 className="text-xs uppercase font-mono text-gray-400">Campaign Model Suggestions</h4>
                    <p className="text-xs text-gray-200 mt-1 max-w-xl">
                      {auditResult.ai_recommendations.lead_generation_campaigns?.[0] || 'Create highly descriptive bio links with custom checkout and discount codes to conversion funnel paths.'}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setActiveTab('action-plan')}
                  className="bg-[#FF6B00] hover:bg-orange-600 text-white font-mono text-xs px-4 py-2 rounded-xl transition"
                >
                  View 30-Day Plan &rarr;
                </button>
              </div>

            </div>
          )}

          {/* TAB 3: POST CAPTION ANALYZER */}
          {activeTab === 'post-analyzer' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-tr from-[#1a1a2e] to-[#121c25] p-6.5 rounded-3xl border border-[#1e2e3f]">
                <h3 className="text-xl font-bold font-display text-white">Hinglish Caption and Hook Auditor</h3>
                <p className="text-xs text-gray-300 mt-1">
                  Draft, optimize, and proofread your post hooks, CTA placements, readability paragraphs structure, and engagement indicators instantly using artificial intelligence before publishing.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                
                {/* Configuration Input Column */}
                <div className="md:col-span-2 space-y-4 bg-[#0c0c16] border border-[#1e1e38] p-5 rounded-3xl">
                  
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono font-semibold block mb-1">Target Media Platform</label>
                    <select
                      value={postSandboxPlatform}
                      onChange={(e) => setPostSandboxPlatform(e.target.value)}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    >
                      <option value="instagram">Instagram Reel / Post</option>
                      <option value="linkedin">LinkedIn Corporate Post</option>
                      <option value="facebook_page">Facebook Business Update</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono font-semibold block mb-1">Target Audience Segment</label>
                    <input
                      type="text"
                      value={postSandboxAudience}
                      onChange={(e) => setPostSandboxAudience(e.target.value)}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                      placeholder="e.g. Young programmers, foodies, fashionistas"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono font-semibold block mb-1">Post Caption Draft to Audit</label>
                    <textarea
                      value={postSandboxText}
                      onChange={(e) => setPostSandboxText(e.target.value)}
                      rows={6}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl p-3 text-xs text-slate-200 leading-relaxed font-sans focus:outline-none focus:border-[#FF6B00]"
                      placeholder="Paste your caption text draft here..."
                    />
                    <p className="text-[10px] text-gray-500 font-mono mt-1 text-right">{postSandboxText.length} characters</p>
                  </div>

                  <button
                    onClick={runPostAnalysis}
                    disabled={isAnalyzingPost}
                    className="w-full bg-[#FF6B00] hover:bg-orange-600 disabled:bg-orange-850 text-white font-medium text-xs py-3 rounded-xl transition flex items-center justify-center gap-2"
                  >
                    {isAnalyzingPost ? (
                      <>
                        <RefreshCw size={13} className="animate-spin" />
                        <span>Evaluating Copy Quality...</span>
                      </>
                    ) : (
                      <>
                        <Cpu size={14} />
                        <span>Audit Post Caption</span>
                      </>
                    )}
                  </button>

                </div>

                {/* Score Output Column */}
                <div className="md:col-span-3 space-y-4">
                  
                  {isAnalyzingPost ? (
                    <div className="bg-[#0c0c16] border border-[#1e1e38] p-12 rounded-3xl text-center space-y-4">
                      <div className="flex justify-center">
                        <RefreshCw size={32} className="text-[#FF6B00] animate-spin" />
                      </div>
                      <p className="text-xs font-mono text-gray-400">Testing caption against 12 Qualitative Audit Indicators...</p>
                    </div>
                  ) : postError ? (
                    <div className="bg-red-500/10 border border-red-500/20 text-red-300 p-5 rounded-2xl">
                      <p className="text-xs font-semibold">Failed to process post analysis report: {postError}</p>
                    </div>
                  ) : postAnalysis ? (
                    <div className="space-y-4">
                      
                      {/* Readability & Virality Meter Cards */}
                      <div className="grid grid-cols-2 gap-4">
                        <div className="bg-[#0c0c16] border border-[#1e1e38] p-4 rounded-2xl text-center">
                          <p className="text-[10px] text-gray-500 font-mono uppercase">Readability Index</p>
                          <p className="text-2xl font-extrabold text-[#00C853] mt-1 font-mono">{postAnalysis.readability_score_out_of_100}%</p>
                          <div className="w-full h-1 bg-gray-800 rounded-full mt-2 overflow-hidden">
                            <div className="h-full bg-emerald-500" style={{ width: `${postAnalysis.readability_score_out_of_100}%` }} />
                          </div>
                        </div>

                        <div className="bg-[#0c0c16] border border-[#1e1e38] p-4 rounded-2xl text-center">
                          <p className="text-[10px] text-gray-500 font-mono uppercase">Shareability Meter</p>
                          <p className="text-2xl font-extrabold text-[#FF6B00] mt-1 font-mono">{postAnalysis.virality_meter_percentage}%</p>
                          <div className="w-full h-1 bg-gray-800 rounded-full mt-2 overflow-hidden">
                            <div className="h-full bg-orange-500" style={{ width: `${postAnalysis.virality_meter_percentage}%` }} />
                          </div>
                        </div>
                      </div>

                      {/* Overall critique statement */}
                      <div className="bg-[#141426] border border-[#2e2e4f] p-4 rounded-2xl text-xs leading-relaxed text-gray-300">
                        💬 <strong>Analysis Executive Critique:</strong> &quot;{postAnalysis.overall_critique}&quot;
                      </div>

                      {/* Selected Qualitative indicators checks */}
                      <div className="bg-[#0c0c16] border border-[#1e1e38] p-5 rounded-3xl space-y-3">
                        <h4 className="text-[11px] font-mono text-gray-400 uppercase tracking-wider font-semibold">12-factor Checklist Diagnostics</h4>
                        <div className="space-y-2">
                          {postAnalysis.qualitative_checks.slice(0, 5).map((check, idx) => {
                            let statusColor = "text-emerald-400 bg-emerald-500/10 border-emerald-500/25";
                            if (check.status.toLowerCase().includes('critical') || check.status.toLowerCase().includes('fix')) {
                              statusColor = "text-red-400 bg-red-500/10 border-red-500/25";
                            } else if (check.status.toLowerCase().includes('polish') || check.status.toLowerCase().includes('need')) {
                              statusColor = "text-amber-300 bg-amber-500/10 border-amber-500/25";
                            }
                            return (
                              <div key={idx} className="bg-[#141426] p-3 rounded-xl flex flex-col justify-between border border-[#2e2e4f] text-xs">
                                <div className="flex items-center justify-between font-semibold flex-wrap gap-1.5">
                                  <span className="text-white">{check.name}</span>
                                  <span className={`text-[9px] font-mono border px-2 py-0.5 rounded-full ${statusColor}`}>
                                    {check.status}
                                  </span>
                                </div>
                                <p className="text-[11px] text-gray-400 mt-1 lines-clamp-2 leading-snug">
                                  {check.feedback}
                                </p>
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      {/* Structural Suggestion rephrases */}
                      <div className="bg-gradient-to-r from-[#141426] to-[#1e1436] border border-[#2e1c4e]/50 p-5 rounded-3xl space-y-3">
                        <h4 className="text-[11px] font-mono text-purple-300 uppercase tracking-wider font-bold">Suggested Alternative First Line Hooks</h4>
                        <div className="space-y-2.5">
                          {postAnalysis.structural_rephrasings.alternative_hooks.map((hook, idx) => (
                            <div key={idx} className="bg-[#0c0c16] p-3 rounded-xl text-xs flex items-start gap-2.5 group relative border border-transparent hover:border-[#6C3483]">
                              <Flame size={14} className="text-[#FF6B00] shrink-0 mt-0.5" />
                              <p className="text-gray-200 select-all pr-8 leading-relaxed font-mono">{hook}</p>
                              <button
                                onClick={() => {
                                  // replace first line or simple copy
                                  copyToClipboard(hook, `First Line Hook Option ${idx+1}`);
                                }}
                                className="absolute right-3 top-3 text-gray-500 hover:text-white transition"
                              >
                                <Copy size={11} />
                              </button>
                            </div>
                          ))}
                        </div>

                        <div className="pt-2">
                          <p className="text-[10px] text-gray-400 font-mono block">PROPOSED CONVERSIONS CTA:</p>
                          <div className="bg-[#0c0c16]/50 p-3 rounded-xl text-xs text-purple-200 leading-relaxed italic mt-1 relative font-mono">
                            &quot;{postAnalysis.structural_rephrasings.proposed_cta}&quot;
                            <button
                              onClick={() => copyToClipboard(postAnalysis.structural_rephrasings.proposed_cta, 'CTA Suggestion')}
                              className="absolute right-3.5 top-3.5 text-gray-500 hover:text-white transition"
                            >
                              <Copy size={11} />
                            </button>
                          </div>
                        </div>
                      </div>

                    </div>
                  ) : (
                    <div className="bg-[#0c0c16] border border-[#1e1e38] p-12 rounded-3xl text-center text-gray-400">
                      <PenTool className="mx-auto text-gray-600 mb-3" size={32} />
                      <h4 className="text-xs font-semibold text-white">Pratishthit Sandbox Empty</h4>
                      <p className="text-[11px] text-gray-500 mt-0.5">Paste a post caption or click the Run button to diagnostic checks.</p>
                    </div>
                  )}

                </div>

              </div>

            </div>
          )}

          {/* TAB 4: 30-DAY CONTENT PLAN */}
          {activeTab === 'action-plan' && auditResult && (
            <div className="max-w-5xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-tr from-[#141426] to-[#122321] border border-[#1d332d] p-6 rounded-3xl">
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 px-2.5 py-0.5 rounded-full uppercase font-mono tracking-wider">
                  Bilingual Calendar
                </span>
                <h3 className="text-xl font-bold font-display text-white mt-1.5 flex items-center gap-1.5">
                  <Calendar size={18} className="text-[#FF6B00]" />
                  30-Day Content Road-Map (30-Din Karvai Plan)
                </h3>
                <p className="text-xs text-gray-300 mt-1 max-w-2xl leading-relaxed">
                  Day-by-day customized list to increase brand clarity and profile discoverability. Proposes Hinglish hook formulas, post directions, and high volume target hashtags.
                </p>
              </div>

              {/* Day Selection Slider / Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                
                {/* Visual day selectors */}
                <div className="space-y-2 max-h-[480px] overflow-y-auto pr-2">
                  <span className="text-[10px] text-gray-500 font-semibold uppercase tracking-wider block mb-1">DAYS TIMELINE:</span>
                  
                  {/* Generate 30 days selection items map */}
                  {Array.from({ length: 30 }).map((_, i) => {
                    const dayNum = i + 1;
                    const isSelected = activeDayPlan === dayNum;
                    
                    // Highlight day 1, 2 as filled from AI response, and pad others nicely
                    const hasData = dayNum === 1 || dayNum === 2;
                    
                    return (
                      <button
                        key={dayNum}
                        onClick={() => setActiveDayPlan(dayNum)}
                        className={`w-full text-left p-3 rounded-xl transition flex items-center justify-between border ${
                          isSelected 
                            ? 'bg-[#FF6B00] border-transparent text-white font-semibold' 
                            : 'bg-[#141426] border-transparent text-gray-400 hover:text-white hover:bg-[#1a1a32]'
                        }`}
                      >
                        <span className="text-xs font-mono">Day {dayNum} Plan</span>
                        {hasData ? (
                          <span className={`text-[8px] px-1 rounded uppercase font-mono tracking-wider font-semibold ${
                            isSelected ? 'bg-white text-[#FF6B00]' : 'bg-[#FF6B00]/10 text-[#FF6B00]'
                          }`}>Active</span>
                        ) : (
                          <span className="text-[8px] text-gray-500 font-mono">Simulated</span>
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Main Selected Day Plan Details */}
                <div className="md:col-span-3 bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4">
                  
                  {/* Load AI content for Selected Day */}
                  {activeDayPlan === 1 ? (
                    <div className="space-y-4">
                      
                      <div className="border-b border-[#1e1e38] pb-3 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-gray-500 font-mono uppercase">Timeline Day 1 / Phase 01: Setup & Warmup</span>
                          <h4 className="text-lg font-bold font-display text-white mt-1">
                            {auditResult.ai_recommendations.thirty_day_plan?.[0]?.postTitle || 'Day 1 Post Title'}
                          </h4>
                        </div>
                        <span className="bg-[#6C3483]/10 text-purple-300 border border-[#6C3483]/20 px-2.5 py-1 text-xs rounded-xl font-mono">
                          Theme: {auditResult.ai_recommendations.thirty_day_plan?.[0]?.theme || 'Theme'}
                        </span>
                      </div>

                      <div className="space-y-3 text-xs leading-relaxed">
                        <div>
                          <label className="text-[10px] text-[#FF6B00] font-mono tracking-wider block uppercase">Post Direction Outline:</label>
                          <p className="text-gray-200 mt-1.5 leading-relaxed bg-[#141426] p-3 rounded-xl border border-[#2e2e4f]">
                            {auditResult.ai_recommendations.thirty_day_plan?.[0]?.description}
                          </p>
                        </div>

                        <div>
                          <label className="text-[10px] text-purple-400 font-mono tracking-wider block uppercase pt-2">Bilingual Hinglish Caption Hook Suggestion:</label>
                          <div className="bg-[#0c0c16] p-4.5 rounded-xl border border-[#2e2e4f] text-gray-300 italic mt-1.5 relative leading-relaxed font-mono">
                            &quot;{auditResult.ai_recommendations.thirty_day_plan?.[0]?.captions_hinglish_hook}&quot;
                            <button
                              onClick={() => copyToClipboard(auditResult.ai_recommendations.thirty_day_plan?.[0]?.captions_hinglish_hook || '', 'Day 1 Hook')}
                              className="absolute right-3.5 top-3.5 text-gray-500 hover:text-white transition"
                            >
                              <Copy size={11} />
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 font-mono tracking-wider block uppercase pt-2">Recommended Target Tag Pairings: (Hashtags)</label>
                          <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                            {auditResult.ai_recommendations.thirty_day_plan?.[0]?.recommended_hashtags.split(/\s+/).map((tag, idx) => (
                              <span key={idx} className="bg-[#141426] border border-[#2e2e4f] p-1 px-2.5 rounded text-gray-300">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  ) : activeDayPlan === 2 ? (
                    <div className="space-y-4">
                      
                      <div className="border-b border-[#1e1e38] pb-3 flex items-center justify-between">
                        <div>
                          <span className="text-[10px] text-gray-500 font-mono uppercase">Timeline Day 2 / Phase 01: Setup & Warmup</span>
                          <h4 className="text-lg font-bold font-display text-white mt-1">
                            {auditResult.ai_recommendations.thirty_day_plan?.[1]?.postTitle || 'Day 2 Post Title'}
                          </h4>
                        </div>
                        <span className="bg-[#6C3483]/10 text-purple-300 border border-[#6C3483]/20 px-2.5 py-1 text-xs rounded-xl font-mono">
                          Theme: {auditResult.ai_recommendations.thirty_day_plan?.[1]?.theme || 'Spotlight'}
                        </span>
                      </div>

                      <div className="space-y-3 text-xs leading-relaxed">
                        <div>
                          <label className="text-[10px] text-[#FF6B00] font-mono tracking-wider block uppercase">Post Direction Outline:</label>
                          <p className="text-gray-200 mt-1.5 leading-relaxed bg-[#141426] p-3 rounded-xl border border-[#2e2e4f]">
                            {auditResult.ai_recommendations.thirty_day_plan?.[1]?.description}
                          </p>
                        </div>

                        <div>
                          <label className="text-[10px] text-purple-400 font-mono tracking-wider block uppercase pt-2">Bilingual Hinglish Caption Hook Suggestion:</label>
                          <div className="bg-[#0c0c16] p-4.5 rounded-xl border border-[#2e2e4f] text-gray-300 italic mt-1.5 relative leading-relaxed font-mono">
                            &quot;{auditResult.ai_recommendations.thirty_day_plan?.[1]?.captions_hinglish_hook}&quot;
                            <button
                              onClick={() => copyToClipboard(auditResult.ai_recommendations.thirty_day_plan?.[1]?.captions_hinglish_hook || '', 'Day 2 Hook')}
                              className="absolute right-3.5 top-3.5 text-gray-500 hover:text-white transition"
                            >
                              <Copy size={11} />
                            </button>
                          </div>
                        </div>

                        <div>
                          <label className="text-[10px] text-gray-500 font-mono tracking-wider block uppercase pt-2">Recommended Target Tag Pairings: (Hashtags)</label>
                          <div className="mt-2 flex flex-wrap gap-1.5 font-mono text-[10px]">
                            {auditResult.ai_recommendations.thirty_day_plan?.[1]?.recommended_hashtags.split(/\s+/).map((tag, idx) => (
                              <span key={idx} className="bg-[#141426] border border-[#2e2e4f] p-1 px-2.5 rounded text-gray-300">
                                {tag}
                              </span>
                            ))}
                          </div>
                        </div>

                      </div>

                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="border-b border-[#1e1e38] pb-3">
                        <span className="text-[10px] text-gray-500 font-mono uppercase">Timeline Day {activeDayPlan} / Simulated Progressions</span>
                        <h4 className="text-lg font-bold font-display text-white mt-1">Day {activeDayPlan}: Dynamic Brand Amplification Concept</h4>
                      </div>

                      <div className="space-y-3 text-xs text-gray-300 leading-relaxed bg-[#141426] p-6 rounded-2xl border border-[#2e2e4f]">
                        <p>💡 <strong>Simulated Recommendation for Day {activeDayPlan}:</strong></p>
                        <p className="mt-2">
                          Build a collaborative carousel showcasing three quick common user mistakes inside the <strong className="text-[#FF6B00]">{auditResult.profile_details.name}</strong> industry niche. Highlight how traditional local methods resolve these gaps.
                        </p>
                        <p className="mt-2 font-mono text-[11px] text-gray-400 italic">
                          &quot;Dosto, kya aap bhi ye galti kar rahe hain? 🤨 Baaki creators se alag dikhne ke liye hamara aaj ka template check karein...&quot;
                        </p>
                        <div className="pt-4 flex flex-wrap gap-1.5 font-mono text-[10px]">
                          <span className="bg-[#0c0c16] px-2 py-0.5 rounded text-gray-400">#day{activeDayPlan}strategy</span>
                          <span className="bg-[#0c0c16] px-2 py-0.5 rounded text-gray-400">#{auditResult.profile_details.name.replace(/\s+/g, '').toLowerCase()}</span>
                        </div>
                      </div>
                    </div>
                  )}

                </div>

              </div>

            </div>
          )}

          {/* TAB: CONTENT GENERATOR */}
          {activeTab === 'content-generator' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-r from-[#1a1a32] to-[#251230] p-6.5 rounded-3xl border border-[#2e1c44] space-y-2">
                <span className="text-[10px] bg-violet-500/10 text-violet-300 border border-violet-500/35 px-2.5 py-0.5 rounded-full uppercase font-mono tracking-widest font-bold">Bulk Distribution Engine</span>
                <h3 className="text-2xl font-bold font-display text-white">Multi-Channel AI Repurposer</h3>
                <p className="text-xs text-gray-300 max-w-2xl leading-relaxed">
                  Have a draft caption or video concept? Type it below and watch the AI instantly break it down into optimized text assets for Instagram Reels, TikTok, LinkedIn, Twitter threads, Pinterest, and YouTube descriptions.
                </p>
              </div>

              {repurposeError && (
                <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 p-4.5 rounded-2xl text-xs flex items-center gap-2">
                  <AlertCircle size={14} />
                  <span>{repurposeError}. Using offline local optimized generator instead!</span>
                </div>
              )}

              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4">
                <div>
                  <label className="text-[10px] text-gray-400 uppercase font-mono block mb-1">Enter Master Content Draft or Concept Idea</label>
                  <textarea
                    value={generatorText}
                    onChange={(e) => setGeneratorText(e.target.value)}
                    placeholder="E.g., We are opening a new boutique in Jaipur with pure handcrafted block cotton suits..."
                    className="w-full h-28 bg-[#141426] border border-[#2e2e4f] rounded-xl p-3 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                  />
                </div>

                <div className="flex justify-end">
                  <button
                    onClick={runRepurposing}
                    disabled={isRepurposing}
                    className="bg-gradient-to-r from-[#FF6B00] to-[#6C3483] hover:from-orange-600 hover:to-purple-700 text-white font-medium text-xs px-5 py-2.5 rounded-xl shadow-lg transition flex items-center gap-2"
                  >
                    {isRepurposing ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Repurposing Content...
                      </>
                    ) : (
                      <>
                        <Sparkles size={14} />
                        Repurpose for All 6 Channels
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Repurpose Outputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* 1. Instagram Reels */}
                <div className="bg-[#141426] border border-[#2e2e4f] p-5.5 rounded-3xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white flex items-center gap-2">
                      <Instagram size={14} className="text-orange-500" />
                      Instagram Reels
                    </span>
                    <button
                      onClick={() => {
                        const out = repurposeOutput?.instagramReels || {
                          visualDirection: "Sleek panning shot across active digital dashboard and real-time competitor growth curves.",
                          script: "Are you still posting 3 times a day without looking at your actual bio click-through metrics? Stop wasting effort. Most users bounce within 3 seconds because your headline lacks an action trigger. Let's fix this in 3 clicks with SocialPilot AI!"
                        };
                        copyToClipboard(`${out.visualDirection}\n\nSCRIPT:\n${out.script}`, 'Instagram Reels Script');
                      }}
                      className="text-gray-400 hover:text-white transition p-1"
                      title="Copy Reel Asset"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                  <div className="text-[11px] space-y-2 text-gray-300 font-mono leading-relaxed bg-[#0c0c16]/50 p-3 rounded-xl border border-[#2e2e4f]/40">
                    <p className="text-orange-400 text-[10px] uppercase font-bold">🎬 Camera Hook Angle:</p>
                    <p>{repurposeOutput?.instagramReels?.visualDirection || "Sleek panning shot across active digital dashboard and real-time competitor growth curves."}</p>
                    <p className="text-purple-400 text-[10px] uppercase font-bold pt-1.5">🗣️ Verbal Script (Hinglish / English):</p>
                    <p className="italic bg-[#0c0c16] p-2 rounded border border-gray-800">
                      &quot;{repurposeOutput?.instagramReels?.script || "Are you still posting 3 times a day without looking at your actual bio click-through metrics? Stop wasting effort. Most users bounce within 3 seconds because your headline lacks an action trigger. Let's fix this in 3 clicks with SocialPilot AI!"}&quot;
                    </p>
                  </div>
                </div>

                {/* 2. TikTok Video */}
                <div className="bg-[#141426] border border-[#2e2e4f] p-5.5 rounded-3xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white flex items-center gap-2">
                      <Radio size={14} className="text-cyan-400" />
                      TikTok Video
                    </span>
                    <button
                      onClick={() => {
                        const out = repurposeOutput?.tiktok || {
                          visualHook: "Fast 3-second split zoom screen",
                          audioSFX: "Loud liquid boiling drop beat",
                          script: "Don't ignore the organic high tea! Real raw masala taste, Jaipur local secrets. Tap link in bio now!"
                        };
                        copyToClipboard(`HOOK: ${out.visualHook}\nSFX: ${out.audioSFX}\nSCRIPT: ${out.script}`, 'TikTok Script');
                      }}
                      className="text-gray-400 hover:text-white transition p-1"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                  <div className="text-[11px] space-y-2 text-gray-300 font-mono leading-relaxed bg-[#0c0c16]/50 p-3 rounded-xl border border-[#2e2e4f]/40">
                    <p className="text-cyan-400 text-[10px] uppercase font-bold">📈 TikTok Visual Hook:</p>
                    <p>{repurposeOutput?.tiktok?.visualHook || "Fast 3-second split zoom screen"}</p>
                    <p className="text-amber-400 text-[10px] uppercase font-bold">🎵 Sound SFX Prompt:</p>
                    <p>{repurposeOutput?.tiktok?.audioSFX || "Loud liquid boiling drop beat"}</p>
                    <p className="text-[10px] uppercase text-gray-400">📝 Script:</p>
                    <p className="bg-[#0c0c16] p-2 rounded border border-gray-800 italic">
                      &quot;{repurposeOutput?.tiktok?.script || "Don't ignore the organic high tea! Real raw masala taste, Jaipur local secrets. Tap link in bio now!"}&quot;
                    </p>
                  </div>
                </div>

                {/* 3. LinkedIn thought */}
                <div className="bg-[#141426] border border-[#2e2e4f] p-5.5 rounded-3xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white flex items-center gap-2">
                      <Linkedin size={14} className="text-sky-500" />
                      LinkedIn Thought Leadership
                    </span>
                    <button
                      onClick={() => {
                        const out = repurposeOutput?.linkedin || {
                          headline: "Why packaging doesn't replace authenticity in street retail.",
                          body: "We built a direct street ecosystem where plastic serves 0% purpose. By moving back to regional clay suppliers, we resolved two local pain-points: carbon emission and dry earnings for local potters.",
                          cta: "What is your stance on sustainable materials in local food kiosks?"
                        };
                        copyToClipboard(`${out.headline}\n\n${out.body}\n\n${out.cta}`, 'LinkedIn Leadership Draft');
                      }}
                      className="text-gray-400 hover:text-white transition p-1"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                  <div className="text-[11px] space-y-2 text-gray-300 font-sans leading-relaxed bg-[#0c0c16]/50 p-3.5 rounded-xl border border-[#2e2e4f]/40">
                    <p className="text-sky-400 font-mono text-[10px] uppercase font-bold">📰 Header Title:</p>
                    <p className="font-semibold text-white">{repurposeOutput?.linkedin?.headline || "Why packaging doesn't replace authenticity in street retail."}</p>
                    <p className="text-gray-300 mt-1 leading-relaxed">
                      {repurposeOutput?.linkedin?.body || "We built a direct street ecosystem where plastic serves 0% purpose. By moving back to regional clay suppliers, we resolved two local pain-points: carbon emission and dry earnings for local potters."}
                    </p>
                    <p className="text-[10px] text-gray-400 font-mono mt-1.5 italic bg-[#0c0c16] p-1.5 rounded">{repurposeOutput?.linkedin?.cta || "What is your stance on sustainable materials in local food kiosks?"}</p>
                  </div>
                </div>

                {/* 4. Twitter Thread */}
                <div className="bg-[#141426] border border-[#2e2e4f] p-5.5 rounded-3xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white flex items-center gap-2">
                      <Share2 size={14} className="text-slate-200" />
                      Twitter/X Thread
                    </span>
                    <button
                      onClick={() => {
                        const out = repurposeOutput?.twitterThread || [
                          "The tea market is changing in Tier-2 Indian towns. D2C brands are moving back to earth components. (1/3)",
                          "Why? Because clay-brewing preserves essential oil and temperature levels. Corporate paper cups leak plastic micro-elements. (2/3)",
                          "That is how we hit 12k+ Mumbai followers. Check our story: path.com (3/3)"
                        ];
                        copyToClipboard(out.join('\n\n---\n\n'), 'Twitter Thread');
                      }}
                      className="text-gray-400 hover:text-white transition p-1"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                  <div className="text-[10px] space-y-2 text-gray-400 font-mono leading-relaxed bg-[#0c0c16]/50 p-3 rounded-xl border border-[#2e2e4f]/40">
                    {(repurposeOutput?.twitterThread || [
                      "The tea market is changing in Tier-2 Indian towns. D2C brands are moving back to earth components. (1/3)",
                      "Why? Because clay-brewing preserves essential oil and temperature levels. Corporate paper cups leak plastic micro-elements. (2/3)",
                      "That is how we hit 12k+ Mumbai followers. Check our story: path.com (3/3)"
                    ]).map((tweet: string, k: number) => (
                      <div key={k} className="p-2 border-b border-gray-800 last:border-b-0 text-white rounded bg-black/30">
                        {tweet}
                      </div>
                    ))}
                  </div>
                </div>

                {/* 5. Pinterest */}
                <div className="bg-[#141426] border border-[#2e2e4f] p-5.5 rounded-3xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white flex items-center gap-2">
                      <Target size={14} className="text-red-500" />
                      Pinterest Pin Pinboard
                    </span>
                    <button
                      onClick={() => {
                        const out = repurposeOutput?.pinterest || {
                          vibe: "Dark UI dashboard preview graphic with neon orange analytics glow.",
                          seoKeywords: "#socialmedia #saasmarketing #profileaudit #growthhacking",
                          cta: "Click to audit your social layout conversion score free in 60 seconds!"
                        };
                        copyToClipboard(`VIBE DESIGN: ${out.vibe}\nKEYWORDS: ${out.seoKeywords}\nCTA: ${out.cta}`, 'Pinterest Pin details');
                      }}
                      className="text-gray-400 hover:text-white transition p-1"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                  <div className="text-[11px] space-y-2 text-gray-300 font-mono bg-[#0c0c16]/50 p-3 rounded-xl border border-[#2e2e4f]/40">
                    <p className="text-red-400 text-[10px] uppercase font-bold">🎨 Pin Graphic Vibe:</p>
                    <p>{repurposeOutput?.pinterest?.vibe || "Dark UI dashboard preview graphic with neon orange analytics glow."}</p>
                    <p className="text-gray-300 font-bold">SEO tags:</p>
                    <p className="text-emerald-400">{repurposeOutput?.pinterest?.seoKeywords || "#socialmedia #saasmarketing #profileaudit #growthhacking"}</p>
                    <p className="text-[9px] text-gray-400 italic mt-1">{repurposeOutput?.pinterest?.cta || "Click to audit your social layout conversion score free in 60 seconds!"}</p>
                  </div>
                </div>

                {/* 6. YouTube Description */}
                <div className="bg-[#141426] border border-[#2e2e4f] p-5.5 rounded-3xl space-y-3 relative">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-white flex items-center gap-2">
                      <PlayCircle size={14} className="text-red-500" />
                      YouTube Video Meta
                    </span>
                    <button
                      onClick={() => {
                        const out = repurposeOutput?.youtube || {
                          description: "Step-by-step masterclass demonstrating how to use public API scrapers to audit biography descriptions and scale follower retention rates.",
                          chapters: "0:00 - Why your bio bounce rate is high\n1:45 - Scraping structural layout parameters\n4:10 - Hook strategies & Hinglish call-to-actions",
                          tags: "#socialmediamarketing #growthhacking #marketingtips #socialpilot"
                        };
                        copyToClipboard(`DESCRIPTION:\n${out.description}\n\nCHAPTERS:\n${out.chapters}\n\nTAGS:\n${out.tags}`, 'YouTube Video details');
                      }}
                      className="text-gray-400 hover:text-white transition p-1"
                    >
                      <Copy size={12} />
                    </button>
                  </div>
                  <div className="text-[11px] space-y-2 text-gray-300 font-mono bg-[#0c0c16]/50 p-3 rounded-xl border border-[#2e2e4f]/40">
                    <p className="text-rose-400 text-[10px] uppercase font-bold">🎬 Video Description:</p>
                    <p>{repurposeOutput?.youtube?.description || "Step-by-step masterclass demonstrating how to use public API scrapers to audit biography descriptions and scale follower retention rates."}</p>
                    <p className="text-[9px] uppercase text-gray-500 font-bold">📍 YouTube Chapters:</p>
                    <p className="whitespace-pre-line text-slate-300 text-[10px]">{repurposeOutput?.youtube?.chapters || "0:00 - Why your bio bounce rate is high\n1:45 - Scraping structural layout parameters\n4:10 - Hook strategies & Hinglish call-to-actions"}</p>
                    <p className="text-cyan-400 text-[9px]">{repurposeOutput?.youtube?.tags || "#socialmediamarketing #growthhacking #marketingtips #socialpilot"}</p>
                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB: BRAND IDENTITY CREATOR */}
          {activeTab === 'brand-creator' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-r from-[#17203b] to-[#14142c] p-6.5 rounded-3xl border border-[#202d55] space-y-1.5">
                <span className="text-[10px] bg-sky-500/10 text-sky-300 border border-sky-500/35 px-2.5 py-0.5 rounded-full uppercase font-mono tracking-widest font-bold">Brand Building Module</span>
                <h3 className="text-2xl font-bold font-display text-white">AI Brand Identity & Pillars generator</h3>
                <p className="text-xs text-gray-300 max-w-2xl leading-relaxed">
                  Generate content pillars, brand colors, target audience personas, and competitor strategic analysis to construct a coherent marketing footprint.
                </p>
              </div>

              {brandError && (
                <div className="bg-amber-500/10 border border-amber-500/20 text-amber-300 p-4.5 rounded-2xl text-xs flex items-center gap-2">
                  <AlertCircle size={14} />
                  <span>{brandError}. Initializing backup local builder console...</span>
                </div>
              )}

              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono block mb-1">Brand Name / Project Handle</label>
                    <input
                      type="text"
                      value={brandName}
                      onChange={(e) => setBrandName(e.target.value)}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono block mb-1">Brand Target Voice Style</label>
                    <select
                      value={brandVoice}
                      onChange={(e) => setBrandVoice(e.target.value)}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-[#FF6B00]"
                    >
                      <option value="Warm, rustic, inviting and deeply nostalgic (Hinglish-friendly)">Cozy & Traditional (Masala Core)</option>
                      <option value="Sassy, witty, witty design memes with heavy viral hook tags">Playful & Modern (Gen-Z Hook)</option>
                      <option value="Elite, professional, high-value statistics and metrics coaching">Authoritative & Insightful (Coach/FAANG)</option>
                      <option value="Aesthetic, quiet, travel visual logs and calm soundtrack cues">Dreamy & Visual (Pinterest Aesthetic)</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono block mb-1">Primary Network Focus</label>
                    <select
                      value={brandPlatform}
                      onChange={(e) => setBrandPlatform(e.target.value)}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white"
                    >
                      <option value="instagram">Instagram Account</option>
                      <option value="linkedin">LinkedIn Profile</option>
                      <option value="youtube">YouTube channel</option>
                      <option value="twitter_x">Twitter/X Page</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono block mb-1">Content Pillars (Comma separated)</label>
                    <input
                      type="text"
                      value={brandPillars}
                      onChange={(e) => setBrandPillars(e.target.value)}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white"
                    />
                  </div>
                </div>

                <div className="flex justify-end pt-2">
                  <button
                    onClick={runBrandGeneration}
                    disabled={isGeneratingBrand}
                    className="bg-[#FF6B00] hover:bg-orange-600 text-white font-medium text-xs px-5 py-2.5 rounded-xl shadow-md transition flex items-center gap-2"
                  >
                    {isGeneratingBrand ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        Generating Brand Identity...
                      </>
                    ) : (
                      <>
                        <Sparkles size={14} />
                        Formulate Strategic Identity Book
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Brand Generation Outputs */}
              <div className="space-y-6">
                
                {/* 1. Elevator Statement & Tone */}
                <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4">
                  <h4 className="text-sm font-semibold text-white flex items-center gap-2">
                    <Target size={15} className="text-[#FF6B00]" />
                    Brand Identity Statement & Tone Guidelines
                  </h4>
                  <div className="space-y-3">
                    <div className="bg-[#141426] p-4.5 rounded-2xl border border-[#2e2e4f] text-xs leading-relaxed text-gray-200">
                      <p className="text-[9px] uppercase text-[#FF6B00] font-mono font-bold mb-1 block">Dynamic Elevator statement:</p>
                      <p className="font-display font-medium text-white italic">
                        &quot;{brandOutput?.brandIdentityStatement || `Authentic, clay-based refreshments simplifying local culinary heritage for fast-paced urban neighborhoods, making traditional street rituals clean, reliable, and accessible daily.`}&quot;
                      </p>
                    </div>

                    <div className="text-xs text-gray-300">
                      <p className="text-[9px] uppercase text-sky-400 font-mono block mb-1">Voice & Tone Instructions:</p>
                      <p className="leading-relaxed bg-[#141426] p-3 rounded-xl border border-gray-800">
                        {brandOutput?.voiceDescription || `Utilize warm colloquial greetings (like 'Aayiye', 'Dosto') alongside metric numbers. Frame sustainable clay elements as traditional wisdom. Keep the syntax conversational and friendly but strictly premium.`}
                      </p>
                    </div>
                  </div>
                </div>

                {/* 2. Brand Colors Palette */}
                <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-3">
                  <h4 className="text-sm font-semibold text-white">Suggested Strategic Brand Colors</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {(brandOutput?.colors || [
                      { hex: "#FF6B00", name: "Spicy Saffron / Cozy Orange", description: "Symbolizes warmth, energetic milk boiling boiling motion, and local clay mugs." },
                      { hex: "#1A1A2E", name: "Midnight Navy Blue", description: "Anchors the brand text with luxury, security, and corporate trust." },
                      { hex: "#00C853", name: "Mint Herbaceous Green", description: "Represent fresh organic leaves, natural cardamom extract, and health indicators." }
                    ]).map((color: any, idx: number) => (
                      <div key={idx} className="bg-[#141426] p-3.5 rounded-2xl border border-[#2e2e4f] flex flex-col items-center text-center space-y-2">
                        <div className="w-10 h-10 rounded-xl shadow-inner border border-white/10" style={{ backgroundColor: color.hex }} />
                        <div className="leading-tight">
                          <p className="text-xs font-semibold text-white">{color.name}</p>
                          <p className="text-[10px] font-mono text-gray-400 mt-1 uppercase bg-[#0c0c16] px-1.5 py-0.5 rounded inline-block">{color.hex}</p>
                          <p className="text-[10px] text-gray-400 mt-2 leading-relaxed">{color.description}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* 3. Audience Persona cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {(brandOutput?.personas || [
                    {
                      name: "Sneha, The WFH Graphic Designer",
                      demographics: "26, Female, lives in South Delhi, monthly spending 45k+",
                      painPoints: "Experiences afternoon fatigue, feels isolated during work-from-home intervals, relies on luxury delivery apps but craves authentic taste.",
                      contentAngle: "Repurpose reels highlighting sustainable high-tea rituals as a mini healthy break to trigger screen restarts."
                    },
                    {
                      name: "Aman, The Tech Lead",
                      demographics: "31, Male, Gurgaon. Hardcore gym lifting hobbies, spends on wellness.",
                      painPoints: "Avoids high-sugar franchise drinks. Worried about paper-cup micro-materials. Needs authentic pure cardamom recipes.",
                      contentAngle: "Behind the scene reels proving our spice blends are 100% processed without sugar added."
                    }
                  ]).map((prs: any, idx: number) => (
                    <div key={idx} className="bg-[#0c0c16] border border-[#1e1e38] p-5.5 rounded-3xl space-y-3">
                      <div className="flex items-center gap-2">
                        <div className="bg-[#FF6B00]/10 text-[#FF6B00] font-mono text-xs font-bold w-6 h-6 rounded-lg flex items-center justify-center">
                          {idx + 1}
                        </div>
                        <h4 className="text-sm font-semibold text-white">{prs.name}</h4>
                      </div>
                      <div className="space-y-2 text-xs leading-relaxed text-gray-300">
                        <p><strong className="text-gray-400 font-mono text-[10px] uppercase">Demographics:</strong> {prs.demographics}</p>
                        <p><strong className="text-gray-400 font-mono text-[10px] uppercase">Pain Points:</strong> {prs.painPoints}</p>
                        <p className="bg-[#141426] p-2.5 rounded-xl border border-gray-800"><strong className="text-[#FF6B00] font-mono text-[10px] uppercase block mb-1">Target Content Angle Suggestion:</strong> {prs.contentAngle}</p>
                      </div>
                    </div>
                  ))}
                </div>

              </div>

            </div>
          )}

          {/* TAB: FOLLOWER GROWTH CURVES & COMPARATOR */}
          {activeTab === 'growth-benchmarking' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h3 className="text-lg font-bold font-display text-white">Competitive Growth Benchmarking</h3>
                  <p className="text-xs text-gray-400 mt-1">
                    Visualize follower growth projections and metric indicators compared directly against key competitors in the Indian market.
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      const csvContent = "data:text/csv;charset=utf-8,Platform,Name,Followers,Engagement Rate,Post consistency\n" +
                        "Current,User Account," + (auditResult?.profile_details?.followers || 12400) + ",2.1%,3 posts/wk\n" +
                        "Competitor 1,Sabyasachi,420000,1.8%,6 posts/wk\n" +
                        "Competitor 2,FabIndia,124000,0.9%,4 posts/wk";
                      const encodedUri = encodeURI(csvContent);
                      const link = document.createElement("a");
                      link.setAttribute("href", encodedUri);
                      link.setAttribute("download", `${auditResult?.profile_details?.name || "brand"}_competitors_growth_summary.csv`);
                      document.body.appendChild(link);
                      link.click();
                      document.body.removeChild(link);
                    }}
                    className="bg-[#141426] hover:bg-[#FF6B00] hover:text-white border border-[#2e2e4f] text-gray-200 text-xs font-mono font-medium px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5"
                  >
                    <Download size={13} />
                    Export CSV Report
                  </button>
                </div>
              </div>

              {/* Recharts Graphical View */}
              <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                
                {/* Projections Line Graph */}
                <div className="md:col-span-3 bg-[#0c0c16] border border-[#1e1e38] p-5 rounded-3xl space-y-3.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs uppercase font-mono font-bold text-gray-400 tracking-wider">Follower Trend Projections (6-Month Timescale)</h4>
                    <span className="text-[10px] bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 px-1.5 rounded font-mono">Organic</span>
                  </div>
                  
                  <div className="w-full h-64 bg-[#0a0a14]/65 p-1 rounded-2xl">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={[
                          { month: 'Jan', User: (auditResult?.profile_details?.followers || 12400) * 0.8, Competitor_A: 15000, Competitor_B: 4000 },
                          { month: 'Feb', User: (auditResult?.profile_details?.followers || 12400) * 0.9, Competitor_A: 15500, Competitor_B: 4200 },
                          { month: 'Mar', User: (auditResult?.profile_details?.followers || 12400) * 1.0, Competitor_A: 16100, Competitor_B: 4500 },
                          { month: 'Apr', User: (auditResult?.profile_details?.followers || 12400) * 1.15, Competitor_A: 16500, Competitor_B: 4900 },
                          { month: 'May', User: (auditResult?.profile_details?.followers || 12400) * 1.25, Competitor_A: 17200, Competitor_B: 5300 },
                          { month: 'Jun', User: (auditResult?.profile_details?.followers || 12400) * 1.45, Competitor_A: 18000, Competitor_B: 5800 }
                        ]}
                        margin={{ top: 15, right: 15, left: 0, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#2e2e4f" opacity={0.3} />
                        <XAxis dataKey="month" stroke="#718096" fontSize={10} tickLine={false} />
                        <YAxis stroke="#718096" fontSize={10} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#141426', borderColor: '#2e2e4f', borderRadius: 12, fontSize: 11 }} />
                        <Legend wrapperStyle={{ fontSize: 10 }} />
                        <Line type="monotone" dataKey="User" stroke="#FF6B00" strokeWidth={3} dot={{ r: 4 }} activeDot={{ r: 6 }} name="My Brand" />
                        <Line type="monotone" dataKey="Competitor_A" stroke="#6C3483" strokeWidth={1} strokeDasharray="4 4" name="Chaayos Model" />
                        <Line type="monotone" dataKey="Competitor_B" stroke="#00C853" strokeWidth={1} strokeDasharray="4 4" name="Local Shop" />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                {/* Engagement Bar Chart */}
                <div className="md:col-span-2 bg-[#0c0c16] border border-[#1e1e38] p-5 rounded-3xl space-y-3.5">
                  <h4 className="text-xs uppercase font-mono font-bold text-gray-400 tracking-wider">Average Engagement % Ratio</h4>
                  
                  <div className="w-full h-64 bg-[#0a0a14]/65 p-1 rounded-2xl">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={[
                          { name: 'My Brand', ER: 3.2 },
                          { name: 'Chaayos', ER: 1.8 },
                          { name: 'CultFit', ER: 1.1 }
                        ]}
                        margin={{ top: 15, right: 5, left: -20, bottom: 5 }}
                      >
                        <CartesianGrid strokeDasharray="3 3" stroke="#2e2e4f" opacity={0.1} />
                        <XAxis dataKey="name" stroke="#718096" fontSize={9} tickLine={false} />
                        <YAxis stroke="#718096" fontSize={9} tickLine={false} />
                        <Tooltip contentStyle={{ backgroundColor: '#141426', borderColor: '#2e2e4f', borderRadius: 12 }} />
                        <Bar dataKey="ER" fill="#FF6B00" radius={[10, 10, 0, 0]} barSize={25} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>

              </div>

              {/* Strategic Gap analysis tables */}
              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4">
                <h4 className="text-sm font-semibold text-white">Competitor Strategic Gap Assessment</h4>
                
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs text-gray-300">
                    <thead>
                      <tr className="border-b border-[#1e1e38] text-[10px] uppercase font-mono text-gray-500">
                        <th className="py-2 pb-3">Competitor Channel Name</th>
                        <th className="py-2 pb-3 text-right">Followers Count</th>
                        <th className="py-2 pb-3">SaaS Strategy Outline</th>
                        <th className="py-2 pb-3 text-right text-[#FF6B00]">Identified Gap Strategy Opportunity</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#1e1e38]/50">
                      <tr>
                        <td className="py-3 font-semibold text-white">Chaayos Coffee & Tea Franchise</td>
                        <td className="py-3 text-right font-mono">185k</td>
                        <td className="py-3">Harnesses high corporate aesthetics, static cups in corporate tables with white-washed rooms.</td>
                        <td className="py-4 text-right text-amber-300 font-medium">Lacks local mitti-ki-khushboo raw visual reels. Moving onto raw brewing content creates an instant competitive edge.</td>
                      </tr>
                      <tr>
                        <td className="py-3 font-semibold text-white">Nisha Jaipur local competitor</td>
                        <td className="py-3 text-right font-mono">22k</td>
                        <td className="py-3">Relies heavily on dry discount graphics and flat lays on beds.</td>
                        <td className="py-4 text-right text-amber-300 font-medium">Fails to post artisan weaving and fabric durability videos. You should show &apos;How it is made&apos; behind-the-scenes block stamps!</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

            </div>
          )}

          {/* TAB: HASHTAG DISCOVERY & SCORING */}
          {activeTab === 'hashtag-engine' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#1e1e38] pb-4">
                  <div>
                    <h3 className="text-lg font-bold font-display text-white">Trending Hashtag Discovery & Difficulty scorecard</h3>
                    <p className="text-xs text-gray-400">Search keywords to discover trending tags optimized with keyword reach and virality multipliers.</p>
                  </div>
                  
                  <button
                    onClick={() => copyToClipboard(`#${hashtagSearch} #cozyvibe #${hashtagSearch}food #localindiacraft #streetstyle`, 'Selected Hashtag set')}
                    className="bg-[#141426] hover:bg-[#FF6B00] border border-[#2e2e4f] text-gray-200 hover:text-white transition px-3.5 py-1.5 rounded-xl text-xs font-mono flex items-center gap-1.5 self-start"
                  >
                    <Copy size={12} />
                    Copy All Tags Selections
                  </button>
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={hashtagSearch}
                    onChange={(e) => setHashtagSearch(e.target.value)}
                    placeholder="E.g., mumbaifood, jaipurclothing, techcareer"
                    className="flex-1 bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white uppercase font-mono focus:outline-none focus:border-[#FF6B00]"
                  />
                  <button className="bg-[#FF6B00] hover:bg-orange-600 text-white text-xs font-semibold px-4 rounded-xl transition flex items-center gap-1.5">
                    <Search size={14} />
                    Analyze
                  </button>
                </div>
              </div>

              {/* Discovery Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {[
                  { tag: `#${hashtagSearch || 'brand'}`, reach: '1.2M', difficulty: 'Easy', diffColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/10', virality: 92 },
                  { tag: `#${hashtagSearch || 'brand'}lovers`, reach: '480k', difficulty: 'Easy', diffColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/10', virality: 85 },
                  { tag: `#honest${hashtagSearch || 'brand'}`, reach: '24M', difficulty: 'Hard', diffColor: 'text-red-400 bg-red-400/10 border-red-400/10', virality: 98 },
                  { tag: `#cozy${hashtagSearch || 'brand'}vibe`, reach: '18M', difficulty: 'Medium', diffColor: 'text-amber-300 bg-amber-500/10 border-amber-500/10', virality: 74 },
                  { tag: `#local${hashtagSearch || 'brand'}story`, reach: '95k', difficulty: 'Easy', diffColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/10', virality: 89 },
                  { tag: `#best${hashtagSearch || 'brand'}jaipur`, reach: '210k', difficulty: 'Easy', diffColor: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/10', virality: 81 }
                ].map((item, idx) => (
                  <div key={idx} className="bg-[#141426] border border-[#2e2e4f] p-4.5 rounded-2xl space-y-3 relative overflow-hidden">
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-mono font-bold text-white">{item.tag}</p>
                      <button
                        onClick={() => copyToClipboard(item.tag, item.tag)}
                        className="text-gray-500 hover:text-white transition p-0.5"
                      >
                        <Copy size={11} />
                      </button>
                    </div>

                    <div className="space-y-2 pt-1">
                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-gray-400">Total Reach Volume</span>
                        <strong className="text-white font-mono">{item.reach} Posts</strong>
                      </div>

                      <div className="flex justify-between items-center text-[10px]">
                        <span className="text-gray-400">Keyword Difficulty</span>
                        <span className={`px-2 py-0.5 rounded-full border text-[9px] uppercase font-mono font-bold ${item.diffColor}`}>
                          {item.difficulty}
                        </span>
                      </div>

                      <div className="space-y-1 pt-1">
                        <div className="flex justify-between text-[9px] font-mono font-semibold">
                          <span className="text-gray-400">Virality Multiplier Coefficient</span>
                          <span className="text-[#FF6B00]">{item.virality}%</span>
                        </div>
                        <div className="w-full bg-[#0c0c16] h-1.5 rounded-full overflow-hidden">
                          <div className="bg-gradient-to-r from-[#FF6B00] to-[#6C3483] h-full" style={{ width: `${item.virality}%` }} />
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

            </div>
          )}

          {/* TAB: SYSTEM SCHEMA & ER DIAGRAM BLUCPRINT */}
          {activeTab === 'system-architecture' && (
            <div className="max-w-5xl mx-auto space-y-6">
              
              <div className="bg-gradient-to-r from-[#0d0d16] to-[#121226] p-6.5 rounded-3xl border border-[#23233c] space-y-2">
                <span className="text-[10px] bg-emerald-500/10 text-emerald-300 border border-emerald-500/35 px-2.5 py-0.5 rounded-full uppercase font-mono tracking-widest font-bold">Relational Infrastructure Spec</span>
                <h3 className="text-2xl font-bold font-display text-white">13-Table Database Schema ER-Diagram Blueprint</h3>
                <p className="text-xs text-gray-300 max-w-3xl leading-relaxed">
                  A high-fidelity layout representing the complete system schema (PostgreSQL) configured with JWT authentication validation, Redis caching policies, and granular API rate limiting configurations.
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
                
                {/* Tables Schema Listing Column */}
                <div className="lg:col-span-2 bg-[#0c0c16] border border-[#1e1e38] p-5 rounded-3xl space-y-4">
                  <div className="border-b border-[#1e1e38] pb-2">
                    <h4 className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">SaaS Schema Table Node Index</h4>
                    <p className="text-[10px] text-gray-500 mt-0.5">Click table block to view internal structures</p>
                  </div>

                  <div className="space-y-2 overflow-y-auto max-h-120 scrollbar-thin">
                    {[
                      { name: '1. users', desc: 'SaaS user credentials, hashed passwords, auth status, Stripe tier metadata.', fields: 'id (PK), email (UQ), hashed_password, created_at, stripe_tier_id' },
                      { name: '2. social_accounts', desc: 'Authorized channels, API secret tokens, social username mapping.', fields: 'id (PK), user_id (FK), platform_name, access_token, profile_picture' },
                      { name: '3. posts', desc: 'Publishing draft logs, cross-platform formatted texts, and links.', fields: 'id (PK), social_account_id (FK), caption_text, status, scheduled_at_utc' },
                      { name: '4. comments', desc: 'Incoming customer reactions and replies extracted via Apify worker nodes.', fields: 'id (PK), post_id (FK), comment_text, author_handle, sentiment' },
                      { name: '5. followers', desc: 'Followers tracking, demographics variables (age, region metrics).', fields: 'id (PK), social_account_id (FK), followers_count, captured_date' },
                      { name: '6. engagement_metrics', desc: 'Post engagement ratios (likes, shares, clicks factors).', fields: 'id (PK), post_id (FK), likes_count, comments_count, shares_count' },
                      { name: '7. hashtags', desc: 'Hashtag collections tracking difficulty scores and posting reach.', fields: 'id (PK), tag_text, reach_volume, difficulty_score' },
                      { name: '8. competitors', desc: 'Competitor social handles benchmarks and detected text strategy.', fields: 'id (PK), user_id (FK), handle, followers_count, strategy_gap_text' },
                      { name: '9. scheduled_posts', desc: 'Active calendar automation queue handled via Cron triggers.', fields: 'id (PK), post_id (FK), execution_target_time, attempts, log_result' },
                      { name: '10. audit_reports', desc: 'Historical scraping summaries, scores and generated plans.', fields: 'id (PK), social_account_id (FK), overall_score, category_scores_json, growth_plan' },
                      { name: '11. content_calendar', desc: 'Interactive grid assignments categorized via brand content pillars.', fields: 'id (PK), user_id (FK), day_number, pillar_theme, post_caption' },
                      { name: '12. automation_logs', desc: 'Apify task workers dispatch and completion logs.', fields: 'id (PK), user_id (FK), worker_id, status_code, timestamp_utc' },
                      { name: '13. api_usage', desc: 'Rate limits, API quotas usage logs, and secure access audits.', fields: 'id (PK), user_id (FK), route_called, tokens_consumed, timestamp' }
                    ].map((table, i) => (
                      <div key={i} className="bg-[#141426] hover:bg-[#1a1a32] p-3 rounded-xl border border-[#2e2e4f]/70 cursor-pointer transition">
                        <div className="flex items-center gap-2">
                          <Code size={12} className="text-[#FF6B00]" />
                          <h5 className="text-[11px] font-bold font-mono text-white">{table.name}</h5>
                        </div>
                        <p className="text-[10px] text-gray-400 mt-1 leading-relaxed">{table.desc}</p>
                        <div className="bg-[#0c0c16] text-[9px] font-mono text-gray-400 p-1.5 px-2.5 rounded mt-2 border border-gray-800">
                          <strong className="text-[#FF6B00]/90">Fields:</strong> {table.fields}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* SVG Visual Relationship ER Diagram Column */}
                <div className="lg:col-span-3 bg-[#0c0c16] border border-[#1e1e38] p-5 rounded-3xl space-y-4">
                  <div className="flex justify-between items-center border-b border-[#1e1e38] pb-3">
                    <div>
                      <h4 className="text-xs font-bold font-mono text-gray-400 uppercase tracking-widest">Active ER Entity Model Map</h4>
                      <p className="text-[10px] text-gray-500 mt-0.5">Visualization of PostgreSQL foreign key relations</p>
                    </div>
                    <span className="text-[9px] bg-red-500/10 text-red-400 border border-red-500/20 px-2 py-0.5 rounded font-mono font-bold uppercase tracking-wider">PostgreSQL + Redis Cache</span>
                  </div>

                  <div className="bg-[#08080f] rounded-3xl border border-[#1e1e38] p-4 flex flex-col justify-between h-105 overflow-hidden relative">
                    
                    {/* Schema Boxes Visual Map representation */}
                    <div className="space-y-4 pt-2">
                      
                      {/* Security layer */}
                      <div className="flex justify-center">
                        <div className="bg-gradient-to-r from-red-600/25 to-orange-600/25 border border-[#FF6B00]/40 p-2.5 rounded-xl text-center leading-tight max-w-sm w-full shadow-lg">
                          <p className="text-[10px] font-bold text-white uppercase font-mono tracking-wider">🔒 HTTP Request JWT Security Middleware Node</p>
                          <p className="text-[9px] text-gray-400 mt-0.5">Parses auth cookies, validates bearer tokens, enforces rate limit filters.</p>
                        </div>
                      </div>

                      {/* Direction relations */}
                      <div className="flex justify-around items-center pt-2">
                        
                        {/* Users Node */}
                        <div className="bg-[#141426] border border-[#FF6B00]/40 p-3 rounded-2xl w-36 text-center leading-tight shadow-md">
                          <span className="text-[8px] bg-[#FF6B00]/10 text-[#FF6B00] px-1 rounded font-mono">TABLE</span>
                          <h6 className="text-[10px] font-bold font-mono text-white mt-1">users</h6>
                          <div className="border-t border-gray-800 my-1 pt-1 text-[8px] text-left text-gray-400 font-mono">
                            <p>🔑 id (UUID)</p>
                            <p>👤 email (VARCHAR)</p>
                            <p>💳 plan_tier (INT)</p>
                          </div>
                        </div>

                        {/* Interactive SVG Connector Line */}
                        <div className="w-10 flex justify-center text-[#FF6B00] animate-pulse">
                          <span>──▶</span>
                        </div>

                        {/* Social accounts Node */}
                        <div className="bg-[#141426] border border-[#6C3483]/40 p-3 rounded-2xl w-36 text-center leading-tight shadow-md">
                          <span className="text-[8px] bg-violet-500/10 text-violet-300 px-1 rounded font-mono">TABLE</span>
                          <h6 className="text-[10px] font-bold font-mono text-white mt-1">social_accounts</h6>
                          <div className="border-t border-gray-800 my-1 pt-1 text-[8px] text-left text-gray-400 font-mono">
                            <p>🔑 id (INT)</p>
                            <p>👤 user_id (FK_UUID)</p>
                            <p>🌐 platform (VARCHAR)</p>
                          </div>
                        </div>

                      </div>

                      {/* Line to lower tables */}
                      <div className="flex justify-center text-gray-700 font-mono text-xs leading-none">
                        <span>▼</span>
                      </div>

                      {/* Analytics Logs & Queue mapping */}
                      <div className="flex justify-around items-center">
                        
                        {/* Posts Node */}
                        <div className="bg-[#141426] border border-gray-800 p-2.5 rounded-xl w-32 text-center leading-tight">
                          <h6 className="text-[10px] font-bold font-mono text-white">posts</h6>
                          <p className="text-[8px] text-gray-400 mt-1">social_account_id (FK)</p>
                          <p className="text-[8px] text-gray-500 font-mono">caption_text, status</p>
                        </div>

                        {/* Audit Reports Node */}
                        <div className="bg-[#111c15] border border-emerald-500/20 p-2.5 rounded-xl w-32 text-center leading-tight">
                          <h6 className="text-[10px] font-bold font-mono text-emerald-400">audit_reports</h6>
                          <p className="text-[8px] text-gray-400 mt-1">social_account_id (FK)</p>
                          <p className="text-[8px] text-emerald-600 font-mono">overall_score, metrics_json</p>
                        </div>

                        {/* Automation Logs */}
                        <div className="bg-[#1a0f12] border border-red-500/20 p-2.5 rounded-xl w-32 text-center leading-tight font-mono">
                          <h6 className="text-[10px] font-bold text-red-400">automation_logs</h6>
                          <p className="text-[8px] text-gray-400 mt-1">user_id (FK)</p>
                          <p className="text-[8px] text-red-600">worker_id, status_code</p>
                        </div>

                      </div>

                    </div>

                    {/* Developer telemetry logs footer */}
                    <div className="bg-black/40 p-2 rounded-2xl border border-gray-800/50 flex items-center justify-between font-mono text-[9px] text-gray-400">
                      <span className="text-[#00C853] flex items-center gap-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00C853] animate-ping" /> Connection state: Active
                      </span>
                      <span>Redis cache layer: <strong className="text-[#FF6B00]">ENABLED</strong></span>
                    </div>

                  </div>
                </div>

              </div>

            </div>
          )}

          {/* TAB: PRICING PLANS */}
          {activeTab === 'pricing' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="text-center space-y-2.5 max-w-2xl mx-auto py-2">
                <span className="text-[10px] bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25 px-2.5 py-0.5 rounded-full uppercase font-mono tracking-widest font-bold">Pricing tiers</span>
                <h3 className="text-3xl font-bold font-display text-white">Choose Your Growth Accelerator Plan</h3>
                <p className="text-xs text-gray-300">
                  Select a subscription plan customized for personal accounts, growing local businesses, or scaling digital marketing agencies. Turn off branding watermarks instantly.
                </p>

                {/* Switchers */}
                <div className="pt-4 flex flex-col sm:flex-row items-center justify-center gap-4">
                  
                  {/* Currency selector toggle */}
                  <div className="inline-flex bg-[#141426] border border-[#2e2e4f] p-1 rounded-xl">
                    <button
                      onClick={() => setPricingCurrency('INR')}
                      className={`px-3 py-1 text-[11px] rounded-lg transition font-mono ${
                        pricingCurrency === 'INR' 
                          ? 'bg-[#FF6B00] text-white font-bold' 
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      INR (₹)
                    </button>
                    <button
                      onClick={() => setPricingCurrency('USD')}
                      className={`px-3 py-1 text-[11px] rounded-lg transition font-mono ${
                        pricingCurrency === 'USD' 
                          ? 'bg-[#FF6B00] text-white font-bold' 
                          : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      USD ($)
                    </button>
                  </div>

                  {/* Annual billing selector with 20% discount badge */}
                  <div className="flex items-center gap-2 text-xs">
                    <span className={!isAnnualBilling ? 'text-white font-semibold' : 'text-gray-400'}>Monthly billing</span>
                    <button
                      onClick={() => setIsAnnualBilling(!isAnnualBilling)}
                      className="w-10 h-6 bg-[#141426] border border-[#2e2e4f] rounded-full p-0.5 flex items-center cursor-pointer transition"
                    >
                      <div className={`w-4.5 h-4.5 bg-[#FF6B00] rounded-full transition-transform duration-200 transform ${isAnnualBilling ? 'translate-x-4' : 'translate-x-0'}`} />
                    </button>
                    <span className={isAnnualBilling ? 'text-[#00C853] font-semibold flex items-center gap-1' : 'text-gray-400'}>
                      Annual billing
                      <span className="text-[9px] bg-[#00C853]/15 text-[#00C853] px-1.5 py-0.5 rounded font-bold font-mono">SAVE 20%</span>
                    </span>
                  </div>

                </div>
              </div>

              {/* Tiers Grid */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
                
                {/* Tier 1: Starter */}
                <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl flex flex-col justify-between space-y-6 relative overflow-hidden">
                  <div className="space-y-4">
                    <span className="text-[10px] bg-gray-500/10 text-gray-300 border border-gray-700/30 px-2.5 py-0.5 rounded-full uppercase font-mono font-bold">Starter Package</span>
                    <div className="leading-none pt-2">
                      <p className="text-3xl font-bold text-white">
                        {pricingCurrency === 'INR' ? '₹' : '$'}
                        {isAnnualBilling 
                          ? (pricingCurrency === 'INR' ? '1,900' : '23')
                          : (pricingCurrency === 'INR' ? '2,400' : '29')
                        }
                      </p>
                      <p className="text-[10px] text-gray-500 font-mono mt-1">per user billing month</p>
                    </div>
                    <p className="text-xs text-gray-400">Perfect for individual store owners, local kiosks, and freelancers building their audience.</p>
                    
                    <ul className="space-y-2 pt-2 text-xs text-gray-300">
                      <li className="flex items-center gap-2">✔ Scrape up to 8 profiles/mo</li>
                      <li className="flex items-center gap-2">✔ AI Brand Voice Book formulation</li>
                      <li className="flex items-center gap-2">✔ Cross-Platform Generator</li>
                      <li className="flex items-center gap-2 text-gray-500">❌ Export printed PDF audits</li>
                      <li className="flex items-center gap-2 text-gray-500">❌ White label corporating custom header</li>
                    </ul>
                  </div>
                  <button className="w-full bg-[#141426] hover:bg-[#1a1a32] border border-[#2e2e4f] text-white py-2 px-3 text-xs font-semibold rounded-xl transition">
                    Subscribe Starter
                  </button>
                </div>

                {/* Tier 2: Professional (Most popular) */}
                <div className="bg-[#0d0a1b] border-2 border-[#FF6B00] p-6 rounded-3xl flex flex-col justify-between space-y-6 relative">
                  
                  <div className="absolute top-3 right-3 bg-[#FF6B00] text-[#0c0c16] font-bold font-mono text-[9px] uppercase px-2 py-0.5 rounded-md">
                    MOST POPULAR
                  </div>

                  <div className="space-y-4">
                    <span className="text-[10px] bg-[#FF6B00]/10 text-[#FF6B00] border border-[#FF6B00]/25 px-2.5 py-0.5 rounded-full uppercase font-mono font-bold">Professional Growth</span>
                    <div className="leading-none pt-2">
                      <p className="text-4xl font-extrabold text-white">
                        {pricingCurrency === 'INR' ? '₹' : '$'}
                        {isAnnualBilling 
                          ? (pricingCurrency === 'INR' ? '6,500' : '79')
                          : (pricingCurrency === 'INR' ? '8,100' : '99')
                        }
                      </p>
                      <p className="text-[10px] text-gray-500 font-mono mt-1">per user billing month</p>
                    </div>
                    <p className="text-xs text-gray-300">Best for small digital boutique agencies, chain cafes, and local brands scaling organic channels.</p>
                    
                    <ul className="space-y-2 pt-2 text-xs text-gray-200">
                      <li className="flex items-center gap-2">✔ Scrape <strong>UNLIMITED</strong> accounts</li>
                      <li className="flex items-center gap-2">✔ Cross-Platform AI Generator</li>
                      <li className="flex items-center gap-2">✔ 30-Day Content calendars plans</li>
                      <li className="flex items-center gap-2">✔ White Label Custom corporate PDF Export</li>
                      <li className="flex items-center gap-2">✔ Competitive benchmarking analytics</li>
                    </ul>
                  </div>
                  <button className="w-full bg-[#FF6B00] hover:bg-orange-600 text-white py-2 px-3 text-xs font-bold rounded-xl transition shadow-md shadow-[#FF6B00]/10">
                    Subscribe Pro Growth
                  </button>
                </div>

                {/* Tier 3: Agency */}
                <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl flex flex-col justify-between space-y-6 relative overflow-hidden">
                  <div className="space-y-4">
                    <span className="text-[10px] bg-purple-500/10 text-purple-300 border border-purple-500/30 px-2.5 py-0.5 rounded-full uppercase font-mono font-bold">Agency Bundle</span>
                    <div className="leading-none pt-2">
                      <p className="text-3xl font-bold text-white">
                        {pricingCurrency === 'INR' ? '₹' : '$'}
                        {isAnnualBilling 
                          ? (pricingCurrency === 'INR' ? '19,500' : '239')
                          : (pricingCurrency === 'INR' ? '24,500' : '299')
                        }
                      </p>
                      <p className="text-[10px] text-gray-500 font-mono mt-1">per user billing month</p>
                    </div>
                    <p className="text-xs text-gray-400">Calculated for full scale marketing agencies representing multi-user collaboration teams.</p>
                    
                    <ul className="space-y-2 pt-2 text-xs text-gray-300">
                      <li className="flex items-center gap-2">✔ Scrape <strong>UNLIMITED</strong> team accounts</li>
                      <li className="flex items-center gap-2">✔ Multi-user workspace setup</li>
                      <li className="flex items-center gap-2">✔ Full developer API access routes</li>
                      <li className="flex items-center gap-2">✔ Personalized CRM integration nodes</li>
                      <li className="flex items-center gap-2">✔ Dedicated 1:1 specialist manager</li>
                    </ul>
                  </div>
                  <button className="w-full bg-[#141426] hover:bg-[#1a1a32] border border-[#2e2e4f] text-white py-2 px-3 text-xs font-semibold rounded-xl transition">
                    Subscribe Agency
                  </button>
                </div>

              </div>

            </div>
          )}

          {/* TAB 5: SAVED REPORTS LOG */}
          {activeTab === 'saved-reports' && (
            <div className="max-w-4xl mx-auto space-y-6">
              
              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-1">
                <h3 className="text-lg font-bold font-display text-white">Historical Profile Audits Index</h3>
                <p className="text-xs text-gray-400">
                  Access and view previously computed scraper audits saved securely in your browser&apos;s local sandbox storage.
                </p>
              </div>

              <div className="space-y-3">
                {savedAuditsList.map((audit, idx) => (
                  <div key={idx} className="bg-[#141426] border border-[#2e2e4f] p-4.5 rounded-2xl flex items-center justify-between gap-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-gradient-to-tr from-[#FF6B00] to-[#6C3483] p-2 rounded-xl text-white">
                        {getPlatformIcon(audit.platform, 18)}
                      </div>
                      <div>
                        <h4 className="text-sm font-semibold text-white">{audit.profile_details.name}</h4>
                        <p className="text-xs text-gray-400 font-mono mt-0.5">{audit.profile_details.handle} • Score: <strong className="text-emerald-400">{audit.overall_score}/100</strong></p>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => {
                          setAuditResult(audit);
                          setFixEditableBio(audit.profile_details?.bio || '');
                          setActiveTab('dashboard');
                        }}
                        className="bg-[#1e1e38] hover:bg-[#2e2e4f] border border-[#2e2e4f] text-gray-200 text-xs font-medium px-3.5 py-1.5 rounded-xl transition flex items-center gap-1.5"
                      >
                        <Eye size={12} />
                        View Report
                      </button>
                      
                      <button
                        onClick={() => {
                          const filtered = savedAuditsList.filter((_, i) => i !== idx);
                          setSavedAuditsList(filtered);
                          localStorage.setItem('social_media_ai_audits', JSON.stringify(filtered));
                        }}
                        className="bg-red-500/10 hover:bg-red-500 hover:text-white border border-red-500/25 text-red-400 text-xs font-semibold p-1.5 px-2.5 rounded-xl transition"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}

                {savedAuditsList.length === 0 && (
                  <div className="text-center p-12 bg-[#0c0c16] border border-dashed border-[#1e1e38] rounded-3xl text-gray-400">
                    <FileText className="mx-auto text-gray-600 mb-2" size={32} />
                    <p className="text-xs">No saved audits logs discovered.</p>
                    <button
                      onClick={() => setActiveTab('run-audit')}
                      className="mt-3 bg-[#FF6B00] hover:bg-orange-600 text-white text-xs font-mono px-3.5 py-1.5 rounded-xl transition"
                    >
                      Run Your First Scrape Now
                    </button>
                  </div>
                )}
              </div>

            </div>
          )}

          {/* TAB 6: SETTINGS & PDF CONFIGURATION */}
          {activeTab === 'settings' && (
            <div className="max-w-3xl mx-auto space-y-6">
              
              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-4">
                <h3 className="text-base font-bold font-display text-white">White-Label & Exporter Configuration</h3>
                <p className="text-xs text-slate-300">
                  Configure corporate headers that render on white-labeled printed PDF audit reports. Select to strip standard platform marks.
                </p>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="text-[10px] text-gray-400 uppercase font-mono block mb-1">Company/Expert Signature Brand Name</label>
                    <input
                      type="text"
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      className="w-full bg-[#141426] border border-[#2e2e4f] rounded-xl px-3 py-2 text-xs text-white focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center justify-between p-3.5 bg-[#141426] rounded-2xl border border-[#2e2e4f]">
                    <div>
                      <p className="border-xs font-semibold text-white">Remove System Header Watermark</p>
                      <p className="text-[10px] text-gray-400 mt-0.5">Strip &apos;SocialAI Auditor&apos; layout footer on print outputs.</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input 
                        type="checkbox" 
                        checked={hideWatermark}
                        onChange={(e) => setHideWatermark(e.target.checked)}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-[#0c0c16] peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-gray-400 after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-[#FF6B00]" />
                    </label>
                  </div>
                </div>
              </div>

              <div className="bg-[#0c0c16] border border-[#1e1e38] p-6 rounded-3xl space-y-3.5">
                <h3 className="text-base font-bold font-display text-white">API Secrets Configuration Check</h3>
                <p className="text-xs text-gray-300 leading-relaxed theme-sans">
                  The <strong className="text-[#FF6B00]">GEMINI_API_KEY</strong> is managed securely server-side. Do not paste keys directly into the UI!
                </p>
                
                <div className="bg-[#141426] p-4.5 rounded-2xl border border-[#2e2e4f] space-y-2">
                  <span className="text-[10px] uppercase font-mono font-bold text-[#00C853] flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#00C853] animate-pulse" /> Verified Host Container Setup
                  </span>
                  <p className="text-xs text-gray-300 leading-relaxed font-sans">
                    The control layer automatically proxies requests through Next.js server-side parameters, guaranteeing your credentials remain completely invisible to browser inspect consoles.
                  </p>
                </div>
              </div>

            </div>
          )}

        </main>

        {/* Dynamic Printer-Friendly PDF rendering layouts (Hinged with @media print CSS rules) */}
        {auditResult && (
          <div className="hidden print:block p-8 bg-white text-black min-h-screen font-sans">
            
            <div className="border-b-2 border-black pb-4 justify-between flex items-center">
              <div>
                <h1 className="text-2xl font-bold uppercase tracking-tight">{companyName} Audit Report</h1>
                <p className="text-xs text-gray-600">Dynamic Social Media Footprint Auditing Platform</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-mono font-semibold">DATE: 2026-06-12</p>
                <p className="text-[10px] text-gray-500 uppercase font-mono">Platform Scraped: {auditResult.platform}</p>
              </div>
            </div>

            <div className="py-6 space-y-6">
              
              <div className="flex justify-between items-start border border-black p-4 bg-slate-100 rounded">
                <div>
                  <h2 className="text-lg font-bold">{auditResult.profile_details.name}</h2>
                  <p className="text-xs font-mono text-gray-700">{auditResult.profile_details.handle}</p>
                  <p className="text-xs italic mt-2 text-slate-800">&quot;{auditResult.profile_details.bio}&quot;</p>
                </div>
                
                <div className="text-center font-mono p-2 border border-black bg-white rounded">
                  <p className="text-[10px] uppercase text-gray-500">Overall Score</p>
                  <p className="text-xl font-bold">{auditResult.overall_score} / 100</p>
                  <p className="text-[10px] uppercase font-bold mt-1 text-[#FF6B00]">{auditResult.grade}</p>
                </div>
              </div>

              <div>
                <h3 className="text-xs uppercase font-bold text-gray-500 mb-2 font-mono">Weighted Section Breakdowns</h3>
                <table className="w-full border-collapse border border-black text-xs">
                  <thead>
                    <tr className="bg-slate-200 text-left">
                      <th className="border border-black p-2">Category</th>
                      <th className="border border-black p-2">Score</th>
                      <th className="border border-black p-2">Max</th>
                      <th className="border border-black p-2">Diagnostic Assessment</th>
                    </tr>
                  </thead>
                  <tbody>
                    {auditResult.category_scores.map((cat, i) => (
                      <tr key={i}>
                        <td className="border border-black p-2 font-semibold">{cat.name}</td>
                        <td className="border border-black p-2 font-mono">{cat.score}</td>
                        <td className="border border-black p-2 font-mono">{cat.maxScore}</td>
                        <td className="border border-black p-2 italic">{cat.assessment}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div>
                <h3 className="text-xs uppercase font-bold text-gray-500 mb-2 font-mono">Identified Problems & Strategic Upay Recommendations</h3>
                <div className="space-y-3">
                  {auditResult.issues.map((issue, idx) => (
                    <div key={idx} className="border border-black p-3 rounded">
                      <div className="flex gap-2 items-center">
                        <span className="text-[10px] border border-black px-1.5 font-bold uppercase font-mono">{issue.severity}</span>
                        <h4 className="text-xs font-bold">{issue.issue} ({issue.hinglishTitle})</h4>
                      </div>
                      <p className="text-xs mt-1"><strong>Fix Recommendation:</strong> {issue.recommendation}</p>
                      <p className="text-[10px] italic text-gray-600 font-mono mt-0.5">{issue.hinglishRecommendation}</p>
                    </div>
                  ))}
                </div>
              </div>

            </div>

            {!hideWatermark && (
              <div className="mt-8 border-t border-gray-300 pt-3 text-center text-[10px] text-gray-500 font-mono">
                Report generated seamlessly with SocialAI Auditor Engine™ • Powered by Gemini Flash
              </div>
            )}

          </div>
        )}

      </div>

    </div>
  );
}
