// src/components/Shared.jsx — Glass Theme UI Components

import React, { useState, useEffect } from 'react'

// ── Global email opener — only reliable method across all browsers ──
// window.open('mailto:') gets blocked as popup.
// Creating a real <a> and clicking it is always allowed.
function openMailto(email, subject = '', body = '') {
  if (!email) return
  const a = document.createElement('a')
  a.href  = 'mailto:' + email.trim().toLowerCase()
          + (subject ? '?subject=' + encodeURIComponent(subject) : '')
          + (subject && body ? '&body=' + encodeURIComponent(body) : '')
          + (!subject && body ? '?body=' + encodeURIComponent(body) : '')
  a.style.display = 'none'
  document.body.appendChild(a)
  a.click()
  setTimeout(() => { try { document.body.removeChild(a) } catch {} }, 500)
}
import { FOUNDER } from '../config'

// ── Icons ──
export const Icons = {
  logo:   <svg width="28" height="28" viewBox="0 0 28 28" fill="none"><rect width="28" height="28" rx="8" fill="url(#lg)"/><path d="M8 9h5.5L8 19h12" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/><defs><linearGradient id="lg" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#6367FF"/><stop offset="1" stopColor="#FFDBFD"/></linearGradient></defs></svg>,
  search: <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/></svg>,
  zap:    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>,
  save:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"/><polyline points="17 21 17 13 7 13 7 21"/><polyline points="7 3 7 8 15 8"/></svg>,
  mail:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>,
  check:  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"/></svg>,
  arrow:  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>,
  export: <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>,
  trash:  <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>,
  chart:  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="20" x2="18" y2="10"/><line x1="12" y1="20" x2="12" y2="4"/><line x1="6" y1="20" x2="6" y2="14"/></svg>,
  lock:   <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="11" width="18" height="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>,
  link:   <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>,
}

// ── Logo ──
export function Logo({ size='md', onClick }) {
  const s = { sm:[22,13], md:[28,15], lg:[38,20] }[size] || [28,15]
  return (
    <div onClick={onClick} style={{ display:'flex', alignItems:'center', gap:10, cursor:onClick?'pointer':'default' }}>
      <svg width={s[0]} height={s[0]} viewBox="0 0 28 28" fill="none">
        <rect width="28" height="28" rx="7" fill="url(#lg2)"/>
        <path d="M8 9h5.5L8 19h12" stroke="white" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
        <defs><linearGradient id="lg2" x1="0" y1="0" x2="28" y2="28" gradientUnits="userSpaceOnUse"><stop stopColor="#6367FF"/><stop offset="1" stopColor="#FFDBFD"/></linearGradient></defs>
      </svg>
      <span style={{ fontWeight:800, fontSize:s[1], letterSpacing:'-0.03em' }}>
        Lead<span style={{ color:'var(--p3)' }}>Sense</span>
      </span>
    </div>
  )
}

// ── Navbar — mobile responsive with hamburger ──
export function Navbar({ onSignup, onAdmin, onScan, onPostGig, onBrowseGigs }) {
  const [scrolled,  setScrolled]  = useState(false)
  const [menuOpen,  setMenuOpen]  = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', fn, { passive:true })
    return () => window.removeEventListener('scroll', fn)
  }, [])

  const scrollTo = id => {
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior:'smooth' })
  }

  const go = fn => { setMenuOpen(false); fn && fn() }

  return (
    <>
      <nav className="nav-wrap" style={{
        position:'fixed', top:0, left:0, right:0, zIndex:1000,
        display:'flex', justifyContent:'space-between', alignItems:'center',
        padding:'0 32px', height:62,
        background: scrolled||menuOpen ? 'rgba(7,7,26,0.96)' : 'rgba(7,7,26,0.4)',
        backdropFilter:'blur(20px)',
        borderBottom: scrolled||menuOpen ? '1px solid var(--glass-border)' : '1px solid transparent',
        transition:'all 0.3s',
      }}>
        <Logo onClick={() => { window.scrollTo({top:0,behavior:'smooth'}); setMenuOpen(false) }} />

        {/* Desktop nav links */}
        <div className="nav-links" style={{ display:'flex', alignItems:'center', gap:20 }}>
          {[['How it works','how'],['Features','features'],['Pricing','pricing']].map(([l,id]) => (
            <span key={id} onClick={()=>scrollTo(id)} style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)', cursor:'pointer', transition:'color .2s' }}
              onMouseEnter={e=>e.target.style.color='var(--p3)'}
              onMouseLeave={e=>e.target.style.color='var(--text2)'}
            >{l}</span>
          ))}
          {onBrowseGigs && (
            <span onClick={()=>go(onBrowseGigs)} style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)', cursor:'pointer', transition:'color .2s' }}
              onMouseEnter={e=>e.target.style.color='var(--p4)'}
              onMouseLeave={e=>e.target.style.color='var(--text2)'}
            >Find Editors</span>
          )}
          {onPostGig && <button className="btn-glass" style={{ padding:'7px 16px', fontSize:12 }} onClick={()=>go(onPostGig)}>Post a Gig</button>}
          <button className="btn-glass" style={{ padding:'7px 16px', fontSize:12 }} onClick={()=>go(onScan)}>{Icons.zap} Scanner</button>
          <a href="https://buymeacoffee.com/anshverma" target="_blank" rel="noopener noreferrer"
            style={{ display:'inline-flex', alignItems:'center', gap:6, padding:'7px 14px', borderRadius:'var(--r-md)', background:'rgba(255,219,0,0.12)', border:'1px solid rgba(255,219,0,0.25)', color:'#ffd700', fontFamily:'var(--mono)', fontSize:11, textDecoration:'none', whiteSpace:'nowrap' }}>
            ☕ Support
          </a>
          <span onClick={onAdmin} style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text3)', cursor:'pointer' }}
            onMouseEnter={e=>e.target.style.color='var(--p3)'}
            onMouseLeave={e=>e.target.style.color='var(--text3)'}
          >admin</span>
        </div>

        {/* Mobile hamburger */}
        <div className="nav-mobile" style={{ display:'none', alignItems:'center', gap:10 }}>
          <button className="btn-primary" style={{ padding:'9px 16px', fontSize:12 }} onClick={()=>go(onScan)}>
            Try Scanner
          </button>
          <button onClick={()=>setMenuOpen(!menuOpen)} style={{
            background:'var(--glass)', border:'1px solid var(--glass-border)',
            color:'var(--text)', width:38, height:38, borderRadius:'var(--r-sm)',
            cursor:'pointer', display:'flex', flexDirection:'column',
            alignItems:'center', justifyContent:'center', gap:5, padding:8,
          }}>
            <span style={{ width:18, height:2, background: menuOpen ? 'var(--p3)' : 'var(--text)', borderRadius:2, transition:'all .2s', transform: menuOpen ? 'rotate(45deg) translate(5px,5px)' : 'none' }} />
            <span style={{ width:18, height:2, background: menuOpen ? 'transparent' : 'var(--text)', borderRadius:2, transition:'all .2s' }} />
            <span style={{ width:18, height:2, background: menuOpen ? 'var(--p3)' : 'var(--text)', borderRadius:2, transition:'all .2s', transform: menuOpen ? 'rotate(-45deg) translate(5px,-5px)' : 'none' }} />
          </button>
        </div>
      </nav>

      {/* Mobile dropdown menu */}
      {menuOpen && (
        <div style={{
          position:'fixed', top:62, left:0, right:0, zIndex:999,
          background:'rgba(7,7,26,0.98)', backdropFilter:'blur(20px)',
          borderBottom:'1px solid var(--glass-border)',
          padding:'20px 20px 28px',
          display:'flex', flexDirection:'column', gap:4,
        }}>
          {[['How it works','how'],['Features','features'],['Pricing','pricing']].map(([l,id]) => (
            <button key={id} onClick={()=>scrollTo(id)} style={{
              background:'transparent', border:'none', color:'var(--text2)',
              fontFamily:'var(--mono)', fontSize:14, cursor:'pointer',
              padding:'12px 0', textAlign:'left', borderBottom:'1px solid var(--glass-border)',
              transition:'color .2s',
            }}>{l}</button>
          ))}
          {onBrowseGigs && (
            <button onClick={()=>go(onBrowseGigs)} style={{ background:'transparent', border:'none', color:'var(--text2)', fontFamily:'var(--mono)', fontSize:14, cursor:'pointer', padding:'12px 0', textAlign:'left', borderBottom:'1px solid var(--glass-border)' }}>
              Find Editors
            </button>
          )}
          {onPostGig && (
            <button onClick={()=>go(onPostGig)} style={{ background:'transparent', border:'none', color:'var(--text2)', fontFamily:'var(--mono)', fontSize:14, cursor:'pointer', padding:'12px 0', textAlign:'left', borderBottom:'1px solid var(--glass-border)' }}>
              Post a Gig
            </button>
          )}
          <div style={{ marginTop:12, display:'flex', flexDirection:'column', gap:10 }}>
            <button className="btn-primary" onClick={()=>go(onScan)} style={{ width:'100%', justifyContent:'center', fontSize:14, padding:'14px' }}>
              {Icons.zap} Try Scanner Free
            </button>
            <a href="https://buymeacoffee.com/anshverma" target="_blank" rel="noopener noreferrer"
              style={{ display:'flex', alignItems:'center', justifyContent:'center', gap:6, padding:'12px', borderRadius:'var(--r-md)', background:'rgba(255,219,0,0.1)', border:'1px solid rgba(255,219,0,0.25)', color:'#ffd700', fontFamily:'var(--mono)', fontSize:13, textDecoration:'none' }}>
              ☕ Buy me a coffee
            </a>
            <button onClick={()=>go(onAdmin)} style={{ background:'transparent', border:'1px solid var(--glass-border)', color:'var(--text3)', fontFamily:'var(--mono)', fontSize:12, cursor:'pointer', padding:'10px', borderRadius:'var(--r-sm)' }}>
              Admin →
            </button>
          </div>
        </div>
      )}
    </>
  )
}

// ── Page Header ──
export function PageHeader({ onBack, rightContent }) {
  return (
    <div style={{
      display:'flex', justifyContent:'space-between', alignItems:'center',
      padding:'0 28px', height:56,
      background:'rgba(7,7,26,0.92)', backdropFilter:'blur(20px)',
      borderBottom:'1px solid var(--glass-border)',
      position:'sticky', top:0, zIndex:100,
    }}>
      <Logo />
      <div style={{ display:'flex', alignItems:'center', gap:10 }}>
        {rightContent}
        {onBack && <button className="btn-glass" style={{ padding:'7px 14px', fontSize:12 }} onClick={onBack}>← Back</button>}
      </div>
    </div>
  )
}

// ── Footer ──
export function Footer({ onAdmin }) {
  return (
    <footer style={{ padding:'28px 40px', borderTop:'1px solid var(--glass-border)', display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:16 }}>
      <Logo />
      <div style={{ display:'flex', gap:18, alignItems:'center', flexWrap:'wrap', fontFamily:'var(--mono)', fontSize:11, color:'var(--text3)' }}>
        <span>Built by <a href={`mailto:${FOUNDER.email}`} style={{ color:'var(--p3)', textDecoration:'none' }}>{FOUNDER.name}</a></span>
        <a href={FOUNDER.instagram} target="_blank" rel="noopener noreferrer" style={{ color:'var(--text3)', textDecoration:'none' }}
          onMouseEnter={e=>e.target.style.color='var(--p4)'}
          onMouseLeave={e=>e.target.style.color='var(--text3)'}
        >@frame._.craftt ↗</a>
        {/* Buy Me a Coffee in footer too */}
        <a href="https://buymeacoffee.com/anshverma" target="_blank" rel="noopener noreferrer"
          style={{ color:'#ffd700', textDecoration:'none', display:'flex', alignItems:'center', gap:4 }}
          onMouseEnter={e=>e.currentTarget.style.opacity='0.8'}
          onMouseLeave={e=>e.currentTarget.style.opacity='1'}
        >
          ☕ Support
        </a>
        <span>© 2025 LeadSense</span>
      </div>
      <button onClick={onAdmin} style={{ background:'none', border:'none', color:'var(--text3)', fontSize:11, cursor:'pointer', fontFamily:'var(--mono)', transition:'color .2s' }}
        onMouseEnter={e=>e.target.style.color='var(--p3)'}
        onMouseLeave={e=>e.target.style.color='var(--text3)'}
      >Admin →</button>
    </footer>
  )
}

// ── Contact Info Bar — shown on lead cards ──
// All links use button + openMailto/window.open for reliability
export function ContactBar({ contacts, channelUrl }) {
  if (!contacts || Object.keys(contacts).length === 0) return null

  // Build items with action type
  const items = []
  if (contacts.email)     items.push({ label:'Email',     icon:'📧', action:'email', value:contacts.email,     display:contacts.email })
  if (contacts.instagram) items.push({ label:'Instagram', icon:'📸', action:'link',  value:'https://instagram.com/'+contacts.instagram, display:'@'+contacts.instagram })
  if (contacts.twitter)   items.push({ label:'Twitter',   icon:'🐦', action:'link',  value:'https://twitter.com/'+contacts.twitter,    display:'@'+contacts.twitter })
  if (contacts.whatsapp)  items.push({ label:'WhatsApp',  icon:'💬', action:'link',  value:'https://wa.me/'+contacts.whatsapp,          display:contacts.whatsapp })
  if (contacts.telegram)  items.push({ label:'Telegram',  icon:'✈️', action:'link',  value:'https://t.me/'+contacts.telegram,           display:'@'+contacts.telegram })
  if (contacts.website)   items.push({ label:'Website',   icon:'🌐', action:'link',  value:contacts.website,  display:contacts.website.replace(/https?:\/\//,'').slice(0,28) })

  if (items.length === 0) return null

  const handleClick = (item, e) => {
    e.stopPropagation()
    if (item.action === 'email') {
      openMailto(item.value, 'Collaboration Inquiry')
    } else {
      const url = item.value.startsWith('http') ? item.value : 'https://' + item.value
      window.open(url, '_blank', 'noopener,noreferrer')
    }
  }

  return (
    <div style={{ marginTop:12 }}>
      <div style={{ fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.12em', marginBottom:8 }}>
        CONTACT INFO FOUND
      </div>
      <div style={{ display:'flex', flexWrap:'wrap', gap:6 }}>
        {items.map(item => (
          <button key={item.label}
            onClick={e => handleClick(item, e)}
            style={{
              display:'inline-flex', alignItems:'center', gap:6,
              padding:'5px 12px', borderRadius:999,
              background:'rgba(99,103,255,0.1)', border:'1px solid rgba(99,103,255,0.25)',
              color:'var(--p3)', fontFamily:'var(--mono)', fontSize:11,
              cursor:'pointer', transition:'all .2s',
            }}
            onMouseEnter={e=>{ e.currentTarget.style.background='rgba(99,103,255,0.2)'; e.currentTarget.style.borderColor='rgba(201,190,255,0.4)' }}
            onMouseLeave={e=>{ e.currentTarget.style.background='rgba(99,103,255,0.1)'; e.currentTarget.style.borderColor='rgba(99,103,255,0.25)' }}
          >
            <span style={{ fontSize:12 }}>{item.icon}</span>
            <span>{item.display}</span>
          </button>
        ))}
        {channelUrl && (
          <button
            onClick={e => { e.stopPropagation(); window.open(channelUrl, '_blank', 'noopener,noreferrer') }}
            style={{
              display:'inline-flex', alignItems:'center', gap:6,
              padding:'5px 12px', borderRadius:999,
              background:'rgba(255,219,253,0.08)', border:'1px solid rgba(255,219,253,0.2)',
              color:'var(--p4)', fontFamily:'var(--mono)', fontSize:11,
              cursor:'pointer', transition:'all .2s',
            }}
          >
            🎥 Channel
          </button>
        )}
      </div>
    </div>
  )
}

// ── Lead Card ──
export function LeadCard({ lead, index=0, onSave, isSaved, onWritePitch, showStatus, onStatusChange }) {
  const [expanded, setExpanded] = useState(false)

  const palettes = [
    { from:'#6367FF', to:'#8494FF' },
    { from:'#8494FF', to:'#C9BEFF' },
    { from:'#C9BEFF', to:'#FFDBFD' },
    { from:'#6367FF', to:'#FFDBFD' },
    { from:'#FFDBFD', to:'#8494FF' },
    { from:'#C9BEFF', to:'#6367FF' },
  ]
  const pal = palettes[index % palettes.length]
  const initials = (lead.channelName||'CH').split(' ').map(w=>w[0]).join('').slice(0,2).toUpperCase()
  const scoreGrad = lead.score >= 80 ? 'linear-gradient(135deg,#6367FF,#C9BEFF)'
                  : lead.score >= 60 ? 'linear-gradient(135deg,#8494FF,#FFDBFD)'
                  : 'linear-gradient(135deg,#ff6b8a,#ffb3c6)'
  const hasContacts = lead.contacts && Object.keys(lead.contacts).length > 0

  return (
    <div className="glass" style={{
      marginBottom:8, padding:'16px 18px', cursor:'pointer',
      borderColor: expanded ? 'var(--glass-strong)' : hasContacts ? 'rgba(99,103,255,0.25)' : 'var(--glass-border)',
      boxShadow: expanded ? '0 8px 48px rgba(99,103,255,0.14)' : hasContacts ? '0 0 0 1px rgba(99,103,255,0.1)' : 'none',
    }} onClick={()=>setExpanded(!expanded)}>

      {/* Top row */}
      <div style={{ display:'flex', alignItems:'flex-start', gap:13 }}>
        {/* Avatar */}
        <div style={{
          width:42, height:42, borderRadius:'50%', flexShrink:0,
          background:`linear-gradient(135deg,${pal.from},${pal.to})`,
          display:'flex', alignItems:'center', justifyContent:'center',
          fontWeight:700, fontSize:14, color:'rgba(255,255,255,0.9)',
          boxShadow:`0 4px 14px ${pal.from}50`,
          overflow:'hidden',
        }}>
          {lead.thumbnail
            ? <img src={lead.thumbnail} alt={lead.channelName} style={{ width:'100%',height:'100%',objectFit:'cover' }} />
            : initials}
        </div>

        {/* Info */}
        <div style={{ flex:1, minWidth:0 }}>
          <div style={{ fontWeight:700, fontSize:15, letterSpacing:'-0.02em', marginBottom:3 }}>
            {lead.channelName}
            {/* Hot contact badge inline */}
            {hasContacts && (
              <span style={{ marginLeft:8, fontSize:10, padding:'2px 7px', borderRadius:999, background:'rgba(255,219,253,0.15)', color:'var(--p4)', border:'1px solid rgba(255,219,253,0.25)', fontFamily:'var(--mono)', verticalAlign:'middle' }}>
                contact found
              </span>
            )}
          </div>
          <div style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)', display:'flex', gap:8, flexWrap:'wrap' }}>
            <span>{lead.subscribers} subs</span>
            <span style={{ color:'var(--text3)' }}>·</span>
            <span>{lead.niche}</span>
            <span style={{ color:'var(--text3)' }}>·</span>
            <span>{lead.uploadFreq}</span>
            <span style={{ color:'var(--text3)' }}>·</span>
            <span>{lead.avgViews} avg views</span>
          </div>
        </div>

        {/* Score */}
        <div style={{ background:scoreGrad, borderRadius:10, padding:'5px 12px', textAlign:'center', flexShrink:0, boxShadow:'0 4px 16px rgba(99,103,255,0.3)' }}>
          <div style={{ fontSize:20, fontWeight:800, color:'#fff', letterSpacing:'-0.03em', lineHeight:1 }}>{lead.score}</div>
          <div style={{ fontSize:8, color:'rgba(255,255,255,0.7)', fontFamily:'var(--mono)', letterSpacing:'0.04em' }}>SCORE</div>
        </div>
      </div>

      {/* Score bar */}
      <div style={{ height:2, background:'rgba(255,255,255,0.05)', margin:'10px 0 8px', borderRadius:999, overflow:'hidden' }}>
        <div style={{ height:'100%', width:`${lead.score}%`, background:scoreGrad, borderRadius:999, transition:'width .8s cubic-bezier(.22,1,.36,1)' }} />
      </div>

      {/* Signal tags */}
      <div style={{ display:'flex', flexWrap:'wrap', gap:5 }}>
        {(lead.signals||[]).map((sig,i) => (
          <span key={i} style={{
            fontSize:11, padding:'2px 9px', borderRadius:999,
            background: sig.type==='hot' ? 'rgba(255,219,253,0.15)' : sig.type==='pos' ? 'rgba(99,103,255,0.13)' : sig.type==='neu' ? 'rgba(132,148,255,0.1)' : 'rgba(255,107,138,0.1)',
            color: sig.type==='hot' ? 'var(--p4)' : sig.type==='pos' ? 'var(--p3)' : sig.type==='neu' ? 'var(--p2)' : '#ff8fa3',
            border:`1px solid ${sig.type==='hot'?'rgba(255,219,253,0.25)':sig.type==='pos'?'rgba(99,103,255,0.22)':'rgba(132,148,255,0.18)'}`,
            fontFamily:'var(--mono)',
          }}>
            {sig.text}
          </span>
        ))}
      </div>

      {/* ── Expanded panel ── */}
      {expanded && (
        <div style={{ marginTop:14, paddingTop:14, borderTop:'1px solid var(--glass-border)' }}
          onClick={e=>e.stopPropagation()}>

          {/* Reason */}
          <div style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:12, color:'var(--text2)', lineHeight:1.75, background:'rgba(99,103,255,0.05)', border:'1px solid var(--glass-border)', borderRadius:'var(--r-sm)', padding:'10px 13px', marginBottom:12 }}>
            {lead.reason}
          </div>

          {/* ── CONTACT INFO — the main value ── */}
          <ContactBar contacts={lead.contacts} channelUrl={lead.channelUrl} />

          {/* Status (admin) */}
          {showStatus && onStatusChange && (
            <div style={{ display:'flex', gap:6, marginTop:12, marginBottom:8 }}>
              {['new','contacted','converted'].map(s => (
                <button key={s} onClick={()=>onStatusChange(lead.id,s)} style={{
                  padding:'4px 12px', borderRadius:'var(--r-sm)',
                  border:'1px solid var(--glass-border)', cursor:'pointer',
                  background: lead.status===s ? 'var(--grad)' : 'var(--glass)',
                  color: lead.status===s ? '#fff' : 'var(--text2)',
                  fontFamily:'var(--mono)', fontSize:11, transition:'all .15s',
                }}>
                  {s.charAt(0).toUpperCase()+s.slice(1)}
                </button>
              ))}
            </div>
          )}

          {/* Actions */}
          <div style={{ display:'flex', gap:8, flexWrap:'wrap', marginTop:12 }}>
            <button className="btn-primary" style={{ padding:'8px 16px', fontSize:12 }} onClick={()=>onWritePitch&&onWritePitch(lead)}>
              {Icons.zap} Write Pitch
            </button>
            {onSave && (
              <button className="btn-glass" style={{ padding:'8px 16px', fontSize:12, borderColor:isSaved?'rgba(99,103,255,0.5)':'var(--glass-border)', color:isSaved?'var(--p3)':'var(--text2)' }}
                onClick={()=>onSave(lead)}>
                {isSaved ? <>{Icons.check} Saved</> : <>{Icons.save} Save Lead</>}
              </button>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
