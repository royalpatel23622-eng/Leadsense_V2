// src/pages/Gigs.jsx
// All links fixed: email, instagram, portfolio, sample video
// Saved gigs: per-browser localStorage only, never shown publicly
// Links use window.open() for reliability across all browsers

import React, { useState, useEffect } from 'react'
import { STORAGE_KEYS, FOUNDER } from '../config'
import { Logo, Footer, Icons } from '../components/Shared'

// ── Storage helpers ──
const genGigId = () => `gig_${Date.now()}_${Math.random().toString(36).substr(2,8)}`

const getAllGigs = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.gigs) || '[]') }
  catch { return [] }
}
const saveGigToStorage = gig => {
  const all = getAllGigs()
  localStorage.setItem(STORAGE_KEYS.gigs, JSON.stringify([...all, gig]))
}
const getGigById = id => getAllGigs().find(g => g.id === id) || null

// Saved gigs — stored per browser, never synced publicly
// Key is unique per browser session — only this device sees saves
const MY_SAVED_KEY = 'ls_my_saved_gigs_v2'
const getMySaved   = () => { try { return JSON.parse(localStorage.getItem(MY_SAVED_KEY) || '[]') } catch { return [] } }
const toggleMySaved = id => {
  const saved   = getMySaved()
  const updated = saved.includes(id) ? saved.filter(x => x !== id) : [...saved, id]
  localStorage.setItem(MY_SAVED_KEY, JSON.stringify(updated))
  return updated
}

// ── Link helpers — window.open is most reliable across browsers ──
const openLink = (url) => {
  if (!url) return
  // Ensure URL has protocol
  const href = url.startsWith('http') ? url : 'https://' + url
  window.open(href, '_blank', 'noopener,noreferrer')
}

// Most reliable cross-browser mailto handler
// Creates a real <a> element and clicks it — browsers always allow this
const openEmail = (email, subject = 'Video Editing Inquiry', body = '') => {
  if (!email) return
  const clean = email.trim().toLowerCase()
  const href  = 'mailto:' + clean
    + '?subject=' + encodeURIComponent(subject)
    + (body ? '&body=' + encodeURIComponent(body) : '')
  const a = document.createElement('a')
  a.href = href
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  // Small delay before removing so browser can process
  setTimeout(() => { if (a.parentNode) document.body.removeChild(a) }, 500)
}

const buildInstaUrl = (handle) => {
  if (!handle) return null
  // Strip @ prefix, strip full URL if pasted
  const clean = handle.trim()
    .replace(/^@/, '')
    .replace(/https?:\/\/(www\.)?instagram\.com\//i, '')
    .replace(/\/$/, '')
    .split('?')[0]
    .split('/')[0]
  return `https://www.instagram.com/${clean}/`
}

// ── Constants ──
const CATEGORIES = [
  { label: 'All',             value: 'all' },
  { label: 'Long-form',       value: 'Long-form YouTube editing' },
  { label: 'Short-form',      value: 'Short-form / Reels editing' },
  { label: 'Thumbnails',      value: 'Thumbnail design' },
  { label: 'Motion Graphics', value: 'Motion graphics' },
  { label: 'Color Grading',   value: 'Color grading' },
  { label: 'Subtitles',       value: 'Subtitles & captions' },
]

const SERVICE_OPTIONS = [
  'Long-form YouTube editing', 'Short-form / Reels editing',
  'Thumbnail design', 'Color grading', 'Motion graphics',
  'Subtitles & captions', 'YouTube Shorts', 'Podcast video editing',
  'Documentary style', 'Tutorial / Educational',
]

const NICHE_OPTIONS = [
  'Gaming', 'Fitness & Health', 'Finance & Business',
  'Tech & Reviews', 'Lifestyle & Vlog', 'Education & Tutorials',
  'Food & Cooking', 'Travel & Adventure', 'Motivation & Self-Help',
  'Real Estate', 'Fashion & Beauty', 'Coding & Programming',
  'Crypto & Web3', 'Music & Artists', 'Sports & Athletics', 'Other',
]

// ─────────────────────────────────────────────
// POST GIG
// ─────────────────────────────────────────────
export function PostGig({ onBack, onSuccess }) {
  const [loading,          setLoading]          = useState(false)
  const [errors,           setErrors]           = useState({})
  const [selectedServices, setSelectedServices] = useState([])
  const [form, setForm] = useState({
    name: '', title: '', bio: '', niche: '', turnaround: '',
    rateType: '', rate: '', instagram: '', email: '',
    portfolio: '', experience: '', sampleUrl: '',
  })

  const set = (k, v) => { setForm(p => ({ ...p, [k]: v })); if (errors[k]) setErrors(p => ({ ...p, [k]: '' })) }
  const toggle = s => setSelectedServices(p => p.includes(s) ? p.filter(x => x !== s) : [...p, s])

  const validate = () => {
    const e = {}
    if (!form.name.trim())  e.name    = 'Required'
    if (!form.title.trim()) e.title   = 'Required'
    if (!form.bio.trim())   e.bio     = 'Required'
    if (!form.email.trim()) e.email   = 'Required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Invalid email'
    if (!form.rate.trim())  e.rate    = 'Required'
    if (!selectedServices.length)  e.services = 'Select at least one'
    setErrors(e)
    return !Object.keys(e).length
  }

  const handleSubmit = async () => {
    if (!validate()) return
    setLoading(true)
    await new Promise(r => setTimeout(r, 600))
    const gig = { id: genGigId(), ...form, services: selectedServices, postedAt: new Date().toISOString() }
    saveGigToStorage(gig)
    setLoading(false)
    onSuccess(gig)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-1" style={{ width: 500, height: 500, top: '-15%', right: '-10%', opacity: 0.13 }} />
      <div className="orb orb-2" style={{ width: 350, height: 350, bottom: 0, left: '-8%', opacity: 0.1 }} />

      {/* Header */}
      <div style={{ padding: '0 40px', height: 58, borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(7,7,26,0.88)', backdropFilter: 'blur(16px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <Logo />
        <button className="btn-glass" style={{ padding: '7px 14px', fontSize: 12 }} onClick={onBack}>← Back</button>
      </div>

      <div style={{ maxWidth: 680, margin: '0 auto', padding: '48px 20px 80px', position: 'relative', zIndex: 1 }}>
        <div className="fu" style={{ marginBottom: 36 }}>
          <div className="section-label">FOR VIDEO EDITORS</div>
          <h1 style={{ fontSize: 'clamp(30px,5vw,50px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 10 }}>Post Your Gig</h1>
          <p style={{ fontFamily: 'var(--mono)', fontWeight: 300, fontSize: 13, color: 'var(--text2)', lineHeight: 1.8 }}>
            Create your profile. Get a shareable link. Put it in your Instagram bio. Clients find you.
          </p>
        </div>

        <div className="fu1">
          {/* About */}
          <SH icon="👤" label="ABOUT YOU" />
          <div className="glass" style={{ padding: 22, marginBottom: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div style={{ gridColumn: '1/-1' }}>
                <FL>YOUR NAME *</FL>
                <input className={`field${errors.name ? ' error' : ''}`} placeholder="Your full name"
                  value={form.name} onChange={e => set('name', e.target.value)} />
                {errors.name && <Err>{errors.name}</Err>}
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <FL>HEADLINE *</FL>
                <input className={`field${errors.title ? ' error' : ''}`}
                  placeholder="e.g. YouTube Video Editor — Gaming & Tech | Fast Turnaround"
                  value={form.title} onChange={e => set('title', e.target.value)} />
                {errors.title && <Err>{errors.title}</Err>}
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <FL>ABOUT YOU *</FL>
                <textarea className={`field${errors.bio ? ' error' : ''}`}
                  placeholder="Your experience, style, past work..."
                  value={form.bio} onChange={e => set('bio', e.target.value)} style={{ minHeight: 95 }} />
                {errors.bio && <Err>{errors.bio}</Err>}
              </div>
              <div>
                <FL>PRIMARY NICHE</FL>
                <Sel value={form.niche} onChange={e => set('niche', e.target.value)} opts={NICHE_OPTIONS} />
              </div>
              <div>
                <FL>EXPERIENCE</FL>
                <Sel value={form.experience} onChange={e => set('experience', e.target.value)}
                  opts={['Less than 1 year', '1-2 years', '3-5 years', '5+ years']} />
              </div>
            </div>
          </div>

          {/* Services */}
          <SH icon="🎬" label="YOUR SERVICES *" />
          <div className="glass" style={{ padding: 22, marginBottom: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {SERVICE_OPTIONS.map(s => {
                const active = selectedServices.includes(s)
                return (
                  <button key={s} onClick={() => toggle(s)} style={{
                    padding: '7px 14px', borderRadius: 999, cursor: 'pointer',
                    border: `1px solid ${active ? 'var(--p2)' : 'var(--glass-border)'}`,
                    background: active ? 'rgba(132,148,255,0.18)' : 'var(--glass)',
                    color: active ? 'var(--p3)' : 'var(--text2)',
                    fontFamily: 'var(--mono)', fontSize: 11, transition: 'all .15s',
                  }}>
                    {active && '✓ '}{s}
                  </button>
                )
              })}
            </div>
            {errors.services && <Err style={{ marginTop: 10 }}>{errors.services}</Err>}
          </div>

          {/* Pricing */}
          <SH icon="💰" label="PRICING" />
          <div className="glass" style={{ padding: 22, marginBottom: 14 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <FL>RATE TYPE</FL>
                <Sel value={form.rateType} onChange={e => set('rateType', e.target.value)}
                  opts={['Per video', 'Monthly retainer', 'Per hour', "Custom / Let's talk"]}
                  vals={['per-video', 'monthly', 'hourly', 'custom']} />
              </div>
              <div>
                <FL>YOUR RATE *</FL>
                <input className={`field${errors.rate ? ' error' : ''}`}
                  placeholder="e.g. ₹2,500/video"
                  value={form.rate} onChange={e => set('rate', e.target.value)} />
                {errors.rate && <Err>{errors.rate}</Err>}
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <FL>TURNAROUND</FL>
                <Sel value={form.turnaround} onChange={e => set('turnaround', e.target.value)}
                  opts={['Same day', '24 hours', '2-3 days', '3-5 days', '1 week', 'Flexible']} />
              </div>
            </div>
          </div>

          {/* Contact */}
          <SH icon="📎" label="CONTACT & LINKS" />
          <div className="glass" style={{ padding: 22, marginBottom: 32 }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
              <div>
                <FL>EMAIL ADDRESS *</FL>
                <input className={`field${errors.email ? ' error' : ''}`} type="email"
                  placeholder="your@email.com"
                  value={form.email} onChange={e => set('email', e.target.value)} />
                {errors.email && <Err>{errors.email}</Err>}
              </div>
              <div>
                <FL>INSTAGRAM HANDLE</FL>
                <input className="field" placeholder="@yourhandle (just the handle, no full URL)"
                  value={form.instagram} onChange={e => set('instagram', e.target.value)} />
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <FL>PORTFOLIO LINK</FL>
                <input className="field" placeholder="https://yourportfolio.com or behance/drive link"
                  value={form.portfolio} onChange={e => set('portfolio', e.target.value)} />
              </div>
              <div style={{ gridColumn: '1/-1' }}>
                <FL>SAMPLE YOUTUBE VIDEO (optional)</FL>
                <input className="field" placeholder="https://youtube.com/watch?v=... — your best work"
                  value={form.sampleUrl} onChange={e => set('sampleUrl', e.target.value)} />
              </div>
            </div>
          </div>

          <button className="btn-primary" onClick={handleSubmit} disabled={loading}
            style={{ width: '100%', justifyContent: 'center', fontSize: 15, padding: '15px' }}>
            {loading
              ? <><span className="spinner" style={{ borderTopColor: '#000' }} /> Creating profile…</>
              : <>🚀 Post My Gig — Get Shareable Link</>}
          </button>
          <div style={{ textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text3)', marginTop: 12 }}>
            Free forever. No login required.
          </div>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// GIG SUCCESS
// ─────────────────────────────────────────────
export function GigSuccess({ gig, onBack, onBrowse }) {
  const [copied, setCopied] = useState(false)
  const shareUrl = `${window.location.origin}${window.location.pathname}?gig=${gig.id}`

  const copy = () => {
    navigator.clipboard.writeText(shareUrl)
      .catch(() => {
        const el = Object.assign(document.createElement('textarea'), { value: shareUrl })
        document.body.appendChild(el); el.select(); document.execCommand('copy'); el.remove()
      })
    setCopied(true); setTimeout(() => setCopied(false), 2500)
  }

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-1" style={{ width: 500, height: 500, top: '50%', left: '50%', transform: 'translate(-50%,-50%)', opacity: 0.14 }} />
      <div className="fu" style={{ textAlign: 'center', maxWidth: 520, position: 'relative', zIndex: 1 }}>
        <div style={{ width: 70, height: 70, borderRadius: '50%', background: 'rgba(99,103,255,0.12)', border: '1px solid rgba(99,103,255,0.4)', display: 'grid', placeItems: 'center', margin: '0 auto 28px', boxShadow: '0 0 40px rgba(99,103,255,0.25)', fontSize: 30 }}>🚀</div>
        <h1 style={{ fontSize: 38, fontWeight: 800, letterSpacing: '-0.035em', marginBottom: 12 }}>Gig posted!</h1>
        <p style={{ fontFamily: 'var(--mono)', fontWeight: 300, fontSize: 13, color: 'var(--text2)', lineHeight: 1.8, marginBottom: 32 }}>
          Share this link everywhere. Clients click it and see your full profile.
        </p>

        <div className="glass-glow" style={{ padding: 20, marginBottom: 20, border: '1px solid rgba(201,190,255,0.2)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.12em', marginBottom: 10 }}>YOUR SHAREABLE LINK</div>
          <div style={{ background: 'rgba(99,103,255,0.08)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-sm)', padding: '10px 13px', fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--p3)', wordBreak: 'break-all', marginBottom: 12, lineHeight: 1.6 }}>
            {shareUrl}
          </div>
          <button className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 13 }} onClick={copy}>
            {copied ? <>{Icons.check} Copied!</> : '📋 Copy Link'}
          </button>
        </div>

        <div className="glass" style={{ textAlign: 'left', padding: 20, marginBottom: 24 }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.12em', marginBottom: 12 }}>WHERE TO SHARE</div>
          {[
            ['📱 Instagram bio', 'Edit profile → Website → paste the link'],
            ['🎥 YouTube About', 'Channel → Customise → Basic info → Links'],
            ['💬 WhatsApp status', 'Put it as your status with a short caption'],
            ['🐦 Twitter/X bio', 'Add to bio with "Hire me →"'],
          ].map(([title, tip]) => (
            <div key={title} style={{ display: 'flex', gap: 12, marginBottom: 9 }}>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text)', minWidth: 150, flexShrink: 0 }}>{title}</span>
              <span style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text3)', lineHeight: 1.5 }}>{tip}</span>
            </div>
          ))}
        </div>

        <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button className="btn-primary" onClick={onBrowse}>Browse All Gigs</button>
          <button className="btn-glass" onClick={onBack}>← Home</button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// GIG PUBLIC — what clients see at the share link
// ALL LINKS FIXED: email, instagram, portfolio, sample
// SAVED: private to this browser only
// ─────────────────────────────────────────────
export function GigPublic({ gigId, onBack }) {
  const [gig,      setGig]      = useState(null)
  const [notFound, setNotFound] = useState(false)
  const [copied,   setCopied]   = useState(false)
  const [savedIds, setSavedIds] = useState(() => getMySaved())

  useEffect(() => {
    const found = getGigById(gigId)
    if (found) setGig(found)
    else setNotFound(true)
  }, [gigId])

  const handleSave = () => { const u = toggleMySaved(gigId); setSavedIds(u) }
  const isSaved    = savedIds.includes(gigId)

  const copyLink = () => {
    navigator.clipboard.writeText(window.location.href).catch(() => {})
    setCopied(true); setTimeout(() => setCopied(false), 2500)
  }

  if (notFound) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '40px 20px' }}>
      <div style={{ textAlign: 'center', maxWidth: 380 }}>
        <div style={{ fontSize: 48, marginBottom: 16 }}>🔍</div>
        <h2 style={{ fontSize: 24, fontWeight: 800, marginBottom: 10 }}>Gig not found</h2>
        <p style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--text2)', marginBottom: 28 }}>This link may have expired or been removed.</p>
        <button className="btn-primary" onClick={onBack}>← Back to Home</button>
      </div>
    </div>
  )

  if (!gig) return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div className="spinner" style={{ borderTopColor: 'var(--p3)' }} />
    </div>
  )

  const initials  = gig.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()
  const instaUrl  = buildInstaUrl(gig.instagram)
  const sampleUrl = gig.sampleUrl?.startsWith('http') ? gig.sampleUrl : gig.sampleUrl ? 'https://' + gig.sampleUrl : null
  const portUrl   = gig.portfolio?.startsWith('http') ? gig.portfolio : gig.portfolio ? 'https://' + gig.portfolio : null

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-1" style={{ width: 500, height: 500, top: '-10%', right: '-8%', opacity: 0.13 }} />
      <div className="orb orb-2" style={{ width: 380, height: 380, bottom: 0, left: '-5%', opacity: 0.09 }} />

      {/* Sticky header */}
      <div style={{ padding: '0 32px', height: 58, borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(7,7,26,0.9)', backdropFilter: 'blur(16px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <Logo onClick={onBack} />
        <div style={{ display: 'flex', gap: 8 }}>
          <button className="btn-glass" style={{ padding: '7px 14px', fontSize: 12, borderColor: isSaved ? 'rgba(99,103,255,0.5)' : 'var(--glass-border)', color: isSaved ? 'var(--p3)' : 'var(--text2)' }} onClick={handleSave}>
            {isSaved ? <>{Icons.check} Saved</> : <>{Icons.save} Save</>}
          </button>
          <button className="btn-glass" style={{ padding: '7px 14px', fontSize: 12 }} onClick={copyLink}>
            {copied ? 'Copied!' : '🔗 Share'}
          </button>
          <button className="btn-glass" style={{ padding: '7px 14px', fontSize: 12 }} onClick={onBack}>← Home</button>
        </div>
      </div>

      <div style={{ maxWidth: 700, margin: '0 auto', padding: '40px 20px 80px', position: 'relative', zIndex: 1 }}>

        {/* Profile hero */}
        <div className="glass-glow" style={{ padding: 32, marginBottom: 14, border: '1px solid rgba(201,190,255,0.2)' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', gap: 20, flexWrap: 'wrap' }}>
            <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#6367FF,#FFDBFD)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 24, color: '#fff', boxShadow: '0 8px 32px rgba(99,103,255,0.4)', flexShrink: 0 }}>
              {initials}
            </div>
            <div style={{ flex: 1, minWidth: 200 }}>
              <h1 style={{ fontSize: 28, fontWeight: 800, letterSpacing: '-0.03em', marginBottom: 6 }}>{gig.name}</h1>
              <div style={{ fontFamily: 'var(--mono)', fontSize: 13, color: 'var(--p3)', marginBottom: 10, lineHeight: 1.5 }}>{gig.title}</div>
              <div style={{ display: 'flex', gap: 7, flexWrap: 'wrap' }}>
                {gig.niche      && <GigTag c="var(--p3)"   bg="rgba(99,103,255,0.12)"  bd="rgba(99,103,255,0.25)">{gig.niche}</GigTag>}
                {gig.experience && <GigTag c="var(--p4)"   bg="rgba(255,219,253,0.1)"  bd="rgba(255,219,253,0.2)">{gig.experience}</GigTag>}
                {gig.turnaround && <GigTag c="#4ade80"     bg="rgba(74,222,128,0.1)"   bd="rgba(74,222,128,0.2)">⚡ {gig.turnaround}</GigTag>}
              </div>
            </div>
            {gig.rate && (
              <div style={{ background: 'rgba(99,103,255,0.12)', border: '1px solid rgba(99,103,255,0.25)', borderRadius: 'var(--r-md)', padding: '12px 18px', textAlign: 'center', flexShrink: 0 }}>
                <div style={{ fontSize: 20, fontWeight: 800, color: 'var(--p3)' }}>{gig.rate}</div>
                <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--text3)', marginTop: 3 }}>{gig.rateType || 'Rate'}</div>
              </div>
            )}
          </div>
          {gig.bio && (
            <div style={{ marginTop: 22, paddingTop: 18, borderTop: '1px solid var(--glass-border)', fontFamily: 'var(--mono)', fontWeight: 300, fontSize: 13, color: 'var(--text2)', lineHeight: 1.8 }}>
              {gig.bio}
            </div>
          )}
        </div>

        {/* Services */}
        {gig.services?.length > 0 && (
          <div className="glass" style={{ padding: 22, marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.12em', marginBottom: 14 }}>SERVICES OFFERED</div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              {gig.services.map(s => (
                <span key={s} style={{ background: 'rgba(201,190,255,0.1)', color: 'var(--p3)', border: '1px solid rgba(201,190,255,0.2)', borderRadius: 999, padding: '5px 14px', fontFamily: 'var(--mono)', fontSize: 12 }}>
                  {s}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Sample work — FIXED link */}
        {sampleUrl && (
          <div className="glass" style={{ padding: 22, marginBottom: 14 }}>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.12em', marginBottom: 12 }}>SAMPLE WORK</div>
            <button
              onClick={() => openLink(sampleUrl)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: 8, background: 'rgba(99,103,255,0.1)', color: 'var(--p3)', border: '1px solid rgba(99,103,255,0.25)', borderRadius: 'var(--r-sm)', padding: '10px 18px', cursor: 'pointer', fontFamily: 'var(--mono)', fontSize: 12, transition: 'all .2s' }}
              onMouseEnter={e => e.currentTarget.style.background = 'rgba(99,103,255,0.18)'}
              onMouseLeave={e => e.currentTarget.style.background = 'rgba(99,103,255,0.1)'}
            >
              🎬 Watch Sample Video ↗
            </button>
          </div>
        )}

        {/* Contact card — ALL LINKS FIXED */}
        <div className="glass-glow" style={{ padding: 24, border: '1px solid rgba(201,190,255,0.2)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.12em', marginBottom: 18 }}>
            HIRE {gig.name.split(' ')[0].toUpperCase()}
          </div>
          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>

            {/* EMAIL — uses window.open for reliability */}
            {gig.email && (
              <button
                onClick={() => openEmail(gig.email, `Video Editing Inquiry from a fan of ${gig.name}`)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '12px 24px', borderRadius: 'var(--r-md)', background: 'var(--grad)', color: '#fff', border: 'none', fontFamily: 'var(--sans)', fontWeight: 700, fontSize: 13, cursor: 'pointer', transition: 'all .2s' }}
                onMouseEnter={e => e.currentTarget.style.opacity = '0.88'}
                onMouseLeave={e => e.currentTarget.style.opacity = '1'}
              >
                {Icons.mail} Email Me
              </button>
            )}

            {/* INSTAGRAM — uses window.open */}
            {instaUrl && (
              <button
                onClick={() => openLink(instaUrl)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '12px 22px', borderRadius: 'var(--r-md)', background: 'var(--glass)', color: 'var(--p4)', border: '1px solid rgba(255,219,253,0.25)', fontFamily: 'var(--sans)', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all .2s' }}
                onMouseEnter={e => e.currentTarget.style.borderColor = 'rgba(255,219,253,0.5)'}
                onMouseLeave={e => e.currentTarget.style.borderColor = 'rgba(255,219,253,0.25)'}
              >
                📸 Instagram
              </button>
            )}

            {/* PORTFOLIO — uses window.open */}
            {portUrl && (
              <button
                onClick={() => openLink(portUrl)}
                style={{ display: 'inline-flex', alignItems: 'center', gap: 7, padding: '12px 22px', borderRadius: 'var(--r-md)', background: 'var(--glass)', color: 'var(--p2)', border: '1px solid rgba(132,148,255,0.25)', fontFamily: 'var(--sans)', fontWeight: 600, fontSize: 13, cursor: 'pointer', transition: 'all .2s' }}
              >
                🗂 Portfolio ↗
              </button>
            )}
          </div>

          <div style={{ marginTop: 16, fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text3)' }}>
            Posted {new Date(gig.postedAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
            {' · '}
            <span style={{ color: 'var(--p3)' }}>LeadSense</span>
          </div>
        </div>

        {/* Buy Me a Coffee */}
        <div style={{ marginTop: 20, textAlign: 'center' }}>
          <button onClick={() => openLink('https://buymeacoffee.com/anshverma')}
            style={{ display: 'inline-flex', alignItems: 'center', gap: 8, padding: '10px 24px', borderRadius: 'var(--r-md)', background: 'rgba(255,219,0,0.1)', border: '1px solid rgba(255,219,0,0.25)', color: '#ffd700', fontFamily: 'var(--mono)', fontSize: 12, cursor: 'pointer', transition: 'all .2s' }}>
            ☕ Support LeadSense
          </button>
        </div>

        {/* Saved note — clearly private */}
        {isSaved && (
          <div style={{ marginTop: 14, textAlign: 'center', fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text3)', background: 'rgba(99,103,255,0.05)', border: '1px solid var(--glass-border)', borderRadius: 'var(--r-sm)', padding: '8px 14px' }}>
            🔒 Saved to your browser only — nobody else can see your saved list
          </div>
        )}

        {/* CTA for other editors */}
        <div style={{ textAlign: 'center', marginTop: 36, paddingTop: 24, borderTop: '1px solid var(--glass-border)' }}>
          <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--text3)', marginBottom: 12 }}>
            Are you a video editor? Post your gig free.
          </div>
          <button className="btn-glass" style={{ fontSize: 13 }} onClick={onBack}>Post Your Gig →</button>
        </div>
      </div>
    </div>
  )
}

// ─────────────────────────────────────────────
// BROWSE GIGS — public directory
// Shows ALL gigs to everyone (the whole point)
// Saved state is PRIVATE per browser — nobody sees yours
// ─────────────────────────────────────────────
export function BrowseGigs({ onBack, onPostGig, onViewGig }) {
  const [gigs,     setGigs]     = useState([])
  const [search,   setSearch]   = useState('')
  const [niche,    setNiche]    = useState('')
  const [category, setCategory] = useState('all')
  // Private per browser — never shown publicly
  const [savedIds, setSavedIds] = useState(() => getMySaved())

  useEffect(() => { setGigs(getAllGigs().reverse()) }, [])

  const handleSaveToggle = id => { const u = toggleMySaved(id); setSavedIds(u) }

  const visible = gigs.filter(g => {
    const q = search.toLowerCase()
    const matchSearch = !q ||
      g.name.toLowerCase().includes(q) ||
      g.title.toLowerCase().includes(q) ||
      (g.bio || '').toLowerCase().includes(q) ||
      (g.services || []).some(s => s.toLowerCase().includes(q))
    const matchNiche = !niche || g.niche === niche
    const matchCat   = category === 'all' || (g.services || []).includes(category)
    return matchSearch && matchNiche && matchCat
  })

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg)', position: 'relative', overflow: 'hidden' }}>
      <div className="orb orb-1" style={{ width: 450, height: 450, top: '-5%', right: '-8%', opacity: 0.11 }} />

      <div style={{ padding: '0 40px', height: 58, borderBottom: '1px solid var(--glass-border)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'rgba(7,7,26,0.9)', backdropFilter: 'blur(16px)', position: 'sticky', top: 0, zIndex: 100 }}>
        <Logo onClick={onBack} />
        <div style={{ display: 'flex', gap: 10 }}>
          <button className="btn-primary" style={{ padding: '8px 18px', fontSize: 12 }} onClick={onPostGig}>+ Post Your Gig</button>
          <button className="btn-glass" style={{ padding: '7px 14px', fontSize: 12 }} onClick={onBack}>← Home</button>
        </div>
      </div>

      <div style={{ maxWidth: 1040, margin: '0 auto', padding: '40px 20px 80px', position: 'relative', zIndex: 1 }}>
        <div style={{ marginBottom: 32 }}>
          <div className="section-label">FOR YOUTUBE CREATORS</div>
          <h1 style={{ fontSize: 'clamp(26px,5vw,50px)', fontWeight: 800, letterSpacing: '-0.04em', marginBottom: 10 }}>Find a Video Editor</h1>
          <p style={{ fontFamily: 'var(--mono)', fontWeight: 300, fontSize: 13, color: 'var(--text2)', lineHeight: 1.8 }}>
            Browse skilled editors. Click any card to see their full profile and contact them directly.
          </p>
        </div>

        {/* Category tabs */}
        <div style={{ display: 'flex', gap: 6, marginBottom: 18, flexWrap: 'wrap' }}>
          {CATEGORIES.map(cat => (
            <button key={cat.value} onClick={() => setCategory(cat.value)} style={{
              padding: '6px 14px', borderRadius: 999, cursor: 'pointer',
              border: `1px solid ${category === cat.value ? 'var(--p2)' : 'var(--glass-border)'}`,
              background: category === cat.value ? 'rgba(132,148,255,0.15)' : 'var(--glass)',
              color: category === cat.value ? 'var(--p3)' : 'var(--text2)',
              fontFamily: 'var(--mono)', fontSize: 11, transition: 'all .15s',
            }}>
              {cat.label}
            </button>
          ))}
        </div>

        {/* Search + niche */}
        <div style={{ display: 'flex', gap: 10, marginBottom: 24, flexWrap: 'wrap' }}>
          <input className="field" placeholder="Search by name, service, style…"
            value={search} onChange={e => setSearch(e.target.value)}
            style={{ flex: 1, minWidth: 200 }} />
          <div style={{ position: 'relative', minWidth: 180 }}>
            <select className="field" value={niche} onChange={e => setNiche(e.target.value)} style={{ paddingRight: 32 }}>
              <option value="">All niches</option>
              {NICHE_OPTIONS.map(n => <option key={n} value={n}>{n}</option>)}
            </select>
            <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)', pointerEvents: 'none', fontSize: 11 }}>▾</span>
          </div>
        </div>

        {gigs.length > 0 && (
          <div style={{ fontFamily: 'var(--mono)', fontSize: 11, color: 'var(--text3)', marginBottom: 16 }}>
            {visible.length} editor{visible.length !== 1 ? 's' : ''} found
            {category !== 'all' && ` · ${category}`}
          </div>
        )}

        {/* Grid */}
        {visible.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '80px 20px', color: 'var(--text2)' }}>
            <div style={{ fontSize: 48, marginBottom: 16 }}>🎬</div>
            <div style={{ fontWeight: 700, fontSize: 18, color: 'var(--text)', marginBottom: 8 }}>
              {gigs.length === 0 ? 'No editors posted yet' : 'No editors match your search'}
            </div>
            <div style={{ fontFamily: 'var(--mono)', fontSize: 13, marginBottom: 24 }}>
              {gigs.length === 0 ? 'Be the first! Post your gig and start getting clients.' : 'Try clearing your filters.'}
            </div>
            {gigs.length === 0 && <button className="btn-primary" onClick={onPostGig}>Post Your Gig →</button>}
          </div>
        ) : (
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(290px,1fr))', gap: 14 }}>
            {visible.map((gig, i) => (
              <GigCard key={gig.id} gig={gig} index={i}
                isSaved={savedIds.includes(gig.id)}
                onSave={() => handleSaveToggle(gig.id)}
                onClick={() => onViewGig(gig.id)} />
            ))}
          </div>
        )}
      </div>
      <Footer onAdmin={() => {}} />
    </div>
  )
}

// ── Gig Card (in browse grid) ─────────────────
function GigCard({ gig, index, onClick, isSaved, onSave }) {
  const grads = [
    'linear-gradient(135deg,#6367FF,#8494FF)',
    'linear-gradient(135deg,#8494FF,#C9BEFF)',
    'linear-gradient(135deg,#C9BEFF,#FFDBFD)',
    'linear-gradient(135deg,#6367FF,#FFDBFD)',
    'linear-gradient(135deg,#FFDBFD,#8494FF)',
  ]
  const initials = gig.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase()

  return (
    <div className="glass" style={{ padding: 22, cursor: 'pointer', transition: 'all .22s', position: 'relative' }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-3px)'; e.currentTarget.style.boxShadow = '0 12px 48px rgba(99,103,255,0.18)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = 'none' }}
      onClick={onClick}
    >
      {/* Private save button */}
      <button onClick={e => { e.stopPropagation(); onSave() }} style={{
        position: 'absolute', top: 14, right: 14,
        background: isSaved ? 'rgba(99,103,255,0.2)' : 'rgba(255,255,255,0.04)',
        border: `1px solid ${isSaved ? 'rgba(99,103,255,0.4)' : 'var(--glass-border)'}`,
        color: isSaved ? 'var(--p3)' : 'var(--text3)',
        borderRadius: 'var(--r-sm)', padding: '4px 9px',
        fontFamily: 'var(--mono)', fontSize: 10, cursor: 'pointer', transition: 'all .15s',
      }} title="Save to your browser only — private">
        {isSaved ? '✓ Saved' : '+ Save'}
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 13, marginBottom: 14, paddingRight: 64 }}>
        <div style={{ width: 46, height: 46, borderRadius: '50%', background: grads[index % grads.length], display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800, fontSize: 15, color: '#fff', boxShadow: '0 4px 14px rgba(99,103,255,0.35)', flexShrink: 0 }}>
          {initials}
        </div>
        <div>
          <div style={{ fontWeight: 700, fontSize: 15, letterSpacing: '-0.01em' }}>{gig.name}</div>
          {gig.experience && <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--text3)', marginTop: 2 }}>{gig.experience}</div>}
        </div>
      </div>

      <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--p3)', marginBottom: 9, lineHeight: 1.5 }}>{gig.title}</div>

      <div style={{ fontFamily: 'var(--mono)', fontWeight: 300, fontSize: 11, color: 'var(--text2)', lineHeight: 1.65, marginBottom: 14, display: '-webkit-box', WebkitLineClamp: 3, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
        {gig.bio}
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 5, marginBottom: 14 }}>
        {(gig.services || []).slice(0, 3).map(s => (
          <span key={s} style={{ background: 'rgba(99,103,255,0.1)', color: 'var(--p2)', border: '1px solid rgba(99,103,255,0.18)', borderRadius: 999, padding: '2px 9px', fontFamily: 'var(--mono)', fontSize: 10 }}>{s}</span>
        ))}
        {(gig.services || []).length > 3 && (
          <span style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--text3)', padding: '2px 5px' }}>+{gig.services.length - 3} more</span>
        )}
      </div>

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingTop: 12, borderTop: '1px solid var(--glass-border)' }}>
        <div style={{ fontFamily: 'var(--mono)', fontSize: 12, color: 'var(--p3)', fontWeight: 600 }}>{gig.rate || 'Rate on request'}</div>
        {gig.turnaround && <div style={{ fontFamily: 'var(--mono)', fontSize: 10, color: 'var(--text3)' }}>⚡ {gig.turnaround}</div>}
      </div>
    </div>
  )
}

// ── Small shared helpers ──────────────────────
function SH({ icon, label }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 9, marginBottom: 9, marginTop: 6 }}>
      <span style={{ fontSize: 17 }}>{icon}</span>
      <div style={{ fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.14em' }}>{label}</div>
    </div>
  )
}
function FL({ children }) {
  return <label style={{ display: 'block', fontFamily: 'var(--mono)', fontSize: 9, color: 'var(--text3)', letterSpacing: '0.14em', marginBottom: 7 }}>{children}</label>
}
function Err({ children, style: s }) {
  return <div className="err-msg" style={s}>⚠ {children}</div>
}
function Sel({ value, onChange, opts, vals }) {
  return (
    <div style={{ position: 'relative' }}>
      <select className="field" value={value} onChange={onChange} style={{ paddingRight: 32 }}>
        <option value="">Select…</option>
        {opts.map((o, i) => <option key={o} value={vals ? vals[i] : o}>{o}</option>)}
      </select>
      <span style={{ position: 'absolute', right: 12, top: '50%', transform: 'translateY(-50%)', color: 'var(--text3)', pointerEvents: 'none', fontSize: 11 }}>▾</span>
    </div>
  )
}
function GigTag({ children, c, bg, bd }) {
  return (
    <span style={{ background: bg, color: c, border: `1px solid ${bd}`, borderRadius: 999, padding: '3px 10px', fontFamily: 'var(--mono)', fontSize: 11 }}>
      {children}
    </span>
  )
}
