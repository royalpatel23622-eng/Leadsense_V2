// src/App.jsx — Root router with gig URL detection
import React, { useState, useEffect } from 'react'
import Landing from './pages/Landing'
import Scanner from './pages/Scanner'
import Signup, { SuccessPage } from './pages/Signup'
import { AdminLogin, AdminDashboard } from './pages/Admin'
import { PostGig, GigSuccess, GigPublic, BrowseGigs } from './pages/Gigs'

export default function App() {
  const [page,    setPage]    = useState('landing')
  const [gigData, setGigData] = useState(null)   // holds gig object after posting
  const [gigId,   setGigId]   = useState(null)   // holds ID when viewing a public gig

  // On load — check URL for ?gig=ID to show public gig profile
  useEffect(() => {
    const params = new URLSearchParams(window.location.search)
    const gig = params.get('gig')
    if (gig) {
      setGigId(gig)
      setPage('gig-public')
    }
  }, [])

  const nav = (p) => {
    setPage(p)
    window.scrollTo({ top: 0, behavior: 'instant' })
    // Clean the URL when navigating away from a gig page
    if (p !== 'gig-public') {
      window.history.pushState({}, '', window.location.pathname)
    }
  }

  switch (page) {
    case 'landing':
      return <Landing
        onSignup={()=>nav('signup')} onScan={()=>nav('scanner')}
        onAdmin={()=>nav('admin-login')} onPostGig={()=>nav('post-gig')}
        onBrowseGigs={()=>nav('browse-gigs')}
      />

    case 'scanner':
      return <Scanner onBack={()=>nav('landing')} onAdmin={()=>nav('admin-login')} />

    case 'signup':
      return <Signup onBack={()=>nav('landing')} onSuccess={()=>nav('success')} />

    case 'success':
      return <SuccessPage onBack={()=>nav('landing')} onScan={()=>nav('scanner')} />

    case 'admin-login':
      return <AdminLogin onSuccess={()=>nav('admin')} onBack={()=>nav('landing')} />

    case 'admin':
      return <AdminDashboard onBack={()=>nav('landing')} />

    // Gig pages
    case 'post-gig':
      return <PostGig
        onBack={()=>nav('landing')}
        onSuccess={(gig)=>{ setGigData(gig); nav('gig-success') }}
      />

    case 'gig-success':
      return <GigSuccess
        gig={gigData}
        onBack={()=>nav('landing')}
        onBrowse={()=>nav('browse-gigs')}
      />

    case 'gig-public':
      return <GigPublic gigId={gigId} onBack={()=>nav('landing')} />

    case 'browse-gigs':
      return <BrowseGigs
        onBack={()=>nav('landing')}
        onPostGig={()=>nav('post-gig')}
        onViewGig={(id)=>{ setGigId(id); nav('gig-public') }}
      />

    default:
      return <Landing onSignup={()=>nav('signup')} onScan={()=>nav('scanner')}
        onAdmin={()=>nav('admin-login')} onPostGig={()=>nav('post-gig')}
        onBrowseGigs={()=>nav('browse-gigs')} />
  }
}
