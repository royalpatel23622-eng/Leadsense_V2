// src/pages/Scanner.jsx — Fixed mail function + target subs input

import React, { useState, useEffect, useCallback } from 'react'
import { NICHES, STORAGE_KEYS } from '../config'
import { searchYouTube } from '../utils/youtubeApi'
import { generatePitch, generatePitchVariant } from '../utils/pitchWriter'
import { PageHeader, LeadCard, Footer, Icons } from '../components/Shared'

export default function Scanner({ onBack, onAdmin }) {
  const [tab,          setTab]          = useState('scan')
  const [loading,      setLoading]      = useState(false)
  const [error,        setError]        = useState('')
  const [query,        setQuery]        = useState('')
  const [niche,        setNiche]        = useState('')
  const [minSubs,      setMinSubs]      = useState('')
  const [maxSubs,      setMaxSubs]      = useState('')
  const [targetSubs,   setTargetSubs]   = useState('')  // NEW: proximity scoring target
  const [filter,       setFilter]       = useState('all')
  const [leads,        setLeads]        = useState([])
  const [savedLeads,   setSavedLeads]   = useState([])
  const [pitchModal,   setPitchModal]   = useState(null)
  const [pitchContent, setPitchContent] = useState('')
  const [pitchLoading, setPitchLoading] = useState(false)
  const [sendingMail,  setSendingMail]  = useState(false)
  const [mailSent,     setMailSent]     = useState(false)

  useEffect(() => {
    try { setSavedLeads(JSON.parse(localStorage.getItem(STORAGE_KEYS.savedLeads) || '[]')) } catch {}
  }, [])

  const persistSaved = useCallback(arr => {
    localStorage.setItem(STORAGE_KEYS.savedLeads, JSON.stringify(arr))
  }, [])

  const handleSave = lead => {
    setSavedLeads(prev => {
      const already = prev.some(l => l.id === lead.id)
      const updated = already
        ? prev.filter(l => l.id !== lead.id)
        : [...prev, { ...lead, status:'new', savedAt: new Date().toISOString() }]
      persistSaved(updated)
      return updated
    })
  }

  const handleStatusChange = (id, status) => {
    setSavedLeads(prev => {
      const updated = prev.map(l => l.id === id ? { ...l, status } : l)
      persistSaved(updated)
      return updated
    })
  }

  const isLeadSaved = id => savedLeads.some(l => l.id === id)

  const runScan = async () => {
    if (!query && !niche) { setError('Enter a search query or select a niche.'); return }
    setError(''); setLoading(true); setLeads([])

    const filters = {}
    if (minSubs)    filters.minSubs    = parseInt(minSubs.replace(/,/g,''))
    if (maxSubs)    filters.maxSubs    = parseInt(maxSubs.replace(/,/g,''))
    if (targetSubs) filters.targetSubs = parseInt(targetSubs.replace(/,/g,''))

    let results = []

    // Attempt 1: full search with all filters
    try { results = await searchYouTube(query, niche, filters) }
    catch (e) { console.warn('[Scanner] attempt 1 failed:', e.message) }

    // Attempt 2: retry with no sub filters if empty
    if (!results || results.length === 0) {
      try { results = await searchYouTube(query || niche, '', {}) }
      catch (e) { console.warn('[Scanner] attempt 2 failed:', e.message) }
    }

    if (results && results.length > 0) {
      setLeads(results); setError('')
    } else {
      setError('Try a different term. Examples: gaming, fitness, cooking, tech')
    }
    setLoading(false)
  }

  // ── Write Pitch — local generator, no API needed ──
  const [pitchVariant, setPitchVariant] = useState(0)

  const handleWritePitch = lead => {
    setPitchModal(lead)
    setMailSent(false)
    setPitchVariant(0)
    // Generate instantly with local writer — no network call
    const pitch = generatePitch(lead)
    setPitchContent(pitch)
    setPitchLoading(false)
  }

  const handleRegeneratePitch = () => {
    const next = pitchVariant + 1
    setPitchVariant(next)
    const pitch = generatePitchVariant(pitchModal, next)
    setPitchContent(pitch)
  }

  // ── Send Email — reliable mailto via hidden <a> click ──
  const handleSendEmail = () => {
    const lead    = pitchModal
    const toEmail = lead?.contacts?.email || ''
    if (!toEmail) {
      alert('No email found for this channel. Copy the pitch and DM them on Instagram or leave a YouTube comment.')
      return
    }
    // Create real anchor and click — this is what browsers always allow
    const a = document.createElement('a')
    a.href  = 'mailto:' + toEmail.trim()
            + '?subject=' + encodeURIComponent('Video Editing Collaboration — ' + lead.channelName)
            + '&body='    + encodeURIComponent(pitchContent)
    a.style.display = 'none'
    document.body.appendChild(a)
    a.click()
    setTimeout(() => { if (a.parentNode) document.body.removeChild(a) }, 500)
    setMailSent(true)
    setTimeout(() => setMailSent(false), 4000)
  }

  const filteredLeads = leads.filter(l => {
    if (filter === 'hot')  return l.score >= 80
    if (filter === 'good') return l.score >= 60 && l.score < 80
    if (filter === 'low')  return l.score < 60
    return true
  })

  const stats = {
    total: leads.length,
    hot:   leads.filter(l => l.score >= 80).length,
    avg:   leads.length ? Math.round(leads.reduce((a,b) => a+b.score, 0) / leads.length) : 0,
    saved: savedLeads.length,
  }

  const exportCSV = () => {
    if (!savedLeads.length) { alert('No saved leads to export.'); return }
    const headers = ['Channel','Subscribers','Niche','Upload Freq','Avg Views','Score','Email','Instagram','Status','Saved At']
    const rows = savedLeads.map(l => [
      l.channelName, l.subscribers, l.niche, l.uploadFreq, l.avgViews, l.score,
      l.contacts?.email||'', l.contacts?.instagram||'',
      l.status||'new', new Date(l.savedAt||Date.now()).toLocaleDateString('en-IN')
    ])
    const csv = [headers,...rows].map(r => r.map(c => `"${String(c||'').replace(/"/g,'""')}"`).join(',')).join('\n')
    const a = Object.assign(document.createElement('a'), {
      href: URL.createObjectURL(new Blob([csv],{type:'text/csv'})),
      download: `leadsense_${Date.now()}.csv`
    })
    a.click()
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)' }}>
      <div className="orb orb-1" style={{ width:400,height:400,top:0,right:'-5%',opacity:0.11,position:'fixed',zIndex:0 }} />
      <div className="orb orb-2" style={{ width:300,height:300,bottom:'10%',left:'-5%',opacity:0.09,position:'fixed',zIndex:0 }} />

      <div style={{ position:'relative', zIndex:1 }}>
        <PageHeader onBack={onBack} rightContent={
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span className="dot" />
            <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)' }}>AI Scanner</span>
          </div>
        } />

        <div className='scanner-wrap' style={{ maxWidth:900, margin:'0 auto', padding:'32px 20px 80px' }}>

          {/* Tab switcher */}
          <div className='tab-switcher' style={{ display:'flex', background:'var(--glass)', border:'1px solid var(--glass-border)', borderRadius:'var(--r-md)', padding:4, gap:4, marginBottom:28, width:'fit-content', backdropFilter:'blur(12px)' }}>
            {[['scan','Scan Leads'],['saved',`Saved (${savedLeads.length})`]].map(([val,label]) => (
              <button key={val} onClick={()=>setTab(val)} style={{
                padding:'9px 24px', border:'none',
                background: tab===val ? 'var(--grad)' : 'transparent',
                color: tab===val ? '#fff' : 'var(--text2)',
                fontFamily:'var(--sans)', fontWeight:700, fontSize:13,
                cursor:'pointer', transition:'all .2s', borderRadius:'var(--r-sm)',
                boxShadow: tab===val ? '0 4px 20px rgba(99,103,255,0.4)' : 'none',
              }}>
                {label}
              </button>
            ))}
          </div>

          {/* ════ SCAN TAB ════ */}
          {tab==='scan' && (<>

            {/* Search form */}
            <div className="glass" style={{ padding:22, marginBottom:22 }}>

              {/* Main query + scan button */}
              <div style={{ marginBottom:14 }}>
                <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.14em', marginBottom:8 }}>
                  DESCRIBE THE CHANNELS YOU WANT
                </label>
                <div style={{ display:'flex', gap:10 }}>
                  <input className="field" value={query}
                    onChange={e=>setQuery(e.target.value)}
                    onKeyDown={e=>e.key==='Enter'&&runScan()}
                    placeholder='"fitness coach" or "gaming bad editing" or "finance beginner"'
                    style={{ flex:1 }} />
                  <button className="btn-primary" onClick={runScan} disabled={loading} style={{ flexShrink:0, padding:'12px 26px' }}>
                    {loading
                      ? <><span className="spinner" style={{ borderTopColor:'#000' }} /> Scanning</>
                      : <>{Icons.search} Scan</>}
                  </button>
                </div>
              </div>

              {/* Filters row */}
              <div className='filter-grid' style={{ display:'grid', gridTemplateColumns:'repeat(auto-fit, minmax(140px,1fr))', gap:10 }}>
                {/* Niche */}
                <div>
                  <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.12em', marginBottom:7 }}>NICHE</label>
                  <div style={{ position:'relative' }}>
                    <select className="field" value={niche} onChange={e=>setNiche(e.target.value)}
                      style={{ paddingRight:28, background:'#0f0f28', color:'var(--text)', fontSize:13 }}>
                      <option value="" style={{ background:'#0f0f28', color:'var(--text)' }}>— Any niche —</option>
                      <optgroup label="🎮 Entertainment" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['Gaming','Comedy & Entertainment','Music & Artists','Dance & Performing Arts','Reaction & Commentary','Streaming & Twitch'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                      <optgroup label="🌍 Lifestyle" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['Lifestyle & Vlog','Travel & Adventure','Food & Cooking','Fashion & Beauty','Pets & Animals'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                      <optgroup label="💼 Business & Finance" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['Finance & Business','Investing & Stocks','Crypto & Web3','Real Estate','Marketing & Social Media','Entrepreneurship & Startups','Career & Job Tips'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                      <optgroup label="📚 Education" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['Education & Tutorials','Coding & Programming','AI & Machine Learning','Productivity & Study','YouTube Tips & Growth'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                      <optgroup label="💪 Health & Sport" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['Fitness & Health','Yoga & Wellness','Sports & Athletics','Nutrition & Diet','Mental Health'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                      <optgroup label="🔧 Tech & Gear" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['Tech & Reviews','Gadgets & Unboxing','Cars & Automotive','Photography & Videography'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                      <optgroup label="🧠 Personal Dev" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['Motivation & Self-Help','Relationships & Dating','Spirituality & Mindset'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                      <optgroup label="🎨 Creative" style={{ background:'#0f0f28', color:'var(--p3)' }}>
                        {['DIY & Crafts','Podcasting','Kids & Family','Science & Nature','History & Documentary','News & Politics','Other'].map(n=><option key={n} value={n} style={{ background:'#0f0f28', color:'var(--text)' }}>{n}</option>)}
                      </optgroup>
                    </select>
                    <span style={{ position:'absolute',right:10,top:'50%',transform:'translateY(-50%)',color:'var(--text3)',pointerEvents:'none',fontSize:10 }}>▾</span>
                  </div>
                </div>

                {/* Target subs — proximity scoring */}
                <div>
                  <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.12em', marginBottom:7 }}>
                    TARGET SUBS
                    <span style={{ color:'var(--p2)', marginLeft:5 }}>★ proximity score</span>
                  </label>
                  <input className="field" placeholder="e.g. 20000"
                    value={targetSubs} onChange={e=>setTargetSubs(e.target.value)}
                    title="Channels closest to this subscriber count get bonus points" />
                </div>

                {/* Min subs */}
                <div>
                  <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.12em', marginBottom:7 }}>MIN SUBS</label>
                  <input className="field" placeholder="e.g. 5000" value={minSubs} onChange={e=>setMinSubs(e.target.value)} />
                </div>

                {/* Max subs */}
                <div>
                  <label style={{ display:'block', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.12em', marginBottom:7 }}>MAX SUBS</label>
                  <input className="field" placeholder="e.g. 100000" value={maxSubs} onChange={e=>setMaxSubs(e.target.value)} />
                </div>
              </div>

              {/* Scoring info note */}
              {targetSubs && (
                <div style={{ marginTop:10, padding:'8px 12px', background:'rgba(99,103,255,0.08)', border:'1px solid rgba(99,103,255,0.2)', borderRadius:'var(--r-sm)', fontFamily:'var(--mono)', fontSize:11, color:'var(--p3)' }}>
                  🎯 Proximity scoring active — channels near {parseInt(targetSubs.replace(/,/g,'')).toLocaleString()} subscribers get up to +35 bonus points
                </div>
              )}

              {error && <div className="err-msg" style={{ marginTop:10 }}>⚠ {error}</div>}
            </div>

            {/* Stats */}
            {leads.length > 0 && (
              <div className='stats-grid' style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:18 }}>
                {[
                  { val:stats.total, label:'Found',    color:'var(--p3)' },
                  { val:stats.hot,   label:'🔥 Hot',   color:'var(--p4)' },
                  { val:stats.avg,   label:'Avg Score', color:'var(--p2)' },
                  { val:stats.saved, label:'Saved',     color:'#4ade80' },
                ].map(s=>(
                  <div key={s.label} className="glass" style={{ padding:'13px', textAlign:'center' }}>
                    <div style={{ fontSize:24, fontWeight:800, color:s.color, letterSpacing:'-0.03em' }}>{s.val}</div>
                    <div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--text3)', marginTop:3 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {/* Source indicator — tells user if using YouTube API or local generator */}
            {leads.length > 0 && (
              <div style={{ marginBottom:10, display:'flex', alignItems:'center', gap:8 }}>
                {leads[0]?.source === 'youtube' ? (
                  <span style={{ fontFamily:'var(--mono)', fontSize:10, padding:'3px 10px', borderRadius:999, background:'rgba(74,222,128,0.1)', border:'1px solid rgba(74,222,128,0.2)', color:'#4ade80' }}>
                    ✓ Real YouTube channels
                  </span>
                ) : (
                  <span style={{ fontFamily:'var(--mono)', fontSize:10, padding:'3px 10px', borderRadius:999, background:'rgba(132,148,255,0.1)', border:'1px solid rgba(132,148,255,0.2)', color:'var(--p2)' }}>
                    ✦ AI-generated leads · <span style={{ color:'var(--text3)' }}>add YouTube API key for real channels</span>
                  </span>
                )}
              </div>
            )}

            {/* Filter chips */}
            {leads.length > 0 && (
              <div style={{ display:'flex', gap:7, marginBottom:14, flexWrap:'wrap', alignItems:'center' }}>
                <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text3)' }}>Filter:</span>
                {[
                  ['all',  `All (${leads.length})`],
                  ['hot',  `🔥 Hot 80+ (${leads.filter(l=>l.score>=80).length})`],
                  ['good', `Good 60–79 (${leads.filter(l=>l.score>=60&&l.score<80).length})`],
                  ['low',  `Low <60 (${leads.filter(l=>l.score<60).length})`],
                ].map(([val,label])=>(
                  <button key={val} onClick={()=>setFilter(val)} style={{
                    padding:'4px 13px', borderRadius:999,
                    border:`1px solid ${filter===val?'var(--p2)':'var(--glass-border)'}`,
                    background: filter===val ? 'rgba(132,148,255,0.15)' : 'var(--glass)',
                    color: filter===val ? 'var(--p3)' : 'var(--text2)',
                    fontFamily:'var(--mono)', fontSize:11, cursor:'pointer', transition:'all .15s',
                  }}>
                    {label}
                  </button>
                ))}
              </div>
            )}

            {/* Results */}
            {loading ? (
              <div>
                {[1,2,3,4].map(i=>(
                  <div key={i} className="glass" style={{ marginBottom:8, padding:18 }}>
                    <div style={{ display:'flex', gap:12, alignItems:'center' }}>
                      <div className="skeleton" style={{ width:42,height:42,borderRadius:'50%' }} />
                      <div style={{ flex:1 }}>
                        <div className="skeleton" style={{ height:13,width:'40%',marginBottom:8 }} />
                        <div className="skeleton" style={{ height:10,width:'60%' }} />
                      </div>
                      <div className="skeleton" style={{ width:50,height:34,borderRadius:10 }} />
                    </div>
                  </div>
                ))}
              </div>
            ) : filteredLeads.length > 0 ? (
              filteredLeads.map((lead,i)=>(
                <LeadCard key={lead.id} lead={lead} index={i}
                  onSave={handleSave} isSaved={isLeadSaved(lead.id)}
                  onWritePitch={handleWritePitch} />
              ))
            ) : leads.length===0 ? (
              <div style={{ textAlign:'center', padding:'72px 20px' }}>
                <div style={{ width:70,height:70,borderRadius:'50%',background:'rgba(99,103,255,0.1)',border:'1px solid var(--glass-border)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:30,margin:'0 auto 20px' }}>🔍</div>
                <div style={{ fontWeight:700, fontSize:17, color:'var(--text)', marginBottom:8 }}>Ready to find leads</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:13, color:'var(--text2)', lineHeight:1.75, maxWidth:420, margin:'0 auto' }}>
                  Type what kind of YouTube channels you're looking for.<br />
                  Example: <span style={{ color:'var(--p3)' }}>"fitness coach inconsistent uploads"</span>
                </div>
              </div>
            ) : (
              <div style={{ textAlign:'center', padding:'36px 20px', color:'var(--text2)', fontFamily:'var(--mono)', fontSize:13 }}>
                No leads match this filter. Try "All".
              </div>
            )}
          </>)}

          {/* ════ SAVED TAB ════ */}
          {tab==='saved' && (<>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:18 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:17 }}>Saved Leads</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)', marginTop:3 }}>{savedLeads.length} lead{savedLeads.length!==1?'s':''} saved</div>
              </div>
              {savedLeads.length>0 && (
                <button className="btn-glass" style={{ padding:'8px 14px', fontSize:12 }} onClick={exportCSV}>
                  {Icons.export} Export CSV
                </button>
              )}
            </div>

            {savedLeads.length>0 && (
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:18 }}>
                {[
                  { val:savedLeads.filter(l=>l.status==='new'||!l.status).length,  label:'New',       color:'var(--p3)' },
                  { val:savedLeads.filter(l=>l.status==='contacted').length,         label:'Contacted', color:'var(--p4)' },
                  { val:savedLeads.filter(l=>l.status==='converted').length,         label:'Converted', color:'#4ade80' },
                ].map(s=>(
                  <div key={s.label} className="glass" style={{ padding:13, textAlign:'center' }}>
                    <div style={{ fontSize:24, fontWeight:800, color:s.color }}>{s.val}</div>
                    <div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--text3)', marginTop:3 }}>{s.label}</div>
                  </div>
                ))}
              </div>
            )}

            {savedLeads.length>0 ? savedLeads.map((lead,i)=>(
              <LeadCard key={lead.id} lead={lead} index={i}
                onSave={handleSave} isSaved={true}
                onWritePitch={handleWritePitch}
                showStatus={true} onStatusChange={handleStatusChange} />
            )) : (
              <div style={{ textAlign:'center', padding:'72px 20px' }}>
                <div style={{ fontSize:44, marginBottom:14 }}>📋</div>
                <div style={{ fontWeight:700, fontSize:17, color:'var(--text)', marginBottom:8 }}>No saved leads yet</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:13, color:'var(--text2)' }}>
                  Scan leads and click "Save Lead" on the ones you want to pitch.
                </div>
              </div>
            )}
          </>)}
        </div>

        <Footer />
      </div>

      {/* ══════════════════════════════════════
          PITCH WRITER MODAL — Fixed mail function
      ══════════════════════════════════════ */}
      {pitchModal && (
        <div className='pitch-modal' style={{
          position:'fixed', inset:0, zIndex:200,
          background:'rgba(7,7,26,0.82)', backdropFilter:'blur(8px)',
          display:'flex', alignItems:'center', justifyContent:'center', padding:20,
        }} onClick={()=>setPitchModal(null)}>
          <div className="glass-glow pitch-modal-inner" style={{
            maxWidth:620, width:'100%', padding:28,
            maxHeight:'88vh', overflowY:'auto',
            border:'1px solid rgba(201,190,255,0.25)',
          }} onClick={e=>e.stopPropagation()}>

            {/* Modal header */}
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'flex-start', marginBottom:18 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:16, marginBottom:4 }}>
                  ✍️ Pitch — {pitchModal.channelName}
                </div>
                <div style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)', display:'flex', gap:10, flexWrap:'wrap' }}>
                  <span>{pitchModal.subscribers} subs</span>
                  <span>·</span>
                  <span>{pitchModal.niche}</span>
                  {pitchModal.contacts?.email && (
                    <>
                      <span>·</span>
                      <span style={{ color:'var(--p3)' }}>📧 {pitchModal.contacts.email}</span>
                    </>
                  )}
                </div>
              </div>
              <button onClick={()=>setPitchModal(null)} style={{ background:'transparent', border:'none', color:'var(--text2)', fontSize:22, cursor:'pointer', padding:'0 4px', lineHeight:1 }}>×</button>
            </div>

            {pitchLoading ? (
              <div style={{ textAlign:'center', padding:'44px 20px' }}>
                <div className="spinner" style={{ margin:'0 auto 14px', borderTopColor:'var(--p3)' }} />
                <div style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)' }}>Writing your personalised pitch…</div>
              </div>
            ) : (
              <>
                {/* Pitch text */}
                <div style={{
                  fontFamily:'var(--mono)', fontWeight:300, fontSize:13,
                  lineHeight:1.85, color:'var(--text)',
                  background:'rgba(99,103,255,0.05)', border:'1px solid var(--glass-border)',
                  borderRadius:'var(--r-sm)', padding:'16px 18px', marginBottom:16,
                  whiteSpace:'pre-wrap', userSelect:'text',
                }}>
                  {pitchContent}
                </div>

                {/* Action buttons */}
                <div style={{ display:'flex', gap:8, flexWrap:'wrap' }}>

                  {/* SEND EMAIL — opens mail client with pitch pre-filled */}
                  {pitchModal.contacts?.email ? (
                    <button
                      className="btn-primary"
                      style={{ flex:1, justifyContent:'center', fontSize:13 }}
                      onClick={handleSendEmail}
                      disabled={sendingMail}
                    >
                      {mailSent
                        ? <>{Icons.check} Email Client Opened!</>
                        : <>{Icons.mail} Send Email to {pitchModal.contacts.email}</>
                      }
                    </button>
                  ) : (
                    // No email found — show copy button as primary
                    <button className="btn-primary" style={{ flex:1, justifyContent:'center', fontSize:13 }}
                      onClick={()=>{
                        navigator.clipboard.writeText(pitchContent)
                          .then(()=>alert('Copied! Now send via YouTube comment or Instagram DM.'))
                          .catch(()=>alert('Please select and copy the text manually.'))
                      }}>
                      📋 Copy Pitch (no email found)
                    </button>
                  )}

                  {/* Copy to clipboard */}
                  {pitchModal.contacts?.email && (
                    <button className="btn-glass" style={{ fontSize:13, padding:'12px 16px' }}
                      onClick={()=>{
                        navigator.clipboard.writeText(pitchContent)
                          .then(()=>alert('Copied!'))
                          .catch(()=>alert('Select and copy manually.'))
                      }}>
                      📋 Copy
                    </button>
                  )}

                  {/* Regenerate */}
                  <button className="btn-glass" style={{ fontSize:13, padding:'12px 16px' }}
                    onClick={handleRegeneratePitch}>
                    ↺ New
                  </button>
                </div>

                {/* Fallback note when no email */}
                {!pitchModal.contacts?.email && (
                  <div style={{ marginTop:12, padding:'10px 14px', background:'rgba(255,219,253,0.06)', border:'1px solid rgba(255,219,253,0.15)', borderRadius:'var(--r-sm)', fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)', lineHeight:1.65 }}>
                    💡 No email found for this channel. Options: reply to their latest YouTube video as a comment, DM them on Instagram, or message through their website if listed.
                  </div>
                )}

                {/* Quick outreach links if contact info exists */}
                {pitchModal.contacts && Object.keys(pitchModal.contacts).length > 0 && (
                  <div style={{ marginTop:12, display:'flex', gap:7, flexWrap:'wrap' }}>
                    {pitchModal.contacts.instagram && (
                      <a href={`https://instagram.com/${pitchModal.contacts.instagram}`}
                        target="_blank" rel="noopener noreferrer"
                        style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'5px 12px', borderRadius:999, background:'rgba(255,219,253,0.08)', color:'var(--p4)', border:'1px solid rgba(255,219,253,0.2)', textDecoration:'none', fontFamily:'var(--mono)', fontSize:11 }}>
                        📸 DM on Instagram
                      </a>
                    )}
                    {pitchModal.contacts.website && (
                      <a href={pitchModal.contacts.website}
                        target="_blank" rel="noopener noreferrer"
                        style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'5px 12px', borderRadius:999, background:'rgba(99,103,255,0.08)', color:'var(--p2)', border:'1px solid rgba(99,103,255,0.2)', textDecoration:'none', fontFamily:'var(--mono)', fontSize:11 }}>
                        🌐 Visit Website
                      </a>
                    )}
                    {pitchModal.channelUrl && (
                      <a href={pitchModal.channelUrl}
                        target="_blank" rel="noopener noreferrer"
                        style={{ display:'inline-flex', alignItems:'center', gap:5, padding:'5px 12px', borderRadius:999, background:'rgba(99,103,255,0.05)', color:'var(--text2)', border:'1px solid var(--glass-border)', textDecoration:'none', fontFamily:'var(--mono)', fontSize:11 }}>
                        🎥 Open Channel
                      </a>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
