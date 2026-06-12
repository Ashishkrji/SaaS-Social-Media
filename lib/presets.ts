export interface SocialProfile {
  platform: 'instagram' | 'facebook_profile' | 'facebook_page' | 'linkedin' | 'twitter_x' | 'threads' | 'tiktok' | 'pinterest' | 'youtube';
  name: string;
  handle: string;
  bio: string;
  followers: number;
  following: number;
  postsCount: number;
  website: string;
  category?: string;
  profilePicture?: string;
  engagementRate?: number;
  postingFrequency?: string; // e.g., "2 per week"
  pillars?: string[];
  brandVoice?: string;
  competitors?: Array<{
    name: string;
    handle: string;
    followers: number;
    engagementRate: number;
    topHashtags: string[];
    strategyGap: string;
  }>;
  recentPosts: Array<{
    caption: string;
    likes: number;
    comments: number;
    date: string;
  }>;
}

export const PRESET_PROFILES: Record<string, SocialProfile> = {
  socialpilot_corp: {
    platform: 'instagram',
    name: 'SocialPilot AI Growth Labs',
    handle: '@socialpilot_growth',
    bio: 'AI-driven social media automation tools, actionable profile score audits, and viral caption repurposing channels for corporate growth.',
    followers: 24500,
    following: 120,
    postsCount: 154,
    website: '', // blank to test missing link triggers
    category: 'SaaS Software Startup',
    profilePicture: 'https://picsum.photos/seed/agency/300/300',
    engagementRate: 0.92, // under 1% to test engagement warning
    postingFrequency: '2 per week', // under 3 to test consistency warning
    pillars: ['AI Workflow Hacks', 'Auditing Teardowns', 'Social Media Secrets'],
    brandVoice: 'Professional, innovational, and data-backed',
    competitors: [
      { name: 'Hootsuite Corp', handle: '@hootsuite', followers: 890000, engagementRate: 1.1, topHashtags: ['#socialmedia', '#hootsuite'], strategyGap: 'Very high pricing, mostly static dashboards, lacks native automated Generative AI multi-channel writers.' },
      { name: 'Buffer HQ', handle: '@buffer', followers: 420000, engagementRate: 1.4, topHashtags: ['#buffer', '#remoteWork'], strategyGap: 'Static queue schedulers; no live profile scraper audit loops or competitive gap diagnostics.' }
    ],
    recentPosts: [
      {
        caption: 'Traditional social tools only schedule posts—they do not audit your layout or bio. Upgrade your social intelligence today with SocialPilot AI!',
        likes: 180,
        comments: 6,
        date: '2026-06-11'
      },
      {
        caption: 'Are you tracking competitive keyword opportunities on your Instagram biography page? Find out why 80% of agencies fail here.',
        likes: 220,
        comments: 14,
        date: '2026-06-08'
      }
    ]
  },
  ethnic_wear: {
    platform: 'instagram',
    name: 'Nisha Ethnics Jaipur',
    handle: '@nisha_ethnics_jaipur',
    bio: 'Premium Handblock Prints & Custom Jaipuri Anarkalis. Global Shipping. DM for orders.',
    followers: 48900,
    following: 1100,
    postsCount: 541,
    website: 'https://nishaethnics.com/shop',
    category: 'Clothing Brand',
    profilePicture: 'https://picsum.photos/seed/boutique/300/300',
    engagementRate: 3.2,
    postingFrequency: '6 per week',
    pillars: ['Artisan Weaving Reels', 'Styling Guides', 'Customer Unboxing'],
    brandVoice: 'Elegant, proud of Indian heritage, graceful and personal',
    competitors: [
      { name: 'Sabyasachi Official', handle: '@sabyasachiofficial', followers: 5200000, engagementRate: 2.1, topHashtags: ['#sabyasachi', '#royalindia'], strategyGap: 'Ultra-exclusive, leaves a void for daily-wear accessible handcrafted suit sets.' },
      { name: 'FabIndia', handle: '@fabindiaofficial', followers: 640000, engagementRate: 0.9, topHashtags: ['#fabindia', '#handloom'], strategyGap: 'Lacks quick Reels styling videos, relying on sterile flat lays instead.' }
    ],
    recentPosts: [
      {
        caption: 'Experience luxury in our pure cotton handloom suit sets. Indigo dyed, handspun, and stitched with love. Worldwide shipping available. Buy now!',
        likes: 1420,
        comments: 89,
        date: '2026-06-11'
      },
      {
        caption: 'New Arrivals: Pastel peach Jaipuri Kurti with intricate gotta patti border. Click the link in our bio to shop today!',
        likes: 1650,
        comments: 112,
        date: '2026-06-09'
      }
    ]
  },
  tech_coach: {
    platform: 'linkedin',
    name: 'Aarav Sharma',
    handle: 'in/aaravsharma-coach',
    bio: 'Tech Career Mentor & Ex-FAANG Architect. Helping Software Engineers bridge the gap to Staff Roles. 1:1 Booking Slots open below.',
    followers: 65400,
    following: 504,
    postsCount: 198,
    website: 'https://calendly.com/aaravsharma/coach-session',
    category: 'Educational Counselor',
    profilePicture: 'https://picsum.photos/seed/aarav/300/300',
    engagementRate: 2.1,
    postingFrequency: '4 per week',
    pillars: ['System Design Breakdown', 'FAANG Interview Hacks', 'Staff Engineer Roadmap'],
    brandVoice: 'Authoritative, logical, high-value, direct and helpful',
    competitors: [
      { name: 'Tech Interview Pro', handle: 'in/techpro', followers: 154000, engagementRate: 1.5, topHashtags: ['#systemdesign', '#coding'], strategyGap: 'Very sterile academic posts. Our conversational and pragmatic FAANG stories win.' }
    ],
    recentPosts: [
      {
        caption: 'Stop writing unit tests that only verify the happy path. After reviewing 400+ PRs at FAANG, here is the tech test blueprint I teach.',
        likes: 1350,
        comments: 240,
        date: '2026-06-10'
      }
    ]
  },
  fitness_page: {
    platform: 'facebook_page',
    name: 'Mumbai Strength Academy',
    handle: 'MumbaiStrengthAcademy',
    bio: 'The biggest premium functional training and weightlifting arena in Mumbai. Join our fit community!',
    followers: 8400,
    following: 12,
    postsCount: 124,
    website: 'https://mumbaistrength.in',
    category: 'Gym / Physical Fitness Center',
    profilePicture: 'https://picsum.photos/seed/gym/300/300',
    engagementRate: 0.9,
    postingFrequency: '1 per week',
    pillars: ['Lifting Techniques', 'Client Progress Spotlights', 'High Intensity Circuit Challenges'],
    brandVoice: 'Motivating, high-energy, friendly, and gritty',
    competitors: [
      { name: 'Cult Fit', handle: 'cultfitofficial', followers: 290000, engagementRate: 1.1, topHashtags: ['#cultfit', '#bebetter'], strategyGap: 'Focuses entirely on indoor classes, misses the dirty garage-gym heavy lifting aesthetics.' }
    ],
    recentPosts: [
      {
        caption: 'New batch starting this Monday. Join our elite group functional classes. Best trainers in town.',
        likes: 42,
        comments: 3,
        date: '2026-06-09'
      }
    ]
  },
  desi_gourmet: {
    platform: 'youtube',
    name: 'Bharat Gourmet Kitchen',
    handle: '@bharat_gourmet_kitchen',
    bio: 'Easy authentic Indian recipes simplified for home chefs. 10-minute gourmet street food series!',
    followers: 320000,
    following: 140,
    postsCount: 412,
    website: 'https://desigourmetrecipes.com',
    category: 'Creator / Kitchen Store',
    profilePicture: 'https://picsum.photos/seed/kitchen/300/300',
    engagementRate: 5.8,
    postingFrequency: '3 per week',
    pillars: ['10-Min Indian Snacks', 'Masan Masala Crafting', 'Secret Regional Curry Recipes'],
    brandVoice: 'Energetic, Hinglish-friendly, cheerful and highly delicious',
    competitors: [
      { name: 'Kunal Kapur', handle: '@chefkunal', followers: 4200000, engagementRate: 3.4, topHashtags: ['#chef', '#recipe'], strategyGap: 'Requires many gourmet utensils; missed the quick 10-minute PG-level microwave recipes.' }
    ],
    recentPosts: [
      {
        caption: 'Unbelievably creamy Butter Paneer in just 8 minutes! Skip the restaurants and cook this up tonight.',
        likes: 12400,
        comments: 940,
        date: '2026-06-11'
      }
    ]
  },
  fintok_shubham: {
    platform: 'tiktok',
    name: 'Shubham Money Talk',
    handle: '@shubham_finance',
    bio: 'Simplifying Indian mutual funds, stock market assets, and Tax hacks. Learn money rules in 60 seconds!',
    followers: 145000,
    following: 180,
    postsCount: 220,
    website: 'https://shubhamfinance.com/ebook',
    category: 'Finance Creator',
    profilePicture: 'https://picsum.photos/seed/money/300/300',
    engagementRate: 4.1,
    postingFrequency: '5 per week',
    pillars: ['60-Sec Finance Hacks', 'Tax Saving Scenarios', 'Stock vs Real Estate Truths'],
    brandVoice: 'Clever, disruptive, humorous, relatable and highly mathematical',
    competitors: [
      { name: 'Zerodha Varsity', handle: '@zerodha', followers: 230000, engagementRate: 1.9, topHashtags: ['#stockmarket', '#news'], strategyGap: 'Dry whitepaper articles; fails to deliver mobile screen recordings with interactive meme sound effects.' }
    ],
    recentPosts: [
      {
        caption: 'How the Indian Government taxes your crypto gains! Avoid these 3 mistakes before June 30th 🤫',
        likes: 5800,
        comments: 320,
        date: '2026-06-08'
      }
    ]
  },
  travel_vibe: {
    platform: 'pinterest',
    name: 'Indian Travel Diaries',
    handle: '/travelindiadiaries',
    bio: 'Ultimate offbeat itineraries of Himachal, Kerala & Rajasthan. Pin visual aesthetic guides now!',
    followers: 89000,
    following: 220,
    postsCount: 1420,
    website: 'https://travelindiadiaries.com',
    category: 'Travel Consultant',
    profilePicture: 'https://picsum.photos/seed/travel/300/300',
    engagementRate: 2.8,
    postingFrequency: '14 per week',
    pillars: ['Himachal Hidden Stays', 'Backpacking Budgets', 'Visual Aesthetic Pinboards'],
    brandVoice: 'Adventuresome, visual, dreamy and highly organized',
    competitors: [
      { name: 'Thrillophilia', handle: '/thrillophilia', followers: 1100000, engagementRate: 1.4, topHashtags: ['#travel', '#india'], strategyGap: 'Promotes bulky fixed agency tour packages; fails to offer free customizable solo-travel Notion templates.' }
    ],
    recentPosts: [
      {
        caption: 'A secret treehouse resort in Jibhi, Himachal Pradesh that costs only ₹1,500/night! Save this pin.',
        likes: 2450,
        comments: 180,
        date: '2026-06-05'
      }
    ]
  },
  biz_news: {
    platform: 'twitter_x',
    name: 'Bharat Business Daily',
    handle: '@BharatBizDaily',
    bio: 'Breaking Indian startup events, VC funding rounds, and macroeconomic breakdowns. Crispest news on X.',
    followers: 54000,
    following: 110,
    postsCount: 3400,
    website: 'https://bharatbizdaily.substack.com',
    category: 'Alternative News Portal',
    profilePicture: 'https://picsum.photos/seed/news/300/300',
    engagementRate: 1.1,
    postingFrequency: '25 per week',
    pillars: ['Startup Funding Alerts', 'Infographic Breakdowns', 'Founder Interviews Thread'],
    brandVoice: 'Speedy, data-backed, neutral, witty and crisp',
    competitors: [
      { name: 'YourStory', handle: '@yourstory', followers: 1200000, engagementRate: 0.3, topHashtags: ['#startups', '#news'], strategyGap: 'Too formal and slow to write; does not offer curated daily 3-tweet summary threads.' }
    ],
    recentPosts: [
      {
        caption: 'THREAD: How local D2C brands are eating FMCG giants\' lunch in Tier 2 Indian cities. Quick data breakdown 👇 (1/4)',
        likes: 620,
        comments: 54,
        date: '2026-06-11'
      }
    ]
  },
  creative_lines: {
    platform: 'threads',
    name: 'Ananya Creatives',
    handle: '@ananyacreates',
    bio: 'Spilling the truth on toxic client work, portfolio strategies, and digital design templates.',
    followers: 18400,
    following: 405,
    postsCount: 162,
    website: '',
    category: 'Graphic Designer',
    profilePicture: 'https://picsum.photos/seed/graphic/300/300',
    engagementRate: 5.2,
    postingFrequency: '5 per week',
    pillars: ['Design Truth Pills', 'Freelancing Struggles', 'Figma Secrets'],
    brandVoice: 'Sarcastic, insightful, vulnerable and highly authentic',
    competitors: [
      { name: 'Creative Bloq', handle: 'creativebloq', followers: 23000, engagementRate: 2.1, topHashtags: ['#design', '#inspiration'], strategyGap: 'Fails to share raw human stories of coping with difficult low-budget agency clients.' }
    ],
    recentPosts: [
      {
        caption: 'Clients will ask you for 10 "minor revisions" and then tell you they don\'t have a budget to pay for your extra hours. Retruth if you feel attacked 🥲',
        likes: 980,
        comments: 112,
        date: '2026-06-11'
      }
    ]
  }
};
