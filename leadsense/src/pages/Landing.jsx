// src/pages/Landing.jsx — Glass Theme Landing Page

import React from 'react'
import { FOUNDER, PRICING_PLANS } from '../config'
import { Navbar, Footer, Icons } from '../components/Shared'

export default function Landing({ onSignup, onAdmin, onScan, onPostGig, onBrowseGigs }) {
  const scrollTo = id => document.getElementById(id)?.scrollIntoView({ behavior:'smooth' })

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', overflowX:'hidden' }}>
      <Navbar onSignup={onSignup} onAdmin={onAdmin} onScan={onScan} onPostGig={onPostGig} onBrowseGigs={onBrowseGigs} />

      {/* ════════════════════════════════════
          HERO
      ════════════════════════════════════ */}
      <section className='hero-section' style={{ minHeight:'100vh', display:'flex', alignItems:'center', justifyContent:'center', padding:'120px 40px 80px', position:'relative', overflow:'hidden' }}>

        {/* Background orbs */}
        <div className="orb orb-1" style={{ width:520, height:520, top:'-10%', right:'-8%', opacity:0.18 }} />
        <div className="orb orb-2" style={{ width:400, height:400, bottom:'5%', left:'-6%', opacity:0.14 }} />
        <div className="orb orb-3" style={{ width:280, height:280, top:'40%', left:'25%', opacity:0.08 }} />

        {/* Subtle grid */}
        <div style={{
          position:'absolute', inset:0, pointerEvents:'none',
          backgroundImage:'linear-gradient(var(--glass-border) 1px,transparent 1px),linear-gradient(90deg,var(--glass-border) 1px,transparent 1px)',
          backgroundSize:'60px 60px', opacity:0.35,
        }} />

        <div style={{ maxWidth:960, margin:'0 auto', textAlign:'center', position:'relative', zIndex:1 }}>

          {/* Eyebrow pill */}
          <div className="fu1" style={{ display:'inline-flex', alignItems:'center', gap:8, marginBottom:36 }}>
            <div style={{
              display:'flex', alignItems:'center', gap:8,
              background:'rgba(99,103,255,0.12)', border:'1px solid rgba(99,103,255,0.3)',
              borderRadius:999, padding:'7px 18px',
              backdropFilter:'blur(10px)',
            }}>
              <span className="dot" />
              <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--p3)', letterSpacing:'0.04em' }}>
                AI-Powered · Built for Video Editors · YouTube Niche
              </span>
            </div>
          </div>

          {/* Headline */}
          <h1 className="fu2" style={{
            fontSize:'clamp(44px,8.5vw,96px)', fontWeight:800,
            lineHeight:0.95, letterSpacing:'-0.045em', marginBottom:28,
          }}>
            Stop Waiting<br />
            For Clients.<br />
            <span className="grad-text">Start Finding Them.</span>
          </h1>

          {/* Subheadline */}
          <p className="fu3" style={{
            fontFamily:'var(--mono)', fontWeight:300, fontSize:16,
            color:'var(--text2)', lineHeight:1.8, maxWidth:520,
            margin:'0 auto 48px',
          }}>
            LeadSense scans YouTube, scores every channel 0–100,
            and hands you a ready-to-pitch list — every month.
            No guessing. No wasted time.
          </p>

          {/* CTA buttons */}
          <div className="fu4" style={{ display:'flex', gap:14, flexWrap:'wrap', justifyContent:'center', marginBottom:64 }}>
            <button className="btn-primary" style={{ fontSize:16, padding:'16px 44px' }} onClick={onScan}>
              Try the Scanner Free {Icons.arrow}
            </button>
            <button className="btn-glass" style={{ fontSize:15, padding:'16px 32px' }} onClick={() => scrollTo('how')}>
              See how it works
            </button>
          </div>

          {/* Stats row */}
          <div className="fu5 hero-stats" style={{ display:'flex', gap:0, justifyContent:'center', flexWrap:'wrap' }}>
            {[
              { val:'0 – 100', label:'Lead scoring system' },
              { val:'Free',    label:'To get started today' },
              { val:'< 60s',   label:'First results delivered' },
            ].map(({ val, label }, i) => (
              <div key={label} style={{
                padding:'0 40px',
                borderRight: i < 2 ? '1px solid var(--glass-border)' : 'none',
              }}>
                <div style={{ fontSize:28, fontWeight:800, letterSpacing:'-0.03em', color:'var(--text)' }}>{val}</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text3)', marginTop:4 }}>{label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          PROBLEM
      ════════════════════════════════════ */}
      <section className='section-pad' style={{ padding:'90px 40px', borderTop:'1px solid var(--glass-border)', position:'relative' }}>
        <div className="orb orb-1" style={{ width:350,height:350,top:'20%',left:'-5%',opacity:0.1 }} />
        <div style={{ maxWidth:1140, margin:'0 auto' }}>
          <div className="section-label">THE PROBLEM</div>
          <h2 style={{ fontSize:'clamp(28px,4.5vw,54px)', fontWeight:800, letterSpacing:'-0.035em', marginBottom:56, lineHeight:1.05 }}>
            You're a great editor.<br />
            <span style={{ color:'var(--text2)' }}>Clients don't know you exist.</span>
          </h2>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(230px,1fr))', gap:14 }} className='grid-auto'>
            {[
              { icon:'📱', h:'DMs get buried',         b:'A YouTuber messages you. You reply 3 days later. They hired someone else that afternoon.' },
              { icon:'🔍', h:'No way to find leads',    b:'You scroll and hope. Thousands of channels need you — but there\'s no way to find them.' },
              { icon:'📝', h:'No follow-up system',     b:'You pitch 10 people, forget to follow up, and lose 7 who were actually ready to say yes.' },
              { icon:'💸', h:'Money walking out',       b:'Every missed lead = ₹5k–₹20k gone. Do that all year and it\'s lakhs of rupees lost.' },
            ].map(p => (
              <div key={p.h} className="glass" style={{ padding:24, position:'relative', overflow:'hidden' }}>
                {/* Gradient top-left corner accent */}
                <div style={{
                  position:'absolute', top:0, left:0, width:60, height:60,
                  background:'radial-gradient(circle at 0% 0%,rgba(99,103,255,0.2),transparent 70%)',
                  pointerEvents:'none',
                }} />
                <div style={{ fontSize:28, marginBottom:14 }}>{p.icon}</div>
                <div style={{ fontWeight:700, fontSize:15, marginBottom:8, letterSpacing:'-0.01em' }}>{p.h}</div>
                <div style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:12, color:'var(--text2)', lineHeight:1.75 }}>{p.b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          HOW IT WORKS
      ════════════════════════════════════ */}
      <section id="how" style={{ padding:'90px 40px', borderTop:'1px solid var(--glass-border)', position:'relative', background:'var(--bg2)' }}>
        <div className="orb orb-2" style={{ width:400,height:400,top:'10%',right:'-5%',opacity:0.12 }} />
        <div style={{ maxWidth:1140, margin:'0 auto' }}>
          <div className="section-label">HOW IT WORKS</div>
          <h2 style={{ fontSize:'clamp(28px,4vw,52px)', fontWeight:800, letterSpacing:'-0.035em', marginBottom:64, lineHeight:1.05 }}>
            From zero to pitched client<br />in under 5 minutes.
          </h2>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:24 }}>
            {[
              { n:'01', tag:'YOU TYPE',  icon:'⌨️', h:'Describe what you want', b:'Type "fitness coach with 20k subs posting inconsistently" or just pick a niche. LeadSense handles the rest.' },
              { n:'02', tag:'AI SCANS',  icon:'🤖', h:'We score every channel',  b:'5 signals analysed per channel: subscribers, upload frequency, editing quality, engagement, branding. Each gets a 0–100 score with a reason.' },
              { n:'03', tag:'YOU PITCH', icon:'🚀', h:'Hit Write Pitch and close', b:'Click Write Pitch and get a personalised cold email in seconds. Save leads, track status, export to CSV.' },
            ].map((s, i) => (
              <div key={s.n} className="glass-glow" style={{ padding:28 }}>
                {/* Step number */}
                <div style={{
                  fontFamily:'var(--mono)', fontSize:72, fontWeight:400,
                  letterSpacing:'-0.06em', lineHeight:1,
                  background:'var(--grad-soft)',
                  WebkitBackgroundClip:'text', WebkitTextFillColor:'transparent',
                  backgroundClip:'text',
                  marginBottom:14, opacity:0.5,
                }}>
                  {s.n}
                </div>
                <div style={{ fontSize:28, marginBottom:10 }}>{s.icon}</div>
                <div className="section-label" style={{ marginBottom:8 }}>{s.tag}</div>
                <div style={{ fontSize:18, fontWeight:700, letterSpacing:'-0.02em', marginBottom:10 }}>{s.h}</div>
                <div style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:13, color:'var(--text2)', lineHeight:1.75 }}>{s.b}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop:56 }}>
            <button className="btn-primary" onClick={onScan} style={{ fontSize:15, padding:'15px 40px' }}>
              Try It Now — Free {Icons.arrow}
            </button>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          FEATURES
      ════════════════════════════════════ */}
      <section id="features" style={{ padding:'90px 40px', borderTop:'1px solid var(--glass-border)', position:'relative' }}>
        <div className="orb orb-3" style={{ width:320,height:320,bottom:'10%',right:'10%',opacity:0.1 }} />
        <div style={{ maxWidth:1140, margin:'0 auto' }}>
          <div className="section-label">WHAT YOU GET</div>
          <h2 style={{ fontSize:'clamp(28px,4vw,52px)', fontWeight:800, letterSpacing:'-0.035em', marginBottom:56 }}>
            Everything you need<br />to land your next client.
          </h2>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(250px,1fr))', gap:14 }}>
            {[
              { icon:'🎯', h:'AI Lead Scoring',       b:'Every channel gets a 0–100 score based on 5 signals. You know exactly who to pitch first.' },
              { icon:'✍️', h:'Instant Pitch Writer',  b:'Click "Write Pitch" on any lead — get a personalised cold email in seconds. No blank page.' },
              { icon:'🔖', h:'Niche Filters',          b:'Filter by gaming, fitness, finance, tech. Find channels that actually need YOUR editing style.' },
              { icon:'📊', h:'Channel Analytics',      b:'Subscriber count, upload frequency, engagement rate, avg views — all in one clean view.' },
              { icon:'📋', h:'Save & Track Leads',     b:'Save promising channels, mark them contacted or converted, never lose a prospect again.' },
              { icon:'📥', h:'CSV Export',             b:'Download everything anytime. Your data, your control. No lock-in. Works with any CRM.' },
            ].map(f => (
              <div key={f.h} className="glass" style={{ padding:22 }}>
                <div style={{
                  width:44, height:44, borderRadius:12,
                  background:'rgba(99,103,255,0.12)', border:'1px solid rgba(99,103,255,0.2)',
                  display:'flex', alignItems:'center', justifyContent:'center',
                  fontSize:22, marginBottom:16,
                }}>
                  {f.icon}
                </div>
                <div style={{ fontWeight:700, fontSize:14, marginBottom:7, letterSpacing:'-0.01em' }}>{f.h}</div>
                <div style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:12, color:'var(--text2)', lineHeight:1.75 }}>{f.b}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          PRICING
      ════════════════════════════════════ */}
      <section id="pricing" style={{ padding:'90px 40px', borderTop:'1px solid var(--glass-border)', background:'var(--bg2)', position:'relative' }}>
        <div className="orb orb-1" style={{ width:380,height:380,top:'-10%',left:'30%',opacity:0.1 }} />
        <div style={{ maxWidth:1140, margin:'0 auto' }}>
          <div className="section-label">PRICING</div>
          <h2 style={{ fontSize:'clamp(28px,4vw,52px)', fontWeight:800, letterSpacing:'-0.035em', marginBottom:10 }}>
            Simple. No tricks.
          </h2>
          <p style={{ fontFamily:'var(--mono)', fontSize:13, color:'var(--text2)', marginBottom:56 }}>
            One closed client pays for 6–12 months. Do the math.
          </p>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))', gap:16, maxWidth:900 }}>
            {PRICING_PLANS.map(plan => (
              <div key={plan.id} style={{ position:'relative' }}>
                {/* Popular highlight */}
                {plan.popular && (
                  <div style={{
                    position:'absolute', top:-12, left:'50%', transform:'translateX(-50%)',
                    background:'var(--grad)', color:'#fff',
                    fontFamily:'var(--mono)', fontSize:9, fontWeight:700,
                    padding:'4px 16px', borderRadius:999, letterSpacing:'0.1em',
                    whiteSpace:'nowrap', zIndex:1,
                  }}>
                    MOST POPULAR
                  </div>
                )}
                <div className={plan.popular ? 'glass-glow' : 'glass'} style={{
                  padding:'28px 24px',
                  border: plan.popular ? '1px solid rgba(99,103,255,0.45)' : '1px solid var(--glass-border)',
                  boxShadow: plan.popular ? '0 0 40px rgba(99,103,255,0.2)' : 'none',
                  animation: plan.popular ? 'borderPulse 3s ease-in-out infinite' : 'none',
                }}>
                  <div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--text3)', letterSpacing:'0.12em', marginBottom:10 }}>
                    {plan.name.toUpperCase()}
                  </div>
                  <div style={{ display:'flex', alignItems:'baseline', gap:4, marginBottom:6 }}>
                    <span style={{ fontSize:44, fontWeight:800, letterSpacing:'-0.04em', color: plan.popular ? 'var(--p3)' : 'var(--text)' }}>
                      {plan.price}
                    </span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text3)' }}>{plan.period}</span>
                  </div>
                  <div style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)', marginBottom:24 }}>{plan.desc}</div>

                  <div style={{ borderTop:'1px solid var(--glass-border)', paddingTop:18, marginBottom:24 }}>
                    {plan.features.map(f => (
                      <div key={f} style={{ display:'flex', gap:10, marginBottom:10, alignItems:'flex-start' }}>
                        <span style={{ color:'var(--p3)', flexShrink:0, marginTop:2 }}>{Icons.check}</span>
                        <span style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)', lineHeight:1.55 }}>{f}</span>
                      </div>
                    ))}
                  </div>

                  <button
                    className={plan.popular ? 'btn-primary' : 'btn-glass'}
                    style={{ width:'100%', justifyContent:'center' }}
                    onClick={onSignup}
                  >
                    {plan.cta}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* ════════════════════════════════════
          GIG BOARD — For Video Editors
      ════════════════════════════════════ */}
      <section style={{ padding:'90px 40px', borderTop:'1px solid var(--glass-border)', position:'relative' }}>
        <div className="orb orb-2" style={{ width:400,height:400,bottom:0,right:'-5%',opacity:0.1 }} />
        <div style={{ maxWidth:1140, margin:'0 auto', position:'relative', zIndex:1 }}>
          <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-end', flexWrap:'wrap', gap:20, marginBottom:56 }}>
            <div>
              <div className="section-label">FOR EDITORS & CREATORS</div>
              <h2 style={{ fontSize:'clamp(28px,4vw,52px)', fontWeight:800, letterSpacing:'-0.035em', lineHeight:1.05 }}>
                Two sides.<br />One platform.
              </h2>
            </div>
            <button className="btn-glass" onClick={onBrowseGigs} style={{ fontSize:13, padding:'12px 24px', whiteSpace:'nowrap' }}>
              Browse All Editors →
            </button>
          </div>

          <div style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit,minmax(280px,1fr))', gap:14 }}>
            {/* Card: For Editors */}
            <div className="glass-glow" style={{ padding:32, border:'1px solid rgba(99,103,255,0.3)' }}>
              <div style={{ fontSize:42, marginBottom:20 }}>🎬</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--p2)', letterSpacing:'0.14em', marginBottom:12 }}>FOR VIDEO EDITORS</div>
              <h3 style={{ fontSize:22, fontWeight:800, letterSpacing:'-0.02em', marginBottom:12, lineHeight:1.1 }}>
                Post your gig.<br />Get a shareable link.
              </h3>
              <p style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:12, color:'var(--text2)', lineHeight:1.75, marginBottom:24 }}>
                Create your editor profile in 3 minutes. Get a link like
                leadsense.app?gig=yourname. Put it in your Instagram bio.
                Let clients come to you.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:28 }}>
                {['No login required','Profile live instantly','Shareable link you own','Free forever'].map(f => (
                  <div key={f} style={{ display:'flex', gap:10, alignItems:'center' }}>
                    <span style={{ color:'var(--p3)', fontSize:12 }}>✓</span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)' }}>{f}</span>
                  </div>
                ))}
              </div>
              <button className="btn-primary" onClick={onPostGig} style={{ width:'100%', justifyContent:'center', fontSize:14 }}>
                Post Your Gig Free →
              </button>
            </div>

            {/* Card: For YouTubers */}
            <div className="glass" style={{ padding:32 }}>
              <div style={{ fontSize:42, marginBottom:20 }}>🎥</div>
              <div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--p4)', letterSpacing:'0.14em', marginBottom:12 }}>FOR YOUTUBE CREATORS</div>
              <h3 style={{ fontSize:22, fontWeight:800, letterSpacing:'-0.02em', marginBottom:12, lineHeight:1.1 }}>
                Find your next<br />video editor today.
              </h3>
              <p style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:12, color:'var(--text2)', lineHeight:1.75, marginBottom:24 }}>
                Browse skilled editors who specialise in your niche.
                See their rates, turnaround time, portfolio, and past work.
                Contact them directly — no middleman.
              </p>
              <div style={{ display:'flex', flexDirection:'column', gap:8, marginBottom:28 }}>
                {['No signup needed','Filter by niche','See rates upfront','Direct contact'].map(f => (
                  <div key={f} style={{ display:'flex', gap:10, alignItems:'center' }}>
                    <span style={{ color:'var(--p4)', fontSize:12 }}>✓</span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)' }}>{f}</span>
                  </div>
                ))}
              </div>
              <button className="btn-glass" onClick={onBrowseGigs} style={{ width:'100%', justifyContent:'center', fontSize:14 }}>
                Browse Editors →
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ════════════════════════════════════
          FINAL CTA
      ════════════════════════════════════ */}
      <section style={{ padding:'110px 40px', borderTop:'1px solid var(--glass-border)', textAlign:'center', position:'relative', overflow:'hidden' }}>
        <div className="orb orb-1" style={{ width:600,height:600,top:'50%',left:'50%',transform:'translate(-50%,-50%)',opacity:0.12 }} />
        <div style={{ maxWidth:680, margin:'0 auto', position:'relative', zIndex:1 }}>

          {/* Glass card wrapper */}
          <div className="glass-glow cta-card" style={{ padding:'60px 48px', border:'1px solid rgba(201,190,255,0.2)' }}>
            <div className="section-label" style={{ justifyContent:'center', marginBottom:20 }}>GET STARTED</div>
            <h2 style={{
              fontSize:'clamp(30px,5vw,60px)', fontWeight:800,
              letterSpacing:'-0.04em', lineHeight:1.05, marginBottom:18,
            }}>
              Your next client is already<br />
              on YouTube.<br />
              <span className="grad-text">Go get them.</span>
            </h2>
            <p style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:13, color:'var(--text2)', lineHeight:1.85, marginBottom:36 }}>
              Try LeadSense free. No credit card. No signup required.<br />
              Just type what you're looking for and get scored leads in seconds.
            </p>
            <button className="btn-primary" style={{ fontSize:17, padding:'18px 52px' }} onClick={onScan}>
              Start Scanning — Free {Icons.arrow}
            </button>

            <div style={{ marginTop:28, fontFamily:'var(--mono)', fontSize:12, color:'var(--text3)' }}>
              Questions? DM{' '}
              <a href={FOUNDER.instagram} target="_blank" rel="noopener noreferrer" style={{ color:'var(--p4)', textDecoration:'none' }}>
                @frame._.craftt
              </a>
              {' '}or email{' '}
              <a href={`mailto:${FOUNDER.email}`} style={{ color:'var(--p3)', textDecoration:'none' }}>
                {FOUNDER.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer onAdmin={onAdmin} />
    </div>
  )
}
