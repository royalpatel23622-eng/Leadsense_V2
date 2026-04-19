// src/pages/Admin.jsx — Glass Theme Admin Dashboard

import React, { useState, useEffect } from 'react'
import { ADMIN_PASSWORD, STORAGE_KEYS, FOUNDER } from '../config'
import { PageHeader, Logo, Icons } from '../components/Shared'

// Single shared date formatter — defined once at module level
const fmtDate = iso => new Date(iso).toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' })

// ── Admin Login ──────────────────────────────
export function AdminLogin({ onSuccess, onBack }) {
  const [pw,    setPw]    = useState('')
  const [error, setError] = useState('')
  const [tried, setTried] = useState(false)

  const attempt = () => {
    setTried(true)
    if (pw === ADMIN_PASSWORD) {
      sessionStorage.setItem('ls_admin_auth','true')
      onSuccess()
    } else {
      setError('Incorrect password. Try again.')
      setPw('')
    }
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', display:'flex', alignItems:'center', justifyContent:'center', position:'relative', overflow:'hidden' }}>
      <div className="orb orb-1" style={{ width:450,height:450,top:'50%',left:'50%',transform:'translate(-50%,-50%)',opacity:0.12 }} />

      <div className="fu" style={{ width:'100%', maxWidth:360, padding:'0 20px', position:'relative', zIndex:1 }}>
        {/* Lock card */}
        <div className="glass-glow" style={{ padding:36, textAlign:'center', border:'1px solid rgba(201,190,255,0.2)' }}>
          <div style={{
            width:60, height:60, borderRadius:'50%',
            background:'rgba(99,103,255,0.12)', border:'1px solid rgba(99,103,255,0.3)',
            display:'grid', placeItems:'center', margin:'0 auto 20px',
            color:'var(--p3)',
          }}>
            {Icons.lock}
          </div>
          <Logo size="sm" />
          <div style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text2)', marginTop:8, marginBottom:28 }}>
            Admin access only
          </div>

          <div style={{ marginBottom:12 }}>
            <input className={`field${tried&&error?' error':''}`}
              type="password" placeholder="Enter admin password"
              value={pw}
              onChange={e=>{ setPw(e.target.value); setError(''); setTried(false) }}
              onKeyDown={e=>e.key==='Enter'&&attempt()}
              autoFocus
            />
            {error && <div className="err-msg">{error}</div>}
          </div>

          <button className="btn-primary" style={{ width:'100%', justifyContent:'center', marginBottom:10 }} onClick={attempt}>
            Enter Dashboard {Icons.arrow}
          </button>
          <button className="btn-glass" style={{ width:'100%', justifyContent:'center' }} onClick={onBack}>
            ← Back to Site
          </button>

          <p style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--bg3)', marginTop:24 }}>
            Default: <span style={{ color:'var(--text3)' }}>leadsense2024</span> · Change in config.js
          </p>
        </div>
      </div>
    </div>
  )
}

// ── Admin Dashboard ──────────────────────────
export function AdminDashboard({ onBack }) {
  const [signups,    setSignups]    = useState([])
  const [gigs,       setGigs]       = useState([])
  const [savedLeads, setSavedLeads] = useState([])
  const [activeTab,  setActiveTab]  = useState('signups')
  const [filter,     setFilter]     = useState('all')
  const [search,     setSearch]     = useState('')
  const [expanded,   setExpanded]   = useState(null)
  const [confirmDel, setConfirmDel] = useState(null)

  useEffect(() => { loadData() }, [])

  const loadData = () => {
    try {
      setSignups(JSON.parse(localStorage.getItem(STORAGE_KEYS.signups) || '[]'))
      setSavedLeads(JSON.parse(localStorage.getItem(STORAGE_KEYS.savedLeads) || '[]'))
      setGigs(JSON.parse(localStorage.getItem('ls_gigs') || '[]'))
    } catch { setSignups([]); setSavedLeads([]) }
  }

  const updateStatus = (id, status) => {
    const updated = signups.map(s => s.id===id ? {...s,status} : s)
    localStorage.setItem(STORAGE_KEYS.signups, JSON.stringify(updated))
    setSignups(updated)
  }

  const deleteSignup = id => {
    const updated = signups.filter(s=>s.id!==id)
    localStorage.setItem(STORAGE_KEYS.signups, JSON.stringify(updated))
    setSignups(updated)
    setExpanded(null); setConfirmDel(null)
  }

  const exportSignupsCSV = () => {
    if (!signups.length) { alert('No signups to export.'); return }
    const headers = ['Name','Email','Instagram','Niche','Clients','Budget','Goal','Status','Date']
    const rows = signups.map(s=>[s.name,s.email,s.instagram||'',s.niche||'',s.currentClients||'',s.budget||'',s.lookingFor||'',s.status,fmtDate(s.createdAt)])
    const csv = [headers,...rows].map(r=>r.map(c=>`"${String(c||'').replace(/"/g,'""')}"`).join(',')).join('\n')
    const a = Object.assign(document.createElement('a'),{ href:URL.createObjectURL(new Blob([csv],{type:'text/csv'})), download:`leadsense_signups_${Date.now()}.csv` })
    a.click()
  }

  const visible = signups.filter(s => {
    const matchStatus = filter==='all' || s.status===filter
    const q = search.toLowerCase()
    const matchSearch = !q || [s.name,s.email,s.niche].some(f=>f?.toLowerCase().includes(q))
    return matchStatus && matchSearch
  })

  const counts = {
    all:       signups.length,
    new:       signups.filter(s=>s.status==='new').length,
    contacted: signups.filter(s=>s.status==='contacted').length,
    converted: signups.filter(s=>s.status==='converted').length,
  }

  return (
    <div style={{ minHeight:'100vh', background:'var(--bg)', position:'relative', overflow:'hidden' }}>
      <div className="orb orb-1" style={{ width:400,height:400,top:0,right:'-5%',opacity:0.1,position:'fixed',zIndex:0 }} />

      <div style={{ position:'relative', zIndex:1 }}>
        <PageHeader onBack={onBack} rightContent={
          <div style={{ display:'flex', alignItems:'center', gap:8 }}>
            <span className="dot" />
            <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)' }}>
              Admin · {FOUNDER.name}
            </span>
          </div>
        } />

        <div style={{ maxWidth:1100, margin:'0 auto', padding:'28px 24px 80px' }}>

          {/* Tab Switcher */}
          <div style={{
            display:'flex', background:'var(--glass)', border:'1px solid var(--glass-border)',
            borderRadius:'var(--r-md)', padding:4, gap:4, marginBottom:28,
            width:'fit-content', backdropFilter:'blur(12px)',
          }}>
            {[
              ['signups', `Waitlist Signups (${signups.length})`],
              ['leads',   `Scanner Leads (${savedLeads.length})`],
              ['gigs',  `Posted Gigs (${gigs.length})`],
            ].map(([val,label]) => (
              <button key={val} onClick={()=>setActiveTab(val)} style={{
                padding:'9px 20px', border:'none',
                background: activeTab===val ? 'var(--grad)' : 'transparent',
                color: activeTab===val ? '#fff' : 'var(--text2)',
                fontFamily:'var(--sans)', fontWeight:700, fontSize:12,
                cursor:'pointer', transition:'all .2s', borderRadius:'var(--r-sm)',
                boxShadow: activeTab===val ? '0 4px 20px rgba(99,103,255,0.4)' : 'none',
              }}>
                {label}
              </button>
            ))}
          </div>

          {/* ════ SIGNUPS TAB ════ */}
          {activeTab==='signups' && (<>
            {/* Stat cards */}
            <div style={{ display:'grid', gridTemplateColumns:'repeat(4,1fr)', gap:10, marginBottom:24 }}>
              {[
                { val:counts.all,       label:'Total Signups', color:'var(--p3)' },
                { val:counts.new,       label:'New',           color:'var(--p2)' },
                { val:counts.contacted, label:'Contacted',     color:'var(--p4)' },
                { val:counts.converted, label:'Converted',     color:'#4ade80' },
              ].map(s => (
                <div key={s.label} className="glass" style={{ padding:16, textAlign:'center' }}>
                  <div style={{ fontSize:30, fontWeight:800, letterSpacing:'-0.04em', color:s.color }}>{s.val}</div>
                  <div style={{ fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', marginTop:4, letterSpacing:'0.08em' }}>
                    {s.label.toUpperCase()}
                  </div>
                </div>
              ))}
            </div>

            {/* Filter + search + export */}
            <div style={{ display:'flex', gap:10, marginBottom:20, flexWrap:'wrap', alignItems:'center' }}>
              <div style={{ display:'flex', background:'var(--glass)', border:'1px solid var(--glass-border)', borderRadius:'var(--r-sm)', padding:3, gap:2 }}>
                {['all','new','contacted','converted'].map(f => (
                  <button key={f} onClick={()=>setFilter(f)} style={{
                    padding:'5px 12px', border:'none',
                    background: filter===f ? 'rgba(99,103,255,0.3)' : 'transparent',
                    color: filter===f ? 'var(--p3)' : 'var(--text2)',
                    fontFamily:'var(--mono)', fontSize:11, fontWeight:600,
                    cursor:'pointer', textTransform:'capitalize', transition:'all .15s',
                    borderRadius:'var(--r-sm)',
                  }}>
                    {f} ({counts[f]})
                  </button>
                ))}
              </div>

              <input className="field" placeholder="Search name, email, niche…"
                value={search} onChange={e=>setSearch(e.target.value)}
                style={{ flex:1, minWidth:180, maxWidth:280 }} />

              <button className="btn-glass" style={{ padding:'8px 14px', fontSize:12 }} onClick={loadData}>↻ Refresh</button>
              <button className="btn-glass" style={{ padding:'8px 14px', fontSize:12 }} onClick={exportSignupsCSV}>
                {Icons.export} Export CSV
              </button>
            </div>

            {/* Signups list */}
            {visible.length===0 ? (
              <div style={{ textAlign:'center', padding:'70px 20px', color:'var(--text2)' }}>
                <div style={{ fontSize:44, marginBottom:14 }}>📭</div>
                <div style={{ fontWeight:700, fontSize:17, color:'var(--text)', marginBottom:6 }}>
                  {signups.length===0 ? 'No signups yet' : 'Nothing matches your filter'}
                </div>
                <div style={{ fontFamily:'var(--mono)', fontSize:12 }}>
                  {signups.length===0 ? 'Signups from the landing page will appear here.' : 'Try clearing the search or filter.'}
                </div>
              </div>
            ) : (<>
              {/* Table header */}
              <div style={{
                display:'grid', gridTemplateColumns:'2fr 2fr 1.5fr 1fr 1fr 1fr',
                padding:'7px 16px', fontFamily:'var(--mono)', fontSize:9,
                color:'var(--text3)', letterSpacing:'0.1em',
                borderBottom:'1px solid var(--glass-border)', marginBottom:6,
              }}>
                {['NAME','EMAIL','NICHE','BUDGET','STATUS','DATE'].map(h=><span key={h}>{h}</span>)}
              </div>

              {visible.map(signup => (
                <div key={signup.id} className="glass" style={{
                  marginBottom:6, padding:'12px 16px', cursor:'pointer',
                  borderColor: expanded===signup.id ? 'var(--glass-strong)' : 'var(--glass-border)',
                  boxShadow: expanded===signup.id ? '0 8px 40px rgba(99,103,255,0.12)' : 'none',
                }} onClick={()=>setExpanded(expanded===signup.id?null:signup.id)}>

                  {/* Collapsed row */}
                  <div style={{ display:'grid', gridTemplateColumns:'2fr 2fr 1.5fr 1fr 1fr 1fr', alignItems:'center', gap:8 }}>
                    <span style={{ fontWeight:700, fontSize:14 }}>{signup.name}</span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{signup.email}</span>
                    <span style={{ fontSize:12, color:'var(--text2)' }}>{signup.niche||'—'}</span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)' }}>{signup.budget||'—'}</span>
                    <span><span className={`badge badge-${signup.status||'new'}`}>{signup.status||'new'}</span></span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--text3)' }}>{fmtDate(signup.createdAt)}</span>
                  </div>

                  {/* Expanded detail */}
                  {expanded===signup.id && (
                    <div style={{ marginTop:16, paddingTop:16, borderTop:'1px solid var(--glass-border)' }}
                      onClick={e=>e.stopPropagation()}>
                      <div style={{ display:'grid', gridTemplateColumns:'1fr 1fr', gap:20, marginBottom:16 }}>
                        <div>
                          <div style={{ fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.1em', marginBottom:5 }}>INSTAGRAM / PORTFOLIO</div>
                          <div style={{ fontFamily:'var(--mono)', fontSize:12, color: signup.instagram?'var(--p3)':'var(--text3)' }}>
                            {signup.instagram||'Not provided'}
                          </div>
                        </div>
                        <div>
                          <div style={{ fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.1em', marginBottom:5 }}>CURRENT CLIENTS</div>
                          <div style={{ fontFamily:'var(--mono)', fontSize:12, color:'var(--text)' }}>{signup.currentClients||'Not specified'}</div>
                        </div>
                        <div style={{ gridColumn:'1/-1' }}>
                          <div style={{ fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.1em', marginBottom:5 }}>THEIR GOAL</div>
                          <div style={{ fontFamily:'var(--mono)', fontWeight:300, fontSize:12, color:'var(--text2)', lineHeight:1.7 }}>{signup.lookingFor||'—'}</div>
                        </div>
                      </div>

                      {/* Actions */}
                      <div style={{ display:'flex', gap:8, flexWrap:'wrap', alignItems:'center' }}>
                        {['new','contacted','converted'].map(s => (
                          <button key={s} onClick={()=>updateStatus(signup.id,s)} style={{
                            padding:'5px 12px', borderRadius:'var(--r-sm)',
                            border:'1px solid var(--glass-border)', cursor:'pointer',
                            background: signup.status===s ? 'var(--grad)' : 'var(--glass)',
                            color: signup.status===s ? '#fff' : 'var(--text2)',
                            fontFamily:'var(--mono)', fontSize:11, fontWeight:600,
                            transition:'all .15s',
                          }}>
                            {s.charAt(0).toUpperCase()+s.slice(1)}
                          </button>
                        ))}

                        <a href={`mailto:${signup.email}?subject=Welcome to LeadSense!`}
                          style={{
                            padding:'5px 12px', borderRadius:'var(--r-sm)',
                            background:'rgba(99,103,255,0.12)', color:'var(--p3)',
                            border:'1px solid rgba(99,103,255,0.25)', textDecoration:'none',
                            fontFamily:'var(--mono)', fontSize:11, display:'inline-flex', alignItems:'center', gap:5,
                          }}
                          onClick={e=>e.stopPropagation()}>
                          {Icons.mail} Email them
                        </a>

                        {/* Delete with confirm */}
                        <div style={{ marginLeft:'auto' }}>
                          {confirmDel===signup.id ? (
                            <div style={{ display:'flex', gap:6 }}>
                              <button onClick={()=>deleteSignup(signup.id)} style={{
                                padding:'5px 12px', background:'rgba(255,107,138,0.15)', color:'#ff8fa3',
                                border:'1px solid rgba(255,107,138,0.3)', cursor:'pointer',
                                fontFamily:'var(--mono)', fontSize:11, borderRadius:'var(--r-sm)',
                              }}>Confirm Delete</button>
                              <button onClick={()=>setConfirmDel(null)} style={{
                                padding:'5px 10px', background:'var(--glass)', color:'var(--text2)',
                                border:'1px solid var(--glass-border)', cursor:'pointer',
                                fontFamily:'var(--mono)', fontSize:11, borderRadius:'var(--r-sm)',
                              }}>Cancel</button>
                            </div>
                          ) : (
                            <button onClick={()=>setConfirmDel(signup.id)} style={{
                              padding:'5px 12px', background:'transparent', color:'var(--text3)',
                              border:'1px solid var(--glass-border)', cursor:'pointer',
                              fontFamily:'var(--mono)', fontSize:11, borderRadius:'var(--r-sm)',
                            }}>Delete</button>
                          )}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </>)}
          </>)}

          {/* ════ GIGS TAB ════ */}
          {activeTab==='gigs' && (
            <>
              <div style={{ display:'flex',justifyContent:'space-between',alignItems:'center',marginBottom:20 }}>
                <div>
                  <div style={{ fontWeight:700,fontSize:17 }}>Posted Gigs</div>
                  <div style={{ fontFamily:'var(--mono)',fontSize:11,color:'var(--text2)',marginTop:3 }}>All editor profiles — admin can delete any gig</div>
                </div>
              </div>
              <AdminGigsSection gigs={gigs} setGigs={setGigs} />
            </>
          )}

        {/* ════ SAVED LEADS TAB ════ */}
          {activeTab==='leads' && (<>
            <div style={{ display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom:20 }}>
              <div>
                <div style={{ fontWeight:700, fontSize:17 }}>Scanner Saved Leads</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)', marginTop:3 }}>
                  Leads saved from the YouTube scanner
                </div>
              </div>
              <button className="btn-glass" style={{ padding:'8px 14px', fontSize:12 }} onClick={()=>{
                const csv=['Channel,Subs,Niche,Score,Status,Saved',...savedLeads.map(l=>`"${l.channelName}","${l.subscribers}","${l.niche}","${l.score}","${l.status||'new'}","${l.savedAt?fmtDate(l.savedAt):'—'}"`)].join('\n')
                const a=Object.assign(document.createElement('a'),{href:URL.createObjectURL(new Blob([csv],{type:'text/csv'})),download:`saved_leads_${Date.now()}.csv`})
                a.click()
              }}>
                {Icons.export} Export CSV
              </button>
            </div>

            {savedLeads.length===0 ? (
              <div style={{ textAlign:'center', padding:'70px 20px', color:'var(--text2)' }}>
                <div style={{ fontSize:44, marginBottom:14 }}>📋</div>
                <div style={{ fontWeight:700, fontSize:17, color:'var(--text)', marginBottom:6 }}>No saved leads yet</div>
                <div style={{ fontFamily:'var(--mono)', fontSize:12 }}>Go to the Scanner and save some leads.</div>
              </div>
            ) : (<>
              {/* Stats */}
              <div style={{ display:'grid', gridTemplateColumns:'repeat(3,1fr)', gap:10, marginBottom:20 }}>
                {[
                  { val:savedLeads.filter(l=>l.status==='new'||!l.status).length,  label:'New',       color:'var(--p3)' },
                  { val:savedLeads.filter(l=>l.status==='contacted').length,         label:'Contacted', color:'var(--p4)' },
                  { val:savedLeads.filter(l=>l.status==='converted').length,         label:'Converted', color:'#4ade80' },
                ].map(s=>(
                  <div key={s.label} className="glass" style={{ padding:14, textAlign:'center' }}>
                    <div style={{ fontSize:26, fontWeight:800, color:s.color }}>{s.val}</div>
                    <div style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--text3)', marginTop:3 }}>{s.label}</div>
                  </div>
                ))}
              </div>

              {/* Table header */}
              <div style={{
                display:'grid', gridTemplateColumns:'2fr 1.2fr 1.5fr 80px 1fr 1fr',
                padding:'7px 16px', fontFamily:'var(--mono)', fontSize:9,
                color:'var(--text3)', letterSpacing:'0.1em',
                borderBottom:'1px solid var(--glass-border)', marginBottom:6,
              }}>
                {['CHANNEL','SUBSCRIBERS','NICHE','SCORE','STATUS','SAVED'].map(h=><span key={h}>{h}</span>)}
              </div>

              {savedLeads.map(lead=>(
                <div key={lead.id} className="glass" style={{ marginBottom:6, padding:'12px 16px' }}>
                  <div style={{ display:'grid', gridTemplateColumns:'2fr 1.2fr 1.5fr 80px 1fr 1fr', alignItems:'center', gap:8 }}>
                    <span style={{ fontWeight:700, fontSize:14 }}>{lead.channelName}</span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)' }}>{lead.subscribers}</span>
                    <span style={{ fontSize:12, color:'var(--text2)' }}>{lead.niche}</span>
                    <span style={{
                      fontFamily:'var(--mono)', fontSize:14, fontWeight:800,
                      color: lead.score>=80 ? 'var(--p3)' : lead.score>=60 ? 'var(--p4)' : '#ff8fa3',
                    }}>{lead.score}</span>
                    <span><span className={`badge badge-${lead.status||'new'}`}>{lead.status||'new'}</span></span>
                    <span style={{ fontFamily:'var(--mono)', fontSize:10, color:'var(--text3)' }}>
                      {lead.savedAt ? fmtDate(lead.savedAt) : '—'}
                    </span>
                  </div>
                </div>
              ))}
            </>)}
          </>)}
        </div>
      </div>
    </div>
  )
}

// ── ADMIN GIGS TAB — appended separately ──
// Export a helper component used in the main AdminDashboard
export function AdminGigsSection({ gigs, setGigs }) {
  const fmtD = iso => new Date(iso).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'})

  const handleDelete = id => {
    if (!window.confirm('Delete this gig permanently?')) return
    const updated = gigs.filter(g => g.id !== id)
    localStorage.setItem('ls_gigs', JSON.stringify(updated))
    setGigs(updated)
  }

  if (!gigs || gigs.length === 0) return (
    <div style={{ textAlign:'center', padding:'60px 20px', color:'var(--text2)' }}>
      <div style={{ fontSize:44, marginBottom:14 }}>🎬</div>
      <div style={{ fontWeight:700, fontSize:17, color:'var(--text)', marginBottom:6 }}>No gigs posted yet</div>
      <div style={{ fontFamily:'var(--mono)', fontSize:12 }}>Posted editor profiles will appear here.</div>
    </div>
  )

  return (
    <>
      <div style={{ display:'grid', gridTemplateColumns:'2fr 1.5fr 1fr 1.5fr 80px', padding:'7px 16px', fontFamily:'var(--mono)', fontSize:9, color:'var(--text3)', letterSpacing:'0.1em', borderBottom:'1px solid var(--glass-border)', marginBottom:6 }}>
        {['EDITOR','TITLE','NICHE','EMAIL','DELETE'].map(h=><span key={h}>{h}</span>)}
      </div>
      {gigs.map(gig => (
        <div key={gig.id} className="glass" style={{ marginBottom:6, padding:'12px 16px' }}>
          <div style={{ display:'grid', gridTemplateColumns:'2fr 1.5fr 1fr 1.5fr 80px', alignItems:'center', gap:8 }}>
            <span style={{ fontWeight:700, fontSize:14 }}>{gig.name}</span>
            <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--text2)', overflow:'hidden', textOverflow:'ellipsis', whiteSpace:'nowrap' }}>{gig.title}</span>
            <span style={{ fontSize:11, color:'var(--text2)' }}>{gig.niche||'—'}</span>
            <span style={{ fontFamily:'var(--mono)', fontSize:11, color:'var(--p3)' }}>{gig.email||'—'}</span>
            <button onClick={()=>handleDelete(gig.id)} style={{ padding:'4px 10px', background:'rgba(255,107,138,0.12)', color:'#ff8fa3', border:'1px solid rgba(255,107,138,0.25)', cursor:'pointer', fontFamily:'var(--mono)', fontSize:10, borderRadius:'var(--r-sm)' }}>
              Delete
            </button>
          </div>
          <div style={{ marginTop:8, fontFamily:'var(--mono)', fontSize:10, color:'var(--text3)', display:'flex', gap:14, flexWrap:'wrap' }}>
            <span>Rate: {gig.rate||'—'}</span>
            <span>Services: {(gig.services||[]).slice(0,2).join(', ')}</span>
            <span>Posted: {fmtD(gig.postedAt)}</span>
            <a href={`?gig=${gig.id}`} target="_blank" rel="noopener noreferrer" style={{ color:'var(--p2)', textDecoration:'none' }}>View ↗</a>
          </div>
        </div>
      ))}
    </>
  )
}
