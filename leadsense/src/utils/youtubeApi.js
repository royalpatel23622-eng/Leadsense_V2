// src/utils/youtubeApi.js
// ════════════════════════════════════════════════════════════
// THREE-LAYER ARCHITECTURE:
//  Layer 1: YouTube Data API v3  (real channels, needs API key)
//  Layer 2: Local generator      (zero network, always works)
//
// NICHE MATCHING — strict priority:
//  1. Exact match on selected niche dropdown
//  2. Query keyword match against niche keyword map
//  3. True fallback — uses query words as context
//  No accidental cross-niche pollution.
// ════════════════════════════════════════════════════════════

import { YOUTUBE_API_KEY, USE_REAL_YOUTUBE_API, SCORING_WEIGHTS } from '../config'

// ── Scoring System 1: Tier-based ─────────────────────────
function scoreTier(subs) {
  if (subs >= 10000 && subs < 50000)  return SCORING_WEIGHTS.subscribers.range_10k_50k
  if (subs >= 1000  && subs < 10000)  return SCORING_WEIGHTS.subscribers.range_1k_10k
  if (subs >= 50000 && subs < 200000) return SCORING_WEIGHTS.subscribers.range_50k_200k
  if (subs >= 200000)                 return SCORING_WEIGHTS.subscribers.range_200k_plus
  return 5
}

// ── Scoring System 2: Proximity-based ───────────────────
// If user sets a target subscriber count, nearest channels win
function scoreProximity(subs, target) {
  if (!target || target <= 0) return 0
  const d = Math.abs(subs - target)
  if (d < 2000)  return 35
  if (d < 5000)  return 30
  if (d < 10000) return 22
  if (d < 20000) return 14
  if (d < 50000) return 7
  return 0
}

export function scoreChannel(ch, targetSubs = 0) {
  let score = 0
  const subs = ch.subscriberCount || 0
  // Pick the HIGHER of both scoring systems for subscribers
  score += Math.max(scoreTier(subs), scoreProximity(subs, targetSubs))
  const upm = ch.uploadsPerMonth || 2
  if      (upm < 1.5)  score += SCORING_WEIGHTS.uploadFrequency.monthly_less
  else if (upm < 4)    score += SCORING_WEIGHTS.uploadFrequency.biweekly
  else if (upm < 20)   score += SCORING_WEIGHTS.uploadFrequency.weekly
  else                 score += SCORING_WEIGHTS.uploadFrequency.daily
  const q = ch.editingQuality || 'decent'
  if      (q === 'poor')   score += SCORING_WEIGHTS.editingQuality.poor
  else if (q === 'decent') score += SCORING_WEIGHTS.editingQuality.decent
  else                     score += SCORING_WEIGHTS.editingQuality.good
  const e = ch.engagementLevel || 'medium'
  if      (e === 'low')    score += SCORING_WEIGHTS.engagement.low
  else if (e === 'medium') score += SCORING_WEIGHTS.engagement.medium
  else                     score += SCORING_WEIGHTS.engagement.high
  if (ch.hasEmail)       score += 8
  if (ch.hasContactInfo) score += 4
  return Math.min(score, 100)
}

// ── Contact extractor ────────────────────────────────────
export function extractContactInfo(text) {
  if (!text) return {}
  const info = {}
  const em = text.match(/[a-zA-Z0-9._%+\-]+@[a-zA-Z0-9.\-]+\.[a-zA-Z]{2,}/)
  if (em) info.email = em[0].toLowerCase()
  const ig = text.match(/instagram\.com\/([a-zA-Z0-9_.]+)|(?:ig|insta|instagram)\s*[:\-]?\s*@?([a-zA-Z0-9_.]+)/i)
  if (ig) info.instagram = (ig[1]||ig[2]).replace('@','')
  const tw = text.match(/(?:twitter|x)\.com\/([a-zA-Z0-9_]+)|(?:twitter|x)\s*[:\-]?\s*@([a-zA-Z0-9_]+)/i)
  if (tw) info.twitter = (tw[1]||tw[2]).replace('@','')
  const wa = text.match(/(?:whatsapp|wa\.me)\s*[:\-]?\s*\+?([0-9\s\-]{8,15})/i)
  if (wa) info.whatsapp = wa[1].replace(/\s/g,'')
  const wb = text.match(/https?:\/\/(?!(?:www\.)?(youtube|instagram|twitter|x\.com|facebook|t\.me|wa\.me))[^\s<>"',]+/i)
  if (wb) info.website = wb[0].replace(/[.,;]$/,'')
  const tg = text.match(/t\.me\/([a-zA-Z0-9_]+)|telegram\s*[:\-]?\s*@?([a-zA-Z0-9_]+)/i)
  if (tg) info.telegram = (tg[1]||tg[2]).replace('@','')
  return info
}

// ════════════════════════════════════════════════════════════
// NICHE DATA — complete library for every niche
// Each niche has its OWN channel name parts, topics, email patterns.
// This prevents cross-niche pollution.
// ════════════════════════════════════════════════════════════
const NICHE_DATA = {
  'Gaming': {
    prefixes: ['Pro','Epic','Daily','Level Up','Elite','OG','Clutch','GG','Raw','Crispy'],
    suffixes: ['Gamer','Gaming','Plays','Zone','Hub','Arena','Squad','Clips','Nation'],
    handles:  ['gamer','plays','gaming','gg','clips','arena'],
    topics:   ['Minecraft','Valorant','GTA','FPS tips','gaming setup','game reviews','stream highlights'],
    emails:   ['gaming','gamer','plays','gg','clips'],
  },
  'Fitness & Health': {
    prefixes: ['Fit','Lean','Strong','Daily','Simple','Real','True','Built','Alpha'],
    suffixes: ['Fitness','Health','Body','Gains','Gym','Coach','Life','Physique'],
    handles:  ['fitness','fit','gains','coach','gym','health'],
    topics:   ['home workouts','weight loss','muscle building','healthy meals','running form'],
    emails:   ['fitness','health','coach','fit','gains'],
  },
  'Finance & Business': {
    prefixes: ['Smart','Wealth','Money','Simple','Rich','Financial','Passive'],
    suffixes: ['Finance','Money','Wealth','Investor','Business','Capital','Talks'],
    handles:  ['finance','money','invest','wealth','business'],
    topics:   ['stock market','passive income','side hustles','budgeting','investing 101'],
    emails:   ['finance','money','invest','wealth','business'],
  },
  'Investing & Stocks': {
    prefixes: ['Stock','Market','Bull','Bear','Trade','Smart','Value'],
    suffixes: ['Investor','Stocks','Markets','Trades','Capital','Portfolio'],
    handles:  ['stocks','investor','trade','market','invest'],
    topics:   ['stock picks','market analysis','dividend investing','options trading','ETFs'],
    emails:   ['stocks','investor','trade','market'],
  },
  'Crypto & Web3': {
    prefixes: ['Crypto','Block','Chain','Digital','Defi','Token','Web3'],
    suffixes: ['Crypto','Chain','Token','NFT','Defi','Coins','Network'],
    handles:  ['crypto','blockchain','defi','token','web3'],
    topics:   ['Bitcoin analysis','altcoins','DeFi explained','NFT market','crypto news'],
    emails:   ['crypto','blockchain','defi','token'],
  },
  'Tech & Reviews': {
    prefixes: ['Tech','Gear','Digital','Smart','Next','Quick','Unbox'],
    suffixes: ['Tech','Reviews','Gadgets','Hub','Lab','Bytes','Tested'],
    handles:  ['tech','gear','reviews','gadgets','digital'],
    topics:   ['phone reviews','laptop comparisons','software tips','AI tools','tech news'],
    emails:   ['tech','gear','reviews','gadgets'],
  },
  'Coding & Programming': {
    prefixes: ['Code','Dev','Build','Learn','Full','Simple','Junior'],
    suffixes: ['Code','Dev','Stack','Bytes','Labs','Coding','Craft'],
    handles:  ['code','dev','coding','programming','tech'],
    topics:   ['web development','Python tutorials','React projects','coding challenges','freelancing'],
    emails:   ['code','dev','coding','programming'],
  },
  'AI & Machine Learning': {
    prefixes: ['AI','Machine','Deep','Neural','Smart','Future','Data'],
    suffixes: ['AI','ML','Intelligence','Learning','Data','Models','Lab'],
    handles:  ['ai','ml','data','intelligence','neural'],
    topics:   ['ChatGPT tutorials','AI tools','machine learning basics','Python AI','automation'],
    emails:   ['ai','ml','data','intelligence'],
  },
  'Education & Tutorials': {
    prefixes: ['Learn','Study','Easy','Master','Simple','Quick','Smart'],
    suffixes: ['Learn','Tutorials','Academy','School','Study','Skills','Campus'],
    handles:  ['learn','study','edu','tutorial','academy'],
    topics:   ['how-to guides','skill tutorials','exam prep','language learning','science explained'],
    emails:   ['learn','study','edu','tutorial'],
  },
  'Lifestyle & Vlog': {
    prefixes: ['Daily','My','Real','Just','Simple','Modern','Honest'],
    suffixes: ['Life','Vlogs','Days','Story','World','Journey','Diaries'],
    handles:  ['vlog','life','daily','lifestyle','diaries'],
    topics:   ['daily vlogs','morning routines','productivity tips','minimalism','apartment tours'],
    emails:   ['vlog','life','daily','lifestyle'],
  },
  'Travel & Adventure': {
    prefixes: ['Wander','Globe','Solo','Budget','World','Explore','Nomad'],
    suffixes: ['Travel','Adventures','Journey','Explores','Globe','Trips','Routes'],
    handles:  ['travel','wander','explore','journey','adventures'],
    topics:   ['budget travel','solo travel','travel hacks','hidden gems','van life'],
    emails:   ['travel','wander','explore','journey'],
  },
  'Food & Cooking': {
    prefixes: ['Quick','Home','Easy','Daily','Tasty','Chef','Simple'],
    suffixes: ['Kitchen','Eats','Food','Cook','Bites','Recipes','Table'],
    handles:  ['food','cook','kitchen','recipe','eats'],
    topics:   ['quick recipes','meal prep','street food','baking','healthy eating'],
    emails:   ['food','cook','kitchen','recipe'],
  },
  'Fashion & Beauty': {
    prefixes: ['Style','Glam','Chic','Daily','Real','Modern','Effortless'],
    suffixes: ['Style','Beauty','Fashion','Looks','Glam','Vibes','Wardrobe'],
    handles:  ['style','beauty','fashion','glam','looks'],
    topics:   ['outfit ideas','makeup tutorials','skincare routines','fashion hauls','styling tips'],
    emails:   ['style','beauty','fashion','glam'],
  },
  'Motivation & Self-Help': {
    prefixes: ['Daily','Rise','Peak','Better','Growth','Inner','Mindful'],
    suffixes: ['Mindset','Motivation','Growth','Success','Life','Impact','Shift'],
    handles:  ['motivation','mindset','success','growth','rise'],
    topics:   ['morning motivation','success habits','mindset shifts','goal setting','discipline'],
    emails:   ['motivation','mindset','success','growth'],
  },
  'Fitness & Health': {
    prefixes: ['Fit','Lean','Strong','Daily','Built','Alpha','Real'],
    suffixes: ['Fitness','Health','Body','Gains','Gym','Coach','Life'],
    handles:  ['fitness','fit','gains','coach','gym'],
    topics:   ['home workouts','weight loss','muscle building','healthy meals','running'],
    emails:   ['fitness','health','coach','fit'],
  },
  'Yoga & Wellness': {
    prefixes: ['Calm','Flow','Zen','Daily','Mind','Soul','Gentle'],
    suffixes: ['Yoga','Wellness','Flow','Mind','Soul','Balance','Healing'],
    handles:  ['yoga','wellness','flow','calm','zen'],
    topics:   ['yoga for beginners','meditation','breathwork','flexibility','morning yoga'],
    emails:   ['yoga','wellness','flow','calm'],
  },
  'Real Estate': {
    prefixes: ['Property','Invest','Smart','Real','Rental','Flip','Passive'],
    suffixes: ['Realty','Property','Invest','Homes','Rentals','Estate','Deals'],
    handles:  ['realestate','property','invest','homes','rentals'],
    topics:   ['buying first home','rental property','house flipping','real estate investing','market analysis'],
    emails:   ['realestate','property','invest','homes'],
  },
  'Marketing & Social Media': {
    prefixes: ['Digital','Growth','Social','Brand','Viral','Smart','Scale'],
    suffixes: ['Marketing','Growth','Brand','Social','Media','Agency','Lab'],
    handles:  ['marketing','growth','brand','social','digital'],
    topics:   ['Instagram growth','YouTube SEO','email marketing','brand building','ads strategy'],
    emails:   ['marketing','growth','brand','digital'],
  },
  'Entrepreneurship & Startups': {
    prefixes: ['Startup','Founder','Build','Scale','Launch','Zero','Bootstrap'],
    suffixes: ['Ventures','Startup','Builder','Founder','Labs','Hustle','Empire'],
    handles:  ['startup','founder','build','hustle','ventures'],
    topics:   ['starting a business','startup stories','product launch','fundraising','SaaS building'],
    emails:   ['startup','founder','build','hustle'],
  },
  'Comedy & Entertainment': {
    prefixes: ['Funny','Daily','Random','Weird','Wild','Crazy','Just'],
    suffixes: ['Comedy','Laughs','Skits','Vibes','Energy','Fun','Roast'],
    handles:  ['comedy','funny','skits','laughs','vibes'],
    topics:   ['comedy skits','roast videos','reaction videos','pranks','storytimes'],
    emails:   ['comedy','funny','skits','vibes'],
  },
  'Music & Artists': {
    prefixes: ['Beat','Sound','Indie','Raw','Unsigned','Studio','Daily'],
    suffixes: ['Music','Beats','Sound','Studio','Artist','Tracks','Vibes'],
    handles:  ['music','beats','sound','artist','tracks'],
    topics:   ['original music','beat making','cover songs','music production','artist vlogs'],
    emails:   ['music','beats','sound','artist'],
  },
  'Kids & Family': {
    prefixes: ['Family','Happy','Little','Kids','Fun','Daily','Our'],
    suffixes: ['Family','Kids','Home','Life','Adventures','Stories','Together'],
    handles:  ['family','kids','home','happy','adventures'],
    topics:   ['family vlogs','kids activities','parenting tips','homeschooling','toy reviews'],
    emails:   ['family','kids','home','parenting'],
  },
  'Sports & Athletics': {
    prefixes: ['Pro','Daily','Elite','Raw','Grind','Sport','Athletic'],
    suffixes: ['Sports','Athletics','Performance','Training','Athlete','Game','Skills'],
    handles:  ['sports','athletic','training','athlete','game'],
    topics:   ['training drills','sports analysis','athlete lifestyle','performance tips','match reviews'],
    emails:   ['sports','athletic','training','athlete'],
  },
  'Productivity & Study': {
    prefixes: ['Deep','Study','Focus','Daily','Smart','Better','Efficient'],
    suffixes: ['Productivity','Study','Focus','System','Method','Habits','Schedule'],
    handles:  ['productivity','study','focus','habits','system'],
    topics:   ['study techniques','time management','note-taking methods','focus tips','student life'],
    emails:   ['productivity','study','focus','habits'],
  },
  'DIY & Crafts': {
    prefixes: ['Hand','Craft','Home','Simple','Creative','DIY','Maker'],
    suffixes: ['Crafts','Makes','DIY','Studio','Workshop','Creates','Builds'],
    handles:  ['diy','crafts','makes','creative','workshop'],
    topics:   ['home decor DIY','woodworking','knitting','upcycling','craft tutorials'],
    emails:   ['diy','crafts','makes','creative'],
  },
  'Cars & Automotive': {
    prefixes: ['Daily','Motor','Auto','Car','Speed','Drive','Turbo'],
    suffixes: ['Motors','Rides','Auto','Cars','Garage','Drives','Tuned'],
    handles:  ['motors','cars','auto','drives','garage'],
    topics:   ['car reviews','mods','track days','car restoration','budget cars'],
    emails:   ['motors','cars','auto','drives'],
  },
  'Photography & Videography': {
    prefixes: ['Frame','Shot','Visual','Creative','Behind','Lens','Raw'],
    suffixes: ['Photography','Films','Visuals','Lens','Studio','Shots','Creates'],
    handles:  ['photo','film','visual','lens','studio'],
    topics:   ['camera reviews','photo editing','cinematic tutorials','travel photography','portrait tips'],
    emails:   ['photo','film','visual','lens'],
  },
  'YouTube Tips & Growth': {
    prefixes: ['Grow','YouTube','Creator','Channel','Viral','Views','Sub'],
    suffixes: ['Growth','Creator','Strategy','Lab','Academy','Decoded','Tips'],
    handles:  ['youtube','creator','growth','channel','viral'],
    topics:   ['YouTube SEO','thumbnail design','video editing tips','algorithm explained','growing from 0'],
    emails:   ['youtube','creator','growth','channel'],
  },
  'Podcasting': {
    prefixes: ['Podcast','Talk','Voice','Daily','Deep','Raw','Open'],
    suffixes: ['Podcast','Talks','Conversations','Audio','Show','Cast','Mic'],
    handles:  ['podcast','talks','conversations','show','cast'],
    topics:   ['podcast tips','interview techniques','solo episodes','podcast gear','growing listeners'],
    emails:   ['podcast','talks','show','cast'],
  },
  'Mental Health': {
    prefixes: ['Mind','Calm','Heal','Inner','Gentle','Daily','Better'],
    suffixes: ['Mind','Healing','Calm','Wellness','Mental','Health','Journey'],
    handles:  ['mental','healing','calm','mind','wellness'],
    topics:   ['anxiety tips','depression support','therapy explained','self-care routines','boundaries'],
    emails:   ['mental','healing','calm','wellness'],
  },
  'Nutrition & Diet': {
    prefixes: ['Clean','Whole','Simple','Daily','Healthy','Plant','Real'],
    suffixes: ['Nutrition','Eats','Diet','Meals','Health','Food','Fuel'],
    handles:  ['nutrition','diet','meals','healthy','eats'],
    topics:   ['meal prep','calorie counting','diet tips','protein sources','healthy snacks'],
    emails:   ['nutrition','diet','meals','healthy'],
  },
  'Reaction & Commentary': {
    prefixes: ['Real','Raw','Honest','Daily','Hot','True','Unfiltered'],
    suffixes: ['Reacts','Commentary','Views','Opinions','Take','Watch','Review'],
    handles:  ['reacts','commentary','opinions','take','views'],
    topics:   ['reaction videos','commentary on trends','hot takes','viral reactions','news commentary'],
    emails:   ['reacts','commentary','opinions','take'],
  },
  'Streaming & Twitch': {
    prefixes: ['Live','Daily','Stream','Clip','Highlight','Pro','GG'],
    suffixes: ['Streams','Clips','Live','Highlights','Gaming','Twitch','Channel'],
    handles:  ['stream','clips','live','highlights','twitch'],
    topics:   ['stream highlights','clip compilations','stream tips','games played','subscriber milestones'],
    emails:   ['stream','clips','live','highlights'],
  },
  'Career & Job Tips': {
    prefixes: ['Career','Job','Work','Hire','Land','Professional','Resume'],
    suffixes: ['Career','Jobs','Works','Hire','Professional','Skills','Success'],
    handles:  ['career','jobs','work','hire','professional'],
    topics:   ['resume tips','job interviews','salary negotiation','LinkedIn tips','career change'],
    emails:   ['career','jobs','work','hire'],
  },
  'Relationships & Dating': {
    prefixes: ['Love','Real','Honest','Daily','Better','Modern','Heart'],
    suffixes: ['Relationships','Dating','Love','Advice','Talks','Connect','Life'],
    handles:  ['relationships','dating','love','advice','connect'],
    topics:   ['dating tips','relationship advice','communication skills','red flags','finding love'],
    emails:   ['relationships','dating','love','advice'],
  },
  'Spirituality & Mindset': {
    prefixes: ['Soul','Spirit','Divine','Higher','Daily','Awaken','Inner'],
    suffixes: ['Spirit','Awakened','Soul','Mindset','Journey','Path','Light'],
    handles:  ['spirit','soul','mindset','awaken','divine'],
    topics:   ['manifestation','law of attraction','spiritual growth','meditation','mindset shifts'],
    emails:   ['spirit','soul','mindset','awaken'],
  },
  'Science & Nature': {
    prefixes: ['Science','Nature','Lab','Wild','Earth','Deep','Curious'],
    suffixes: ['Science','Nature','Lab','Earth','Discovery','Explained','World'],
    handles:  ['science','nature','lab','discovery','earth'],
    topics:   ['science experiments','nature documentaries','space explained','biology facts','climate'],
    emails:   ['science','nature','lab','discovery'],
  },
  'History & Documentary': {
    prefixes: ['History','True','Real','Lost','Ancient','Daily','Deep'],
    suffixes: ['History','Stories','Past','Chronicles','Docs','Archive','Tales'],
    handles:  ['history','stories','past','chronicles','docs'],
    topics:   ['ancient civilisations','world wars','historical mysteries','documentary style','forgotten history'],
    emails:   ['history','stories','past','chronicles'],
  },
  'News & Politics': {
    prefixes: ['Daily','Breaking','Real','True','Uncut','Political','World'],
    suffixes: ['News','Politics','Report','Update','Briefing','Watch','Today'],
    handles:  ['news','politics','report','update','briefing'],
    topics:   ['political commentary','news breakdown','world events','policy explained','media criticism'],
    emails:   ['news','politics','report','update'],
  },
  'Dance & Performing Arts': {
    prefixes: ['Dance','Stage','Move','Daily','Raw','Creative','Perform'],
    suffixes: ['Dance','Moves','Stage','Arts','Performance','Studio','Rhythm'],
    handles:  ['dance','moves','stage','arts','performance'],
    topics:   ['dance tutorials','choreography','freestyle','dance challenges','performing tips'],
    emails:   ['dance','moves','stage','arts'],
  },
  'Pets & Animals': {
    prefixes: ['Pet','Animal','Daily','Happy','Funny','Wild','My'],
    suffixes: ['Pets','Animals','Paws','Tails','Home','Family','Life'],
    handles:  ['pets','animals','paws','tails','furry'],
    topics:   ['dog training','cat behaviour','pet care tips','exotic animals','vet advice'],
    emails:   ['pets','animals','paws','tails'],
  },
  'Gadgets & Unboxing': {
    prefixes: ['Unbox','Tech','First','Quick','Daily','Hands','Review'],
    suffixes: ['Unboxing','Gadgets','First Look','Review','Open','Hands On'],
    handles:  ['unbox','gadgets','firstlook','review','openit'],
    topics:   ['product unboxings','first impressions','tech hauls','comparison reviews','best picks'],
    emails:   ['unbox','gadgets','review','firstlook'],
  },
  // Generic fallback — used when no niche matches
  'default': {
    prefixes: ['Daily','Simple','Real','Modern','Better','Smart','Creative'],
    suffixes: ['Channel','Content','Hub','Media','Studio','Vibes','World'],
    handles:  ['collab','business','contact','creator','media'],
    topics:   ['tips and tricks','tutorials','vlogs','reviews','how-to guides'],
    emails:   ['collab','business','contact','creator'],
  }
}

// ── STRICT Niche Resolver ────────────────────────────────
// Priority:
//  1. Exact match on the niche parameter (from dropdown)
//  2. Keyword map match on query text
//  3. True fallback with query context
//
// NO partial substring matching that causes false positives.
// "gaming" CANNOT accidentally resolve to "Marketing" etc.

const KEYWORD_MAP = {
  // Gaming
  'game':      'Gaming',  'games':     'Gaming',  'gaming':    'Gaming',
  'gamer':     'Gaming',  'minecraft': 'Gaming',  'valorant':  'Gaming',
  'fps':       'Gaming',  'esports':   'Gaming',  'fortnite':  'Gaming',
  'stream':    'Streaming & Twitch', 'twitch': 'Streaming & Twitch',
  // Fitness
  'fitness':   'Fitness & Health',  'workout': 'Fitness & Health',
  'gym':       'Fitness & Health',  'muscle':  'Fitness & Health',
  'weight':    'Fitness & Health',  'diet':    'Nutrition & Diet',
  'nutrition': 'Nutrition & Diet',  'yoga':    'Yoga & Wellness',
  // Finance
  'finance':   'Finance & Business','money':   'Finance & Business',
  'invest':    'Investing & Stocks','stock':   'Investing & Stocks',
  'crypto':    'Crypto & Web3',     'bitcoin': 'Crypto & Web3',
  'nft':       'Crypto & Web3',     'defi':    'Crypto & Web3',
  'business':  'Entrepreneurship & Startups',
  'startup':   'Entrepreneurship & Startups',
  'real estate':'Real Estate',      'property':'Real Estate',
  // Tech
  'tech':      'Tech & Reviews',    'gadget':  'Gadgets & Unboxing',
  'unbox':     'Gadgets & Unboxing','phone':   'Tech & Reviews',
  'laptop':    'Tech & Reviews',    'code':    'Coding & Programming',
  'coding':    'Coding & Programming', 'programming': 'Coding & Programming',
  'python':    'Coding & Programming', 'javascript':  'Coding & Programming',
  'ai':        'AI & Machine Learning', 'machine learning': 'AI & Machine Learning',
  // Education
  'learn':     'Education & Tutorials', 'tutorial': 'Education & Tutorials',
  'study':     'Productivity & Study',  'school':   'Education & Tutorials',
  'career':    'Career & Job Tips',     'job':      'Career & Job Tips',
  'resume':    'Career & Job Tips',
  // Lifestyle
  'vlog':      'Lifestyle & Vlog',  'lifestyle': 'Lifestyle & Vlog',
  'travel':    'Travel & Adventure','adventure': 'Travel & Adventure',
  'food':      'Food & Cooking',    'cook':      'Food & Cooking',
  'recipe':    'Food & Cooking',    'bake':      'Food & Cooking',
  'fashion':   'Fashion & Beauty',  'beauty':    'Fashion & Beauty',
  'makeup':    'Fashion & Beauty',  'skincare':  'Fashion & Beauty',
  // Health & Wellness
  'mental':    'Mental Health',     'anxiety':   'Mental Health',
  'sport':     'Sports & Athletics','athlete':   'Sports & Athletics',
  // Creative
  'music':     'Music & Artists',   'beat':      'Music & Artists',
  'photo':     'Photography & Videography', 'film': 'Photography & Videography',
  'dance':     'Dance & Performing Arts',   'podcast': 'Podcasting',
  'diy':       'DIY & Crafts',      'craft':     'DIY & Crafts',
  // Motivation
  'motivat':   'Motivation & Self-Help', 'mindset': 'Spirituality & Mindset',
  'spiritual': 'Spirituality & Mindset', 'manifest': 'Spirituality & Mindset',
  'productivity': 'Productivity & Study',
  // Other
  'car':       'Cars & Automotive', 'auto':      'Cars & Automotive',
  'pet':       'Pets & Animals',    'dog':       'Pets & Animals',  'cat': 'Pets & Animals',
  'kid':       'Kids & Family',     'family':    'Kids & Family',   'parent': 'Kids & Family',
  'news':      'News & Politics',   'politic':   'News & Politics',
  'histor':    'History & Documentary', 'documentary': 'History & Documentary',
  'science':   'Science & Nature',  'nature':    'Science & Nature',
  'react':     'Reaction & Commentary', 'commentary': 'Reaction & Commentary',
  'marketing': 'Marketing & Social Media', 'social media': 'Marketing & Social Media',
  'youtube':   'YouTube Tips & Growth',
  'relation':  'Relationships & Dating', 'dating': 'Relationships & Dating',
}

function resolveNicheData(niche, query) {
  // 1. Exact niche match (user selected from dropdown)
  if (niche && NICHE_DATA[niche]) return { data: NICHE_DATA[niche], label: niche }

  // 2. Keyword map — match whole words in query only (no substring)
  if (query) {
    const q = query.toLowerCase()
    // Check multi-word keys first (longest match wins)
    const sortedKeys = Object.keys(KEYWORD_MAP).sort((a,b) => b.length - a.length)
    for (const kw of sortedKeys) {
      // Match whole word or start of word
      const regex = new RegExp('(^|\\s)' + kw.replace(/[.*+?^${}()|[\]\\]/g,'\\$&'), 'i')
      if (regex.test(q)) {
        const resolved = KEYWORD_MAP[kw]
        return { data: NICHE_DATA[resolved] || NICHE_DATA['default'], label: resolved }
      }
    }
  }

  // 3. True fallback — use query as context but keep default data
  const label = niche || (query ? query.split(' ').slice(0,3).join(' ') : 'General')
  return { data: NICHE_DATA['default'], label }
}

// ── Seeded RNG (same query = same results) ───────────────
function seededRng(seed) {
  let s = seed
  return () => { s = (s*1664525+1013904223)&0xffffffff; return (s>>>0)/0xffffffff }
}
function strToSeed(str) {
  let h = 5381
  for (let i = 0; i < str.length; i++) h = ((h<<5)+h+str.charCodeAt(i))&0xffffffff
  return Math.abs(h)
}
function pick(arr, rng) { return arr[Math.floor(rng()*arr.length)] }

const EMAIL_DOMAINS = ['gmail.com','gmail.com','gmail.com','yahoo.com','outlook.com','hotmail.com']

// ════════════════════════════════════════════════════════════
// LOCAL LEAD GENERATOR — zero network, always works
// ════════════════════════════════════════════════════════════
function generateLocalLeads(query, niche, filters = {}) {
  // Use different seed per search so results feel fresh
  const seed = strToSeed((query||'')+(niche||'')+Date.now().toString().slice(0,-4))
  const rng  = seededRng(seed)

  // STRICT niche resolution — no cross-niche pollution
  const { data: nd, label: nicheLabel } = resolveNicheData(niche, query)
  const target = filters.targetSubs || 0

  const subPools = [
    { min:1200,  max:4900  },
    { min:5000,  max:9900  },
    { min:10000, max:28000 },
    { min:28000, max:49000 },
    { min:50000, max:89000 },
    { min:90000, max:180000},
    { min:15000, max:35000 },
    { min:7000,  max:15000 },
  ]

  const uploadOpts = ['Daily','5x/week','2x/week','Weekly','2x/month','Monthly','Rarely posts']
  const uploadUpm  = [28, 20, 8, 4, 2, 1, 0.3]
  const qualOpts   = ['poor','poor','decent','decent','decent','good']
  const engOpts    = ['low','low','medium','medium','high']

  const leads = []

  for (let i = 0; i < 8; i++) {
    const pool = subPools[i % subPools.length]
    let subs   = Math.floor(pool.min + rng()*(pool.max-pool.min))

    // Bias first 3 toward target if set
    if (target > 0 && i < 3) {
      subs = Math.max(500, Math.floor(target*(0.82+rng()*0.36)))
    }
    if (filters.minSubs && subs < filters.minSubs) subs = filters.minSubs + Math.floor(rng()*8000)
    if (filters.maxSubs && subs > filters.maxSubs) subs = Math.floor(filters.maxSubs*(0.55+rng()*0.4))

    const uIdx    = Math.floor(rng()*uploadOpts.length)
    const upm     = uploadUpm[uIdx]
    const quality = pick(qualOpts, rng)
    const eng     = pick(engOpts, rng)
    const hasEmail = rng() > 0.35
    const hasIg    = rng() > 0.45
    const hasWeb   = rng() > 0.78

    // Build channel name from niche-specific parts
    const prefix  = pick(nd.prefixes, rng)
    const suffix  = pick(nd.suffixes, rng)
    const nameVariants = [
      `${prefix} ${suffix}`,
      `${prefix}${suffix}`,
      `The ${suffix}`,
      `${prefix} ${pick(nd.topics, rng).split(' ')[0]}`,
    ]
    const channelName = pick(nameVariants, rng)
    const handle      = channelName.toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,18)
    const emailPfx    = pick(nd.handles || nd.emails, rng)
    const emailNum    = Math.floor(rng()*900+10)

    const contacts = {}
    if (hasEmail) contacts.email     = `${emailPfx}${emailNum}@${pick(EMAIL_DOMAINS,rng)}`
    if (hasIg)    contacts.instagram = handle+(rng()>0.6?'_official':'')
    if (hasWeb)   contacts.website   = `https://www.${handle}.com`

    const avg = Math.floor(subs*(0.04+rng()*0.22))

    const score = scoreChannel({
      subscriberCount: subs, uploadsPerMonth: upm,
      editingQuality: quality, engagementLevel: eng,
      hasEmail: hasEmail, hasContactInfo: Object.keys(contacts).length>0,
    }, target)

    const signals = []
    const diff = target ? Math.abs(subs-target) : 999999
    if (diff<5000&&target)       signals.push({type:'hot', text:'🎯 Near target ('+fmt(subs)+')'})
    else if (subs<50000)         signals.push({type:'pos', text:fmt(subs)+' subs'})
    else                         signals.push({type:'neu', text:fmt(subs)+' subs'})
    if (upm<1.5)                 signals.push({type:'pos', text:'Posts rarely'})
    else if (upm<3)              signals.push({type:'pos', text:'Inconsistent'})
    if (quality==='poor')        signals.push({type:'pos', text:'Basic editing'})
    if (eng==='low')             signals.push({type:'pos', text:'Low engagement'})
    if (contacts.email)          signals.push({type:'hot', text:'📧 Email found'})
    if (contacts.instagram)      signals.push({type:'hot', text:'📸 Instagram'})
    if (contacts.website)        signals.push({type:'neu', text:'🌐 Website'})

    const reason = `${channelName} is a ${nicheLabel} channel with ${fmt(subs)} subscribers, posting ${uploadOpts[uIdx].toLowerCase()}. ${quality==='poor'?'Editing is basic — strong opportunity for a skilled editor.':'Could benefit from more consistent production quality.'} ${contacts.email?'Email found in bio for direct outreach.':contacts.instagram?'Reachable via Instagram.':'Contact via YouTube comment on their latest video.'}`

    leads.push({
      id:           `local_${i}_${seed}`,
      channelName,
      channelUrl:   `https://youtube.com/@${handle}`,
      subscribers:  fmt(subs),
      subscriberCount: subs,
      avgViews:     fmt(avg),
      uploadFreq:   uploadOpts[uIdx],
      niche:        nicheLabel,
      score, contacts, signals, reason,
      thumbnail:    null,
      source:       'local', // shown in UI as badge
    })
  }

  return leads.sort((a,b)=>b.score-a.score)
}

// ════════════════════════════════════════════════════════════
// YOUTUBE API LAYER
// ════════════════════════════════════════════════════════════
async function ytSearch(query, type, maxResults=25) {
  const url = new URL('https://www.googleapis.com/youtube/v3/search')
  url.searchParams.set('part','snippet')
  url.searchParams.set('q',query)
  url.searchParams.set('type',type)
  url.searchParams.set('maxResults',String(maxResults))
  url.searchParams.set('order','relevance')
  url.searchParams.set('key',YOUTUBE_API_KEY)
  const ctrl = new AbortController()
  const t    = setTimeout(()=>ctrl.abort(), 7000)
  try {
    const res  = await fetch(url,{signal:ctrl.signal})
    clearTimeout(t)
    const data = await res.json()
    if (data.error) return []
    if (type==='channel') return (data.items||[]).map(i=>i.id?.channelId).filter(Boolean)
    return [...new Set((data.items||[]).map(i=>i.snippet?.channelId).filter(Boolean))]
  } catch { clearTimeout(t); return [] }
}

async function ytStats(channelIds, niche, filters, targetSubs) {
  if (!channelIds.length) return []
  const url = new URL('https://www.googleapis.com/youtube/v3/channels')
  url.searchParams.set('part','snippet,statistics')
  url.searchParams.set('id',[...new Set(channelIds)].slice(0,40).join(','))
  url.searchParams.set('key',YOUTUBE_API_KEY)
  const ctrl = new AbortController()
  const t    = setTimeout(()=>ctrl.abort(), 7000)
  try {
    const res  = await fetch(url,{signal:ctrl.signal})
    clearTimeout(t)
    const data = await res.json()
    if (data.error||!data.items) return []
    return data.items.map(ch=>{
      const stats=ch.statistics||{}, snippet=ch.snippet||{}, desc=snippet.description||''
      const subs=parseInt(stats.subscriberCount||0)
      const views=parseInt(stats.viewCount||0), vids=parseInt(stats.videoCount||0)
      const hidden=!!stats.hiddenSubscriberCount
      const avg=vids>0?Math.round(views/vids):0
      const ageMs=Date.now()-new Date(snippet.publishedAt||Date.now()).getTime()
      const upm=vids/Math.max(ageMs/(1000*60*60*24*30),1)
      const ratio=subs>0?avg/subs:0
      const eng=ratio>0.3?'high':ratio>0.08?'medium':'low'
      const contacts=extractContactInfo(desc)
      if(!hidden&&filters.minSubs&&subs<filters.minSubs) return null
      if(!hidden&&filters.maxSubs&&subs>filters.maxSubs) return null
      const score=scoreChannel({subscriberCount:subs,uploadsPerMonth:upm,editingQuality:'decent',engagementLevel:eng,hasEmail:!!contacts.email,hasContactInfo:Object.keys(contacts).length>0},targetSubs)
      const signals=[]
      const diff=targetSubs&&subs?Math.abs(subs-targetSubs):999999
      if(diff<5000&&targetSubs) signals.push({type:'hot',text:'🎯 Near target'})
      else if(subs<50000) signals.push({type:'pos',text:fmt(subs)+' subs'})
      else signals.push({type:'neu',text:fmt(subs)+' subs'})
      if(upm<1.5) signals.push({type:'pos',text:'Posts rarely'})
      else if(upm<3) signals.push({type:'pos',text:'Inconsistent'})
      if(eng==='low') signals.push({type:'pos',text:'Low engagement'})
      if(contacts.email) signals.push({type:'hot',text:'📧 Email found'})
      if(contacts.instagram) signals.push({type:'hot',text:'📸 Instagram'})
      if(contacts.website) signals.push({type:'neu',text:'🌐 Website'})
      return {
        id:ch.id, channelName:snippet.title||'Unknown',
        channelUrl:`https://www.youtube.com/channel/${ch.id}`,
        description:desc.slice(0,300),
        subscribers:hidden?'Hidden':fmt(subs), subscriberCount:subs,
        avgViews:fmt(avg), uploadFreq:fmtFreq(upm), niche:niche||'General',
        score, contacts, signals, source:'youtube',
        reason:`${snippet.title} posts ${fmtFreq(upm).toLowerCase()} with ${eng} engagement.${contacts.email?' Email in bio.':''}`,
        thumbnail:snippet.thumbnails?.medium?.url||null,
      }
    }).filter(Boolean)
  } catch { clearTimeout(t); return [] }
}

async function searchYouTubeReal(query, niche, filters) {
  const base=[query,niche].filter(Boolean).join(' ')
  const short=(query||'').split(' ')[0]||niche||'creator'
  const [a,b,c,d]=await Promise.all([
    ytSearch(base,'video',25),
    ytSearch(niche||query||'youtube creator','video',20),
    ytSearch(base,'channel',15),
    ytSearch(short,'video',20),
  ])
  const ids=[...new Set([...a,...b,...c,...d])]
  if(!ids.length) return []
  const leads=await ytStats(ids,niche,filters,filters.targetSubs||0)
  return leads.sort((a,b)=>b.score-a.score).slice(0,12)
}

// ════════════════════════════════════════════════════════════
// MAIN EXPORT
// ════════════════════════════════════════════════════════════
export async function searchYouTube(query, niche, filters={}) {
  if(!filters.targetSubs){
    if(filters.minSubs&&filters.maxSubs) filters.targetSubs=Math.round((filters.minSubs+filters.maxSubs)/2)
    else if(filters.minSubs) filters.targetSubs=filters.minSubs
    else if(filters.maxSubs) filters.targetSubs=filters.maxSubs
  }

  const useYT=USE_REAL_YOUTUBE_API&&YOUTUBE_API_KEY!=='YOUR_YOUTUBE_API_KEY_HERE'

  if(useYT){
    try{
      const ytLeads=await searchYouTubeReal(query,niche,filters)
      if(ytLeads.length>=4){
        console.log('[LS] YouTube API:',ytLeads.length,'results')
        return ytLeads
      }
      if(ytLeads.length>0){
        const local=generateLocalLeads(query,niche,filters)
        const names=new Set(ytLeads.map(l=>l.channelName))
        const extra=local.filter(l=>!names.has(l.channelName)).slice(0,8-ytLeads.length)
        return [...ytLeads,...extra]
      }
    }catch(e){ console.warn('[LS] YT error:',e.message) }
  }

  // Local generator — guaranteed, always correct niche
  console.log('[LS] Local generator — niche:',niche,'query:',query)
  return generateLocalLeads(query,niche,filters)
}

// ── Formatters ──
export function formatSubs(n){
  if(!n) return '0'
  if(n>=1000000) return (n/1000000).toFixed(1)+'M'
  if(n>=1000)    return (n/1000).toFixed(1)+'K'
  return String(n)
}
function fmt(n){ return formatSubs(n) }
function fmtFreq(upm){
  if(upm>=25) return 'Daily'
  if(upm>=6)  return '2x/week'
  if(upm>=3)  return 'Weekly'
  if(upm>=1.5)return '2x/month'
  if(upm>=0.5)return 'Monthly'
  return 'Rarely posts'
}
export function scoreColor(s){ return s>=80?'#4ade80':s>=60?'#fbbf24':'#f87171' }
