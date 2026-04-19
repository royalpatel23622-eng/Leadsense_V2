// src/config.js
// ============================================================
// LEADSENSE CONFIGURATION FILE
// Edit this file to personalise the app before going live.
// All key settings live here — you shouldn't need to touch
// anything else for basic personalisation.
// ============================================================

// ── Founder / Contact Info ──
// These show up in the footer, about section, and contact links
export const FOUNDER = {
  name:      "Ansh Verma",
  email:     "royalpatel23622@gmail.com",
  instagram: "https://www.instagram.com/frame._.craftt?igsh=ajdhdjZhaGU5Z29n",
  brand:     "LeadSense",
}

// ── Admin Dashboard Password ──
// Change this before going live!
// Tip: Use something like "LS@2025#ansh" — mix of letters, numbers, symbols
export const ADMIN_PASSWORD = "leadsense2024"

// ── Storage Key ──
// Key used for localStorage (lead data, saved leads, signups)
// Only change this if you run multiple apps on the same domain
export const STORAGE_KEYS = {
  signups:    "ls_signups",    // Editor signup/waitlist submissions
  savedLeads: "ls_saved",     // Leads saved from scanner
  scanCache:  "ls_scan_cache", // Optional: cache last scan results
  gigs:       "ls_gigs",      // Posted freelancer gig profiles
}

// ═══════════════════════════════════════════════════════════════
// YOUTUBE DATA API v3 INTEGRATION
// ─────────────────────────────────────────────────────────────
// HOW TO GET YOUR API KEY:
// 1. Go to: https://console.cloud.google.com
// 2. Create a new project (e.g. "LeadSense")
// 3. Enable "YouTube Data API v3" from the API Library
// 4. Go to Credentials → Create API Key
// 5. Paste it below and set USE_REAL_YOUTUBE_API = true
//
// FREE QUOTA: 10,000 units/day (plenty for MVP)
// A single search costs ~100 units
// ═══════════════════════════════════════════════════════════════
export const YOUTUBE_API_KEY       = "YOUR_YOUTUBE_API_KEY_HERE" // ← Paste here
export const USE_REAL_YOUTUBE_API  = false  // ← Set to true when key is ready

// ── Lead Scoring Weights ──
// This defines how leads are scored 0–100.
// Adjust these values to change what makes a "good" lead.
export const SCORING_WEIGHTS = {
  subscribers: {
    // Ideal range: 5k–100k (most likely to need + afford a video editor)
    range_1k_10k:   25,   // Very small — might not pay well yet
    range_10k_50k:  35,   // SWEET SPOT — growing, have budget
    range_50k_200k: 20,   // Good but more competitive
    range_200k_plus: 5,   // Usually have in-house editors already
  },
  uploadFrequency: {
    // Channels that post rarely likely have editing problems
    daily:        5,   // Posting daily = already has a system
    weekly:       20,  // Consistent = stable client
    biweekly:     28,  // Starting to slip — needs help
    monthly_less: 30,  // Struggling — high opportunity
  },
  editingQuality: {
    // Poor editing = huge opportunity for you
    poor:   30,
    decent: 15,
    good:    5,
  },
  engagement: {
    // Low engagement relative to subs = channel needs improvement
    low:    15,
    medium:  8,
    high:    3,
  },
}

// ── Niche Options ──
// Shown in scanner filters and signup form
export const NICHES = [
  // Entertainment & Lifestyle
  "Gaming",
  "Lifestyle & Vlog",
  "Comedy & Entertainment",
  "Music & Artists",
  "Dance & Performing Arts",
  "Reaction & Commentary",
  "Travel & Adventure",
  "Food & Cooking",
  "Fashion & Beauty",
  "Pets & Animals",
  // Education & Business
  "Education & Tutorials",
  "Finance & Business",
  "Investing & Stocks",
  "Crypto & Web3",
  "Marketing & Social Media",
  "Entrepreneurship & Startups",
  "Real Estate",
  "Career & Job Tips",
  // Health & Sport
  "Fitness & Health",
  "Yoga & Wellness",
  "Sports & Athletics",
  "Nutrition & Diet",
  "Mental Health",
  // Tech
  "Tech & Reviews",
  "Coding & Programming",
  "AI & Machine Learning",
  "Gadgets & Unboxing",
  // Motivation & Personal Dev
  "Motivation & Self-Help",
  "Productivity & Study",
  "Relationships & Dating",
  "Spirituality & Mindset",
  // Content Creators
  "YouTube Tips & Growth",
  "Photography & Videography",
  "Podcasting",
  "Streaming & Twitch",
  // Other
  "Kids & Family",
  "DIY & Crafts",
  "Science & Nature",
  "History & Documentary",
  "News & Politics",
  "Cars & Automotive",
  "Other"
]

// ── Pricing Plans ──
// Shown on the landing page pricing section
// Update these when your prices change — no need to edit the UI
export const PRICING_PLANS = [
  {
    id:       "starter",
    name:     "Starter",
    price:    "₹999",
    period:   "/month",
    popular:  false,
    desc:     "For editors just starting out",
    features: [
      "25 leads/month",
      "Contact info included",
      "Basic niche filter",
      "CSV export"
    ],
    cta: "Get Started"
  },
  {
    id:       "growth",
    name:     "Growth",
    price:    "₹1,999",
    period:   "/month",
    popular:  true,  // ← This plan gets the "Most Popular" badge
    desc:     "For editors scaling their income",
    features: [
      "75 leads/month",
      "Full channel analytics",
      "Lead score + reason",
      "Dashboard & tracking",
      "Priority support from Ansh"
    ],
    cta: "Start Growing"
  },
  {
    id:       "dfy",
    name:     "Done For You",
    price:    "₹4,999",
    period:   "/month",
    popular:  false,
    desc:     "We pitch channels on your behalf",
    features: [
      "Unlimited leads",
      "Outreach handled for you",
      "Personalised pitch copy",
      "Dedicated support",
      "Guaranteed 10 responses/month"
    ],
    cta: "Apply Now"
  }
]
