// src/utils/pitchWriter.js
// ════════════════════════════════════════════════════════════
// LOCAL PITCH WRITER — zero API calls, zero CORS issues
//
// WHY LOCAL:
//   Anthropic API cannot be called from a browser app due to
//   CORS policy. This local writer uses smart templates with
//   channel-specific variables to produce personalised pitches
//   that feel human, not generic.
// ════════════════════════════════════════════════════════════

// Opening lines — channel-specific observations
const OPENERS = {
  'Gaming': [
    `I've been watching {channel}'s content and noticed your gameplay clips are great but the editing could really make them pop with tighter cuts and sound effects.`,
    `Your {channel} videos have solid gameplay — the kind of content that could easily hit 10x more views with faster pacing and reaction cam overlays.`,
    `I checked out {channel} and saw you're posting {freq} — your gaming content has real potential but could use sharper transitions and motion graphics.`,
  ],
  'Fitness & Health': [
    `I came across {channel} and your workout content is genuinely helpful, but the editing style is quite plain which might be holding back your growth.`,
    `Your {channel} fitness videos have good information but basic jump cuts — a more dynamic edit could easily double your watch time.`,
    `Noticed {channel} posts {freq} and your content is solid, but better text overlays and energy-building edits could take it to the next level.`,
  ],
  'Finance & Business': [
    `I've been going through {channel}'s videos and the financial advice is good — but dry talking-head edits might be limiting your audience growth.`,
    `Your {channel} content covers important topics but lacks the visual storytelling that makes finance channels like Graham Stephan blow up.`,
    `Checked out {channel} — your insights are valuable but better B-roll, data animations, and tighter pacing would make people share your videos more.`,
  ],
  'Education & Tutorials': [
    `I watched a few {channel} tutorials and the knowledge is great, but a cleaner edit with better screen recordings and chapter markers would really help retention.`,
    `Your {channel} educational content is clearly researched but the production quality is holding it back from reaching more people who need this info.`,
    `Noticed {channel} posts {freq} — tutorial videos live and die by editing quality. Yours could use tighter cuts and better visual aids.`,
  ],
  'default': [
    `I've been going through {channel}'s videos and genuinely enjoy the content, but the editing quality is leaving views on the table.`,
    `Your {channel} channel has solid content but I noticed the editing could be sharper — which in my experience directly impacts subscriber retention.`,
    `I checked out {channel} and the value you're putting out is real, but the production quality doesn't do justice to your content. I can fix that.`,
  ]
}

// CTA lines
const CTAS = [
  `Can I send you a free sample edit of one of your recent videos? No strings attached — if you like it, we can talk about working together.`,
  `I'd love to do a free sample edit of your latest video so you can see exactly what I mean. Want me to send it over?`,
  `Let me prove it with a free edited version of one of your recent videos. Reply to this email if you're interested.`,
  `I'll edit one of your videos for free so you can see the difference. Just reply and I'll get started within 24 hours.`,
]

// Closing lines
const CLOSES = [
  `Looking forward to hearing from you.`,
  `Hope to connect soon.`,
  `Let me know what you think.`,
]

function pick(arr, seed) {
  return arr[seed % arr.length]
}

function hashStr(str) {
  let h = 0
  for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) & 0xffff
  return h
}

// ── Generate a pitch locally — no API needed ──
export function generatePitch(lead, founderName = 'Ansh Verma', founderInsta = '@frame._.craftt', founderEmail = 'royalpatel23622@gmail.com') {
  const seed    = hashStr(lead.channelName + lead.niche)
  const openers = OPENERS[lead.niche] || OPENERS['default']
  const opener  = pick(openers, seed)
    .replace('{channel}', lead.channelName)
    .replace('{freq}', lead.uploadFreq || 'regularly')

  const cta   = pick(CTAS,   seed + 1)
  const close = pick(CLOSES, seed + 2)

  const contactLine = lead.contacts?.email
    ? `You can reach me at ${founderEmail} or DM me on Instagram ${founderInsta}.`
    : `Feel free to DM me on Instagram ${founderInsta} or reply here.`

  const subInfo = lead.subscribers !== 'Hidden'
    ? `With ${lead.subscribers} subscribers`
    : `With your channel`

  const uploadNote = lead.uploadFreq && lead.uploadFreq !== 'Unknown'
    ? ` posting ${lead.uploadFreq}`
    : ''

  const pitch = `Hi ${lead.channelName} team,

${opener}

${subInfo}${uploadNote}, you're at the exact stage where production quality makes the biggest difference to growth. I've helped similar ${lead.niche} creators improve watch time, get more shares, and grow faster — purely through better editing.

${cta}

${contactLine}

${close}

${founderName}
Instagram: ${founderInsta}
Email: ${founderEmail}`

  return pitch.trim()
}

// ── Generate pitch variations — for regenerate button ──
export function generatePitchVariant(lead, variantIndex, founderName, founderInsta, founderEmail) {
  const niche     = lead.niche || 'default'
  const openers   = OPENERS[niche] || OPENERS['default']
  const opener    = openers[variantIndex % openers.length]
    .replace('{channel}', lead.channelName)
    .replace('{freq}', lead.uploadFreq || 'regularly')

  const cta   = CTAS[(variantIndex + 1) % CTAS.length]
  const close = CLOSES[variantIndex % CLOSES.length]
  const fn    = founderName  || 'Ansh Verma'
  const fi    = founderInsta || '@frame._.craftt'
  const fe    = founderEmail || 'royalpatel23622@gmail.com'

  return `Hi ${lead.channelName} team,

${opener}

Your audience clearly values ${lead.niche.toLowerCase()} content, and with some editing improvements — better pacing, graphics, and sound design — you could easily double your average view duration.

${cta}

DM me on Instagram ${fi} or email ${fe}.

${close}

${fn}
${fi} | ${fe}`.trim()
}
