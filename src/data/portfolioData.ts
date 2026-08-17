import { PortfolioProject, ServiceItem, PricingPlan, UserProfile, QuoteItem } from '../types';

export const DEFAULT_PROFILE: UserProfile = {
  name: "Waheed Abdul-Shakuru",
  title: "Digital Creator & Web Developer",
  location: "Tamale, Northern Region, Ghana 🇬🇭",
  email: "abdulshakurufadeela@gmail.com",
  phone: "+233 50 123 4567",
  whatsapp: "233501234567",
  websiteUrl: "https://waheedportfoliosite.vercel.app/",
  bio: "Helping local enterprises and modern brands in Ghana and worldwide grow revenue with high-speed websites, eye-catching marketing flyers, and high-retention commercial video edits.",
  skills: [
    "Modern Web Development",
    "React & Responsive Design",
    "Social Media Graphic Design",
    "Promotional Flyers & Posters",
    "Short-Form Video Editing (Reels/TikTok)",
    "Commercial Promo Videos",
    "Brand Identity & Logo Design",
    "WhatsApp Business Integration",
    "Local SEO & Google Business Setup"
  ]
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-development',
    title: 'High-Converting Business Websites',
    tagline: 'Turn online visitors into paying customers with lightning-fast, mobile-first websites.',
    iconName: 'Globe',
    description: 'Custom-tailored, responsive websites engineered for local businesses, schools, clinics, restaurants, and retail shops. Fully optimized for mobile phones, instant WhatsApp inquiry integration, fast load times, and Google Maps local SEO.',
    whyInDemand: 'Over 85% of Ghanaian customers search on their mobile phones before visiting a business. A clean website with WhatsApp ordering establishes instant credibility and triples customer inquiries.',
    deliverables: [
      '100% Mobile & Desktop Responsive Design',
      'Direct 1-Click WhatsApp Chat & Order Buttons',
      'Google Maps & Local SEO Setup',
      'Fast Hosting & Free Domain Consultation',
      'Contact Forms with Direct Email Alerts',
      'Social Media & Payment Link Integration'
    ],
    targetClients: ['Local Retailers', 'Restaurants & Cafés', 'Private Clinics', 'Agro-Enterprises', 'Schools & Academies', 'Real Estate Brokers'],
    turnaround: '3 – 6 Days',
    startingPriceGHS: 1200,
    startingPriceUSD: 95
  },
  {
    id: 'graphic-design',
    title: 'Social Media Flyers & Graphic Design',
    tagline: 'Stop the scroll with high-impact promotional flyers, posters, and brand visuals.',
    iconName: 'Palette',
    description: 'Eye-catching promotional flyers for Instagram, WhatsApp status, Facebook ads, print banners, event posters, and digital menus that compel your audience to take action.',
    whyInDemand: 'Local businesses run weekly sales, weekend promotions, church programs, and festive discounts on WhatsApp and Instagram. High-quality visuals immediately distinguish a professional business from amateur competitors.',
    deliverables: [
      'High-Resolution Promo Flyers (Square & Story 9:16 format)',
      'WhatsApp Status & Instagram Ready Graphics',
      'Print-Ready PDF, JPG, and PNG files',
      'Brand Consistency (Colors, Typography & Logo placement)',
      'Engaging Call-to-Action & Price Highlighting',
      '48-Hour Rapid Delivery'
    ],
    targetClients: ['Event Organizers', 'Boutiques & Fashion Designers', 'Beauty Salons & Barbershops', 'Supermarkets & Electronic Stores', 'Churches & NGOs'],
    turnaround: '24 – 48 Hours',
    startingPriceGHS: 250,
    startingPriceUSD: 20
  },
  {
    id: 'video-editing',
    title: 'Commercial Video Editing & Reels',
    tagline: 'High-retention video edits, reels, and TikTok promos that drive viral engagement.',
    iconName: 'Video',
    description: 'Dynamic, modern video editing for business promotions, product showcases, customer testimonials, event highlights, and social media reels with engaging subtitles, motion graphics, and sound design.',
    whyInDemand: 'Short-form video is the #1 content format converting viewers to buyers on TikTok, Instagram Reels, and YouTube Shorts. Businesses that showcase their products on video gain 10x more reach without paying for heavy ad campaigns.',
    deliverables: [
      'Dynamic 9:16 Vertical Video (Reels/TikTok/Shorts)',
      'Subtitles / Animated Captions (Alex Hormozi style)',
      'Sound Effects & Trending Background Music',
      'Color Grading & Smooth Transitions',
      'Product Zoom & B-Roll integration',
      'High-Definition 1080p/4K Output'
    ],
    targetClients: ['Content Creators', 'Fashion Brands', 'Real Estate Developers', 'Gyms & Fitness Trainers', 'Automobile Dealerships', 'Restaurants'],
    turnaround: '2 – 4 Days',
    startingPriceGHS: 450,
    startingPriceUSD: 35
  }
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  // WEBSITES
  {
    id: 'tamale-agro-market',
    title: 'Savanna AgroHub & Fresh Market',
    category: 'website',
    client: 'Savanna Agro-Ventures Ltd.',
    location: 'Tamale, Ghana',
    description: 'A modern, mobile-first agricultural commerce and produce directory platform connecting northern farmers with buyers in Accra and Kumasi.',
    fullCaseStudy: 'Savanna AgroHub required an online presence to showcase bulk shea butter, groundnuts, grains, and fresh farm produce. We created a responsive web app with direct WhatsApp ordering, price catalogs, and supplier verification.',
    image: 'https://images.unsplash.com/photo-1595974482597-4b8da8879bc5?auto=format&fit=crop&w=1000&q=80',
    liveUrl: 'https://waheedportfoliosite.vercel.app/',
    tags: ['Web Design', 'Mobile-First', 'WhatsApp Commerce', 'AgriTech'],
    metrics: [
      { label: 'Mobile Page Speed', value: '98/100' },
      { label: 'Weekly Inquiries', value: '+140%' },
      { label: 'WhatsApp Leads', value: '350+' }
    ],
    deliverables: ['Custom Web Layout', 'Product Catalog', '1-Click WhatsApp Order Cart', 'Google Business Profile Optimization'],
    toolsUsed: ['React', 'Tailwind CSS', 'Vite', 'Lucide Icons']
  },
  {
    id: 'northern-horizon-hotel',
    title: 'Northern Horizon Boutique Hotel & Lounge',
    category: 'website',
    client: 'Northern Horizon Hospitality',
    location: 'Tamale, Ghana',
    description: 'Elegant hospitality website with direct room booking requests, restaurant menu preview, and virtual tour photos.',
    fullCaseStudy: 'The client wanted to eliminate high commissions to third-party travel platforms by driving direct room bookings and corporate conference inquiries via WhatsApp and email.',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=1000&q=80',
    liveUrl: 'https://waheedportfoliosite.vercel.app/',
    tags: ['Web Design', 'Hospitality', 'Booking System', 'SEO'],
    metrics: [
      { label: 'Direct Bookings', value: '+65%' },
      { label: 'Third-Party Fee Savings', value: 'GH₵ 8,500/mo' }
    ],
    deliverables: ['Responsive Room Showcase', 'Direct Inquiry Form', 'Google Maps Location pin', 'Bilingual Menu Viewer'],
    toolsUsed: ['HTML5/TypeScript', 'Tailwind CSS', 'Motion']
  },
  {
    id: 'al-barakah-clinic',
    title: 'Al-Barakah Wellness & Diagnostic Centre',
    category: 'website',
    client: 'Al-Barakah Healthcare Group',
    location: 'Tamale, Ghana',
    description: 'Clean, trustworthy clinic portal featuring doctor profiles, lab test pricing, and instant appointment booking.',
    fullCaseStudy: 'Designed a reassuring, fast-loading medical website allowing patients to view specialist schedules, book lab investigations, and receive emergency hotline guidance.',
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&w=1000&q=80',
    liveUrl: 'https://waheedportfoliosite.vercel.app/',
    tags: ['Web Portal', 'Healthcare', 'Appointment Booking', 'Clean UI'],
    metrics: [
      { label: 'Appointment Bookings', value: '250+/month' },
      { label: 'Call Volume Redirection', value: '45%' }
    ],
    deliverables: ['Doctor Directory', 'Appointment Scheduler', 'Emergency Helpline Bar', 'Mobile Patient Portal'],
    toolsUsed: ['React', 'Tailwind', 'Formspree']
  },

  // FLYERS & GRAPHIC DESIGN
  {
    id: 'tamale-youth-tech-summit',
    title: 'Tamale Youth Tech & Innovation Summit 2026',
    category: 'flyer',
    client: 'Northern Tech Hub Network',
    location: 'Tamale, Ghana',
    description: 'High-energy, futuristic promotional poster and social media launch campaign for northern Ghana’s premier technology event.',
    fullCaseStudy: 'Created the visual theme, speaker announcement cards, and VIP ticket passes across Instagram and WhatsApp status, resulting in a sold-out 800+ attendee summit.',
    image: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1000&q=80',
    tags: ['Graphic Design', 'Flyer Design', 'Event Branding', 'Social Media'],
    metrics: [
      { label: 'Social Reach', value: '48,000+' },
      { label: 'Tickets Sold Out', value: '3 Days Prior' }
    ],
    deliverables: ['Master Event Poster (A3/A4)', 'Instagram Feed & Story Kit', 'Speaker Reveal Cards', 'VIP Badge Prints'],
    toolsUsed: ['Photoshop', 'Canva Pro', 'Illustrator']
  },
  {
    id: 'weekend-bbq-grill-flyer',
    title: 'Savanna Flame Grill Weekend Promo',
    category: 'flyer',
    client: 'Savanna Flame Lounge',
    location: 'Tamale, Ghana',
    description: 'Vibrant, mouth-watering restaurant promotional flyer and digital menu graphic designed for WhatsApp status distribution.',
    fullCaseStudy: 'Designed high-contrast culinary artwork emphasizing smoky grilled meats, refreshing cocktails, and live acoustic music to boost weekend footfall.',
    image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1000&q=80',
    tags: ['Restaurant Flyer', 'Promotions', 'WhatsApp Marketing', 'Menu Design'],
    metrics: [
      { label: 'Weekend Table Reservations', value: '+85%' },
      { label: 'Status Shares', value: '400+' }
    ],
    deliverables: ['Digital Promo Flyer', 'Printable Table Talkers', 'WhatsApp Promo Banner'],
    toolsUsed: ['Photoshop', 'Canva']
  },
  {
    id: 'shea-butter-brand-kit',
    title: 'Golden Karité Organic Shea Cosmetics',
    category: 'branding',
    client: 'Karité Naturals Ghana',
    location: 'Tamale, Ghana',
    description: 'Complete visual brand identity, packaging label design, and social media showcase cards for an export-grade organic skincare line.',
    fullCaseStudy: 'Developed an earthy yet luxury color palette celebrating northern Ghanaian heritage, coupled with elegant typography and clean product labels for global retail.',
    image: 'https://images.unsplash.com/photo-1608248597359-bb4f53539fb0?auto=format&fit=crop&w=1000&q=80',
    tags: ['Brand Identity', 'Product Packaging', 'Logo Design', 'Luxury'],
    metrics: [
      { label: 'Packaging Approval', value: 'Export Ready' },
      { label: 'Brand Recognition', value: '+200%' }
    ],
    deliverables: ['Logo & Sub-marks', 'Jar & Bottle Label Mockups', 'Instagram Carousel Templates', 'Brand Style Guide'],
    toolsUsed: ['Illustrator', 'Figma', 'Photoshop']
  },

  // VIDEOS & REELS
  {
    id: 'tamale-luxury-villa-tour',
    title: 'Tamale Modern Villa & Real Estate Showcase',
    category: 'video',
    client: 'Sahel Prime Properties',
    location: 'Tamale, Ghana',
    description: 'High-paced 45-second vertical cinematic tour with captions, upbeat ambient sound, and highlight callouts for luxury residential property sales.',
    fullCaseStudy: 'Edited raw drone and camera footage into a high-converting Instagram Reel and TikTok with custom animated subtitles, price tags, and contact CTAs that led to 12 inspection bookings.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    tags: ['Video Editing', 'Reels / TikTok', 'Real Estate', 'Cinematic'],
    metrics: [
      { label: 'Video Views', value: '72,000+' },
      { label: 'Site Inquiries', value: '12 Qualified Buyers' }
    ],
    deliverables: ['9:16 Vertical Video (Instagram/TikTok)', '16:9 Landscape YouTube Cut', 'Animated Subtitles', 'Sound Mix'],
    toolsUsed: ['Premiere Pro', 'CapCut Pro', 'After Effects']
  },
  {
    id: 'fashion-drop-teaser',
    title: 'Kente & Modern Streetwear Summer Drop',
    category: 'video',
    client: 'AfroThreads Clothing',
    location: 'Accra & Tamale, Ghana',
    description: 'Fast-paced rhythmic fashion video teaser with motion cuts, glitch transitions, and vibrant Afrobeat sound design.',
    fullCaseStudy: 'Created a punchy 30-second teaser showcasing model walk-throughs and garment textures, sparking massive pre-orders ahead of the capsule release.',
    image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    tags: ['Fashion Reel', 'Motion Graphics', 'Sound Design', 'Promo Video'],
    metrics: [
      { label: 'Pre-Orders Generated', value: 'GH₵ 18,400' },
      { label: 'Engagement Rate', value: '14.2%' }
    ],
    deliverables: ['30s Viral Hook Video', '15s WhatsApp Status Cut', 'Story Overlay Graphics'],
    toolsUsed: ['CapCut Pro', 'Premiere Pro']
  },
  {
    id: 'tech-academy-commercial',
    title: 'CodeSavanna Academy Student Success Reel',
    category: 'video',
    client: 'CodeSavanna Institute',
    location: 'Tamale, Ghana',
    description: 'Inspiring documentary-style student spotlight reel highlighting graduates securing remote international tech jobs.',
    fullCaseStudy: 'Interlaced interview audio with b-roll footage of coding sessions and classroom activities, packaged with branded lower-thirds and uplifting audio.',
    image: 'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1000&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyBlazes.mp4',
    tags: ['Commercial', 'Storytelling', 'Subtitles', 'Corporate'],
    metrics: [
      { label: 'Course Enrollments', value: '+92%' },
      { label: 'Shares', value: '620+' }
    ],
    deliverables: ['Full HD Promo Video', 'Shorts/Reels cutdown', 'Branded Thumbnail'],
    toolsUsed: ['Premiere Pro', 'Photoshop']
  }
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: 'starter-boost',
    name: 'Starter Visual Boost',
    tagline: 'Ideal for small shops, boutiques, and creators needing instant promotional traction.',
    priceGHS: 650,
    priceUSD: 50,
    timeline: '48 Hours Delivery',
    bestFor: 'WhatsApp status promos, event announcements, single product launches',
    features: [
      '2 Custom High-Resolution Promotional Flyers (9:16 & 1:1)',
      '1 Short-Form Social Reel / Video Edit (up to 30s) with captions',
      'WhatsApp Status & Instagram Optimized formats',
      '2 Rounds of Free Revisions',
      'Full Source & Exported Assets Delivery'
    ]
  },
  {
    id: 'business-growth',
    name: 'Complete Local Business Pack',
    popular: true,
    tagline: 'Our highest-demand bundle for businesses wanting a professional online footprint that drives sales.',
    priceGHS: 1850,
    priceUSD: 145,
    timeline: '4 – 5 Days Delivery',
    bestFor: 'Restaurants, Clinics, Retail stores, Schools, Contractors & Consultancies',
    features: [
      'Custom One-Page Responsive Business Website',
      '1-Click WhatsApp Chat & Direct Order Button',
      'Google Maps & Local Search Engine (SEO) Setup',
      '3 High-Converting Social Media Flyers',
      '1 Commercial Promo Video / Reel with Subtitles & Sound',
      'Direct Contact Form with Instant Email Alerts',
      '30 Days Post-Launch Support & Minor Edits'
    ]
  },
  {
    id: 'pro-brand-scale',
    name: 'Premium Brand & Digital Suite',
    tagline: 'Full-scale digital presence for established enterprises, hotels, and expanding brands.',
    priceGHS: 3500,
    priceUSD: 275,
    timeline: '7 – 10 Days Delivery',
    bestFor: 'Hotels, Agro-Exporters, Real Estate Developers, Tech Companies',
    features: [
      'Multi-Section High-Performance Web Platform',
      'Complete Brand Identity Kit (Logo, Typography, Palette, Cards)',
      '6 Monthly Marketing Flyers / Banner Designs',
      '3 Commercial Videos & Reels with Motion Graphics',
      'Custom Domain Connection & Dedicated Fast Hosting Setup',
      'Integrated Quote / Booking System',
      'Priority 24/7 WhatsApp & Phone Support'
    ]
  }
];

export const QUOTE_CALCULATOR_ITEMS: QuoteItem[] = [
  { id: 'web-onepage', name: 'One-Page Business Website', category: 'website', priceGHS: 1200, priceUSD: 95, description: 'Fast, mobile-friendly landing page with WhatsApp CTA & Contact Form' },
  { id: 'web-multipage', name: 'Multi-Page Platform (3-5 Pages)', category: 'website', priceGHS: 2200, priceUSD: 175, description: 'Expanded site with Services, About, Gallery, and Custom Booking' },
  { id: 'flyer-single', name: 'Single Promotional Flyer / Poster', category: 'flyer', priceGHS: 250, priceUSD: 20, description: 'High-res flyer for WhatsApp status, Instagram, or Print' },
  { id: 'flyer-bundle', name: 'Flyer Pack (4 Designs)', category: 'flyer', priceGHS: 750, priceUSD: 60, description: 'Monthly promotional batch for consistent social media marketing' },
  { id: 'video-reel', name: 'Social Media Reel / TikTok Edit (15-45s)', category: 'video', priceGHS: 450, priceUSD: 35, description: 'Vertical video with Alex Hormozi captions, music, and transitions' },
  { id: 'video-commercial', name: 'Commercial Brand Video (1-2 mins)', category: 'video', priceGHS: 950, priceUSD: 75, description: 'In-depth promo video with b-roll, voiceover sync, and motion titles' },
  { id: 'addon-logo', name: 'Logo & Brand Identity Kit', category: 'addon', priceGHS: 600, priceUSD: 50, description: 'Vector logo, color scheme, typography guidelines, and icons' },
  { id: 'addon-seo', name: 'Google Maps & Local SEO Setup', category: 'addon', priceGHS: 350, priceUSD: 30, description: 'Verified Google Business Profile to rank on Google in Tamale / Ghana' }
];

export const TESTIMONIALS = [
  {
    name: "Alhassan Mohammed",
    role: "Managing Director",
    company: "Savanna Flame Lounge, Tamale",
    text: "Waheed built our website and created our weekend promotional flyers. Our table reservations doubled within the first three weeks, and customers constantly compliment how easy it is to order via WhatsApp!",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Amina Sulemana",
    role: "Founder & CEO",
    company: "Karité Naturals Ghana",
    text: "The brand kit, packaging designs, and product showcase reels transformed our local business into an export-grade brand. Professional, fast turnaround, and incredibly understanding of local business needs.",
    avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80"
  },
  {
    name: "Kwame Osei Boateng",
    role: "Head of Marketing",
    company: "Northern Horizon Properties",
    text: "The real estate video tour reel generated over 70k views and directly secured two villa buyers. Having one reliable expert who handles web, design, and video is a huge competitive advantage.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80"
  }
];

export const AI_STUDIO_PROMPT_TEMPLATE = `Build a high-converting, modern one-page portfolio website for a digital creator and freelancer based in Tamale, Ghana named Waheed Abdul-Shakuru (portfolio: https://waheedportfoliosite.vercel.app/, email: abdulshakurufadeela@gmail.com). 

The portfolio must focus strictly on the top 3 highest-demand digital services for local businesses in Ghana and remote clients:
1. High-Converting Business Websites & Landing Pages (Mobile-first, 1-click WhatsApp chat button, fast loading, Google Maps setup, email inquiry forms).
2. Social Media Graphics, Promotional Flyers & Event Posters (High-impact Instagram/WhatsApp status promos, print-ready banners, menus, brand kits).
3. Commercial Video Editing & Short-Form Reels/TikToks (Dynamic vertical reels with subtitles, captions, background sound design, and product promos).

Key Features Required:
- Hero Section with location badge ("Tamale, Ghana 🇬🇭"), value proposition, instant WhatsApp & Email CTAs, and trust metrics.
- Service Deep-Dives detailing what is included, target clients (clinics, restaurants, boutiques, schools, real estate), turnaround time, and transparent pricing in both Ghanaian Cedis (GH₵) and USD ($).
- Filterable Showcase Gallery featuring realistic sample projects across 4 categories: Live Websites, Promotional Flyers, Commercial Videos (with simulated playable player/preview modal), and Brand Kits.
- Interactive Project Cost Calculator allowing local business owners to select their desired services and get an instant custom quote estimate.
- Direct Email Inquiry & Contact Form that sends submissions straight to the creator's inbox (abdulshakurufadeela@gmail.com) with real-time feedback, mailto fallback, and 1-click WhatsApp prefilled message.
- Pricing & Packages comparison (Starter Visual Boost, Business Growth Pack, Pro Brand Suite).
- Mobile-first, sleek aesthetic with clean typography, generous spacing, warm Ghanaian savanna accents (gold/amber & deep slate), and zero AI clichés.`;

export const PITCH_SCRIPTS = {
  whatsapp: `Hello [Business Owner Name / Manager],

I saw your business [Business Name] here in Tamale and really loved what you offer!

I noticed your business doesn't have an active mobile website / modern WhatsApp promo flyers yet, which means many potential customers searching on Google or Instagram end up buying from competitors.

I help local businesses in Tamale increase sales with:
1. Fast mobile websites where customers can view your items & order on WhatsApp with 1 tap.
2. Eye-catching weekly promo flyers for WhatsApp status & Facebook.
3. 30-second video reels showcasing your products.

You can check out some of my sample work right here: https://waheedportfoliosite.vercel.app/

Would you be open to a quick 5-minute chat or coffee this week? I can show you a free mockup of how your business could look online!

Best regards,
Waheed Abdul-Shakuru
Digital Creator | Tamale, Ghana`,
  
  inPerson: `1. Walk in and ask politely to speak to the manager or business owner.
2. Open your phone and immediately show your live portfolio with the 3 in-demand services.
3. Show the "Interactive Cost Calculator" and a sample website or flyer you designed.
4. Offer to create their first WhatsApp promo flyer for FREE or build a 24-hour test mockup.
5. If they are satisfied, close them on the "Complete Local Business Pack" (Website + 3 Flyers + 1 Reel) for GH₵ 1,850.`
};
