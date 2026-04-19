// src/pages/Signup.jsx — Glass Theme

import React, { useState } from 'react'
import { NICHES, STORAGE_KEYS, FOUNDER } from '../config'
import { Logo, Icons } from '../components/Shared'

function saveSignup(data) {
  const existing = JSON.parse(localStorage.getItem(STORAGE_KEYS.signups) || '[]')
  const entry = { id:`signup_${Date.now()}_${Math.random().toString(36).substr(2,6)}`, ...data, status:'new', createdAt:new Date().toISOString() }
  localStorage.setItem(STORAGE_KEYS.signups, JSON.stringify([...existing, entry]))
  return entry
}

export default function Signup({ onBack, onSuccess }) {
  const [step,    setStep]    = useState(1)
  const [loading, setLoading] = useState(false)
  const [errors,  setErrors]  = useState({})
  const [form,    setForm]    = useState({ name:'', email:'', instagram:'', niche:'', currentClients:'', lookingFor:'', budget:'' })

  const set = (key, val) => { setForm(p=>({...p,[key]:val})); if (errors[key]) setErrors(p=>({...p,[key]:''})) }

  const validate1 = () => {
    const e = {}
    if (!form.name.trim())  e.name  = 'Name is required'
    if (!form.email.trim()) e.email = 'Email is required'
    else if (!/\S+@\S+\.\S+/.test(form.email)) e.email = 'Enter a valid email'
    setErrors(e); return !Object.keys(e).length
  }
  const validate2 = () => {
    const e = {}
    if (!form.niche)             e.niche      = 'Please select your niche'
    if (!form.lookingFor.trim()) e.lookingFor = 'Tell us what you need'
    setErrors(e); return !Object.keys(e).length
  }

  const goNext = () => { if (validate1()) setStep(2) }
  const goBack = () => setStep(1)

  const handleSubmit = async () => {
    if (!validate2()) return
    setLoading(true)
    await new Promise(r=>setTimeout(r,800))
    saveSignup(form)
    setLoading(false)
    onSuccess()
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', flexDirection:'column', position:'relative', overflow:'hidden' }}>
      <div className="orb orb-1" style={{ width:500,height:500,top:'-15%',right:'-10%',opacity:0.15 }} />
      <div className="orb orb-2" style={{ width:350,height:350,bottom:'-5%',left:'-8%',opacity:0.12 }} />

      {/* Header */}
      <div style={{
        padding:'0 40px', height:58, borderBottom:'1px solid var(--glass-border)',
        display:'flex', justifyContent:'space-between', alignItems:'center',
        background:'rgba(7,7,26,0.8)', backdropFilter:'blur(16px)', position:'relative', zIndex:10,
      }}>
        <Logo />
        <button className="btn-glass" style={{ padding:'7px 14px', fontSize:12 }} onClick={onBack}>← Back</button>
      </div>

      {/* Form container */}
      <div style={{ flex:1, display:'flex', alignItems:'center', justifyContent:'center', padding:'60px 20px', position:'relative', zIndex:1 }}>
        <div style={{ width:'100%', maxWidth:500 }}>

          {/* Progress */}
          <div style={{ marginBottom:44 }}>
            <div style={{ display:'flex', justifyContent:'space-between', marginBottom:10 }}>
              <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)' }}>Step {step} of 2</span>
              <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--p3)' }}>{step===1?'Basic info':'Your profile'}</span>
            </div>
            <div style={{ height:2, background:'var(--glass-border)', borderRadius:999, overflow:'hidden' }}>
              <div style={{
                height:'100%', width:step===1?'50%':'100%',
                background:'var(--grad)', borderRadius:999,
                transition:'width .4s cubic-bezier(.22,1,.36,1)',
                boxShadow:'0 0 12px rgba(99,103,255,0.5)',
              }} />
            </div>
          </div>

          {/* STEP 1 */}
          {step===1 && (
            <div className="fu">
              <h1 style={{ fontSize:36, fontWeight:800, letterSpacing:'-0.035em', marginBottom:8 }}>
                Get Early Access
              </h1>
              <p style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:13, color:'var(--text2)', lineHeight:1.8, marginBottom:40 }}>
                Fill in your details. We'll personally send your first lead list within 24 hours.
              </p>

              {[
                { key:'name', label:'YOUR NAME *', placeholder:'Ansh Verma', type:'text' },
                { key:'email', label:'EMAIL ADDRESS *', placeholder:'your@email.com', type:'email' },
                { key:'instagram', label:'INSTAGRAM / PORTFOLIO (optional)', placeholder:'@yourhandle or portfolio link', type:'text' },
              ].map(f => (
                <div key={f.key} style={{ marginBottom:16 }}>
                  <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.14em', marginBottom:8 }}>{f.label}</label>
                  <input className={`field${errors[f.key]?' error':''}`} type={f.type} placeholder={f.placeholder}
                    value={form[f.key]} onChange={e=>set(f.key,e.target.value)} />
                  {errors[f.key] && <div className="err-msg">{errors[f.key]}</div>}
                </div>
              ))}

              <button className="btn-primary" style={{ width:'100%', justifyContent:'center', fontSize:15, marginTop:8 }} onClick={goNext}>
                Continue {Icons.arrow}
              </button>
            </div>
          )}

          {/* STEP 2 */}
          {step===2 && (
            <div className="fu">
              <h1 style={{ fontSize:36, fontWeight:800, letterSpacing:'-0.035em', marginBottom:8 }}>Your Profile</h1>
              <p style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:13, color:'var(--text2)', lineHeight:1.8, marginBottom:40 }}>
                Helps us match you with the right YouTube channels.
              </p>

              {[
                { key:'niche', label:'NICHE YOU EDIT FOR *', opts:NICHES },
                { key:'currentClients', label:'CURRENT CLIENTS', opts:['0 — Just starting','1–2 clients','3–5 clients','6+ clients'], vals:['0','1-2','3-5','6+'] },
                { key:'budget', label:'MONTHLY BUDGET FOR THIS TOOL', opts:['Under ₹999','₹999–₹1,999','₹2,000–₹4,999','₹5,000+'], vals:['under-999','999-1999','2000-4999','5000+'] },
              ].map(f => (
                <div key={f.key} style={{ marginBottom:16 }}>
                  <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.14em', marginBottom:8 }}>{f.label}</label>
                  <div style={{ position:'relative' }}>
                    <select className={`field${errors[f.key]?' error':''}`} value={form[f.key]} onChange={e=>set(f.key,e.target.value)} style={{ paddingRight:32 }}>
                      <option value="">Select…</option>
                      {f.opts.map((o,i)=><option key={o} value={f.vals?f.vals[i]:o}>{o}</option>)}
                    </select>
                    <span style={{ position:'absolute',right:12,top:'50%',transform:'translateY(-50%)',color:'var(--text3)',pointerEvents:'none',fontSize:11 }}>▾</span>
                  </div>
                  {errors[f.key] && <div className="err-msg">{errors[f.key]}</div>}
                </div>
              ))}

              <div style={{ marginBottom:36 }}>
                <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.14em', marginBottom:8 }}>
                  WHAT DO YOU NEED FROM LEADSENSE? *
                </label>
                <textarea className={`field${errors.lookingFor?' error':''}`}
                  placeholder="e.g. I edit gaming videos and need 2-3 long-term clients. Currently at ₹12k/month, want to hit ₹30k."
                  value={form.lookingFor} onChange={e=>set('lookingFor',e.target.value)} />
                {errors.lookingFor && <div className="err-msg">{errors.lookingFor}</div>}
              </div>

              <div style={{ display:'flex', gap:10 }}>
                <button className="btn-glass" onClick={goBack} style={{ flexShrink:0 }}>← Back</button>
                <button className="btn-primary" onClick={handleSubmit} disabled={loading} style={{ flex:1, justifyContent:'center' }}>
                  {loading ? <><span className="spinner" /> Submitting…</> : <>Submit & Get Access {Icons.arrow}</>}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

// ── Success Page ──
export function SuccessPage({ onBack, onScan }) {
  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', alignItems:'center', justifyContent:'center', padding:'40px 20px', position:'relative', overflow:'hidden' }}>
      <div className="orb orb-1" style={{ width:500,height:500,top:'50%',left:'50%',transform:'translate(-50%,-50%)',opacity:0.15 }} />

      <div className="fu" style={{ textAlign:'center', maxWidth:500, position:'relative', zIndex:1 }}>
        {/* Check icon */}
        <div style={{
          width:72, height:72, borderRadius:'50%',
          background:'rgba(99,103,255,0.12)', border:'1px solid rgba(99,103,255,0.4)',
          display:'grid', placeItems:'center', margin:'0 auto 32px',
          boxShadow:'0 0 40px rgba(99,103,255,0.25)',
        }}>
          <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="url(#cg)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12"/>
            <defs><linearGradient id="cg" x1="0" y1="0" x2="24" y2="0"><stop stopColor="#6367FF"/><stop offset="1" stopColor="#FFDBFD"/></linearGradient></defs>
          </svg>
        </div>

        <h1 style={{ fontSize:40, fontWeight:800, letterSpacing:'-0.035em', marginBottom:14 }}>
          You're on the list.
        </h1>
        <p style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:13, color:'var(--text2)', lineHeight:1.85, marginBottom:44 }}>
          {FOUNDER.name} will personally reach out within 24 hours with your first
          batch of scored YouTube leads. Get your pitch template ready. 🎬
        </p>

        {/* Next steps */}
        <div className="glass-glow" style={{ textAlign:'left', padding:24, marginBottom:28, border:'1px solid rgba(201,190,255,0.2)' }}>
          <div className="section-label" style={{ marginBottom:18 }}>WHAT HAPPENS NEXT</div>
          {[
            'Ansh reviews your niche preference',
            'We identify 25–50 matching YouTube channels',
            'You receive a scored, ready-to-pitch lead list',
            'You pitch, follow up, and close clients',
          ].map((s,i) => (
            <div key={i} style={{ display:'flex', gap:14, marginBottom:12, alignItems:'flex-start' }}>
              <div style={{
                width:24, height:24, borderRadius:'50%',
                background:'rgba(99,103,255,0.15)', border:'1px solid rgba(99,103,255,0.3)',
                display:'grid', placeItems:'center', flexShrink:0,
                fontFamily:'var(--mono)', fontSize:10, color:'var(--p3)',
              }}>{i+1}</div>
              <span style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:13, color:'var(--text2)', lineHeight:1.6, paddingTop:3 }}>{s}</span>
            </div>
          ))}
        </div>

        <div style={{ display:'flex', gap:10, justifyContent:'center', flexWrap:'wrap' }}>
          <button className="btn-primary" onClick={onScan}>Try the Scanner {Icons.arrow}</button>
          <button className="btn-glass" onClick={onBack}>← Back to Home</button>
        </div>

        <div style={{ marginTop:28, fontFamily:'var(--mono)', fontSize:11, color:'var(--text3)' }}>
          Questions? DM <a href={FOUNDER.instagram} target="_blank" rel="noopener noreferrer" style={{ color:'var(--p4)', textDecoration:'none' }}>@frame._.craftt</a>
        </div>
      </div>
    </div>
  )
}
