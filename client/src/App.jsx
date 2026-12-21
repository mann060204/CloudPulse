import { useEffect, useState } from 'react'

function App() {
  const [api, setApi] = useState({ state: 'checking', database: 'Checking' })

  useEffect(() => {
    const controller = new AbortController()

    fetch('/api/health', { signal: controller.signal })
      .then((response) => {
        if (!response.ok) throw new Error('API unavailable')
        return response.json()
      })
      .then((data) => {
        setApi({
          state: data.success ? 'online' : 'offline',
          database: data.database?.state ?? 'Unknown',
        })
      })
      .catch((error) => {
        if (error.name !== 'AbortError') setApi({ state: 'offline', database: 'Unknown' })
      })

    return () => controller.abort()
  }, [])

  const online = api.state === 'online'

  return (
    <main className="page-shell">
      <header className="topbar">
        <a className="brand" href="#overview" aria-label="CloudPulse home">
          <span className="brand-mark" aria-hidden="true"><span /></span>
          <span>cloud<span className="brand-accent">pulse</span></span>
        </a>
        <div className={`connection ${online ? 'is-online' : api.state === 'checking' ? 'is-checking' : 'is-offline'}`} role="status">
          <span className="connection-dot" />
          {online ? 'API connected' : api.state === 'checking' ? 'Connecting to API' : 'API unavailable'}
        </div>
      </header>

      <section className="hero" id="overview">
        <p className="eyebrow">YOUR INFRASTRUCTURE, AT A GLANCE</p>
        <h1>Good morning.</h1>
        <p className="hero-copy">Your CloudPulse workspace is ready. Service insights will appear here as you connect your infrastructure.</p>
      </section>

      <section className="overview" aria-labelledby="overview-title">
        <div className="section-heading">
          <div>
            <p className="eyebrow">SYSTEM OVERVIEW</p>
            <h2 id="overview-title">Environment status</h2>
          </div>
          <span className="updated-label">Live connection</span>
        </div>

        <div className="status-grid">
          <article className="status-card">
            <div className="card-topline"><span className="card-icon api-icon">{'\u2197'}</span><span className={`mini-status ${online ? 'good' : ''}`}>{online ? 'Operational' : api.state === 'checking' ? 'Checking' : 'Offline'}</span></div>
            <p className="card-label">API service</p>
            <p className="card-value">{online ? 'Connected' : api.state === 'checking' ? `Connecting${'\u2026'}` : 'Unavailable'}</p>
            <p className="card-foot">Express health endpoint</p>
          </article>

          <article className="status-card">
            <div className="card-topline"><span className="card-icon database-icon">{'\u25A4'}</span><span className={`mini-status ${api.database === 'connected' ? 'good' : ''}`}>{api.database}</span></div>
            <p className="card-label">Database</p>
            <p className="card-value database-value">{api.database === 'connected' ? 'Connected' : api.database === 'Checking' ? `Checking${'\u2026'}` : 'Not connected'}</p>
            <p className="card-foot">MongoDB via Mongoose</p>
          </article>

          <article className="status-card welcome-card">
            <div className="card-topline"><span className="card-icon spark-icon">{'\u2733'}</span><span className="mini-status neutral">Getting started</span></div>
            <p className="card-label">Monitoring</p>
            <p className="card-value">Ready to grow</p>
            <p className="card-foot">Connect a provider to begin</p>
          </article>
        </div>
      </section>

      <footer>CloudPulse <span>{'\u00B7'}</span> Infrastructure visibility, made clear.</footer>
    </main>
  )
}

export default App
