import { useMemo, useState } from 'react'
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Clock3,
  Eye,
  Filter,
  Gauge,
  GitBranch,
  LockKeyhole,
  Network,
  RadioTower,
  Search,
  ShieldCheck,
  Siren,
  SlidersHorizontal,
  TerminalSquare,
  TimerReset,
  Workflow,
} from 'lucide-react'
import './App.css'

type Severity = 'Critical' | 'High' | 'Medium'
type Status = 'Contained' | 'Investigating' | 'Escalated'

type Incident = {
  id: string
  title: string
  asset: string
  severity: Severity
  status: Status
  owner: string
  signal: string
  eta: string
  confidence: number
}

const incidents: Incident[] = [
  {
    id: 'IR-2406',
    title: 'Suspicious PowerShell chain',
    asset: 'FIN-WKS-18',
    severity: 'Critical',
    status: 'Escalated',
    owner: 'Tier 2',
    signal: 'Encoded command with outbound C2 pattern',
    eta: '18 min',
    confidence: 94,
  },
  {
    id: 'IR-2407',
    title: 'Impossible travel login',
    asset: 'Azure AD',
    severity: 'High',
    status: 'Investigating',
    owner: 'IAM',
    signal: 'Karachi and Frankfurt sessions within 9 minutes',
    eta: '24 min',
    confidence: 88,
  },
  {
    id: 'IR-2408',
    title: 'Privilege escalation attempt',
    asset: 'HR-SRV-03',
    severity: 'High',
    status: 'Contained',
    owner: 'Endpoint',
    signal: 'LSASS access blocked by EDR policy',
    eta: 'Closed',
    confidence: 91,
  },
  {
    id: 'IR-2409',
    title: 'Unusual DNS beaconing',
    asset: 'OPS-LNX-11',
    severity: 'Medium',
    status: 'Investigating',
    owner: 'Network',
    signal: 'Low-volume requests to generated domains',
    eta: '42 min',
    confidence: 76,
  },
]

const metrics = [
  { label: 'Mean triage time', value: '13m', trend: '-31%', icon: TimerReset },
  { label: 'Detections mapped', value: '86%', trend: '+12%', icon: GitBranch },
  { label: 'Assets covered', value: '1,284', trend: '+48', icon: Network },
  { label: 'Noise reduced', value: '42%', trend: '+9%', icon: Gauge },
]

const timeline = [
  {
    time: '14:42',
    title: 'Alert correlated',
    text: 'PowerShell, DNS, and identity signals were merged into one investigation.',
  },
  {
    time: '14:47',
    title: 'Containment suggested',
    text: 'Endpoint isolation and token revocation recommended based on confidence.',
  },
  {
    time: '14:51',
    title: 'Analyst review',
    text: 'Manual review confirms execution chain and affected identity scope.',
  },
]

const coverage = [
  { name: 'Endpoint telemetry', value: 92 },
  { name: 'Identity posture', value: 84 },
  { name: 'Cloud audit logs', value: 78 },
  { name: 'Network detections', value: 71 },
]

function App() {
  const [activeId, setActiveId] = useState(incidents[0].id)
  const [severity, setSeverity] = useState<'All' | Severity>('All')
  const activeIncident = incidents.find((incident) => incident.id === activeId) ?? incidents[0]

  const filteredIncidents = useMemo(() => {
    if (severity === 'All') return incidents
    return incidents.filter((incident) => incident.severity === severity)
  }, [severity])

  return (
    <main className="app-shell">
      <aside className="sidebar" aria-label="Sentinel Flow navigation">
        <div className="brand">
          <div className="brand-mark">
            <ShieldCheck size={24} />
          </div>
          <div>
            <strong>Sentinel Flow</strong>
            <span>Security operations</span>
          </div>
        </div>

        <nav className="nav-list" aria-label="Primary">
          <a className="nav-item active" href="#overview">
            <Activity size={18} />
            Overview
          </a>
          <a className="nav-item" href="#queue">
            <Siren size={18} />
            Incidents
          </a>
          <a className="nav-item" href="#coverage">
            <RadioTower size={18} />
            Coverage
          </a>
          <a className="nav-item" href="#playbooks">
            <Workflow size={18} />
            Playbooks
          </a>
        </nav>

        <div className="sidebar-panel">
          <span>Current shift</span>
          <strong>Blue Team Alpha</strong>
          <p>4 analysts online, 2 escalations pending</p>
        </div>
      </aside>

      <section className="workspace">
        <header className="topbar">
          <div>
            <p className="eyebrow">Command center</p>
            <h1>Threat response dashboard</h1>
          </div>
          <div className="topbar-actions">
            <label className="search-box">
              <Search size={17} />
              <input aria-label="Search incidents" placeholder="Search incidents" />
            </label>
            <button className="icon-button" type="button" aria-label="Tune filters">
              <SlidersHorizontal size={18} />
            </button>
          </div>
        </header>

        <section className="metric-grid" id="overview" aria-label="Security metrics">
          {metrics.map((metric) => {
            const Icon = metric.icon
            return (
              <article className="metric-card" key={metric.label}>
                <div className="metric-icon">
                  <Icon size={20} />
                </div>
                <span>{metric.label}</span>
                <strong>{metric.value}</strong>
                <small>{metric.trend} this week</small>
              </article>
            )
          })}
        </section>

        <section className="main-grid">
          <section className="panel incident-panel" id="queue" aria-label="Incident queue">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Live queue</p>
                <h2>Priority incidents</h2>
              </div>
              <label className="filter-control">
                <Filter size={16} />
                <select
                  aria-label="Filter by severity"
                  value={severity}
                  onChange={(event) => setSeverity(event.target.value as 'All' | Severity)}
                >
                  <option>All</option>
                  <option>Critical</option>
                  <option>High</option>
                  <option>Medium</option>
                </select>
              </label>
            </div>

            <div className="incident-list">
              {filteredIncidents.map((incident) => (
                <button
                  className={`incident-row ${incident.id === activeIncident.id ? 'selected' : ''}`}
                  key={incident.id}
                  type="button"
                  onClick={() => setActiveId(incident.id)}
                >
                  <span className={`severity-dot ${incident.severity.toLowerCase()}`}></span>
                  <span className="incident-copy">
                    <strong>{incident.title}</strong>
                    <small>
                      {incident.id} / {incident.asset}
                    </small>
                  </span>
                  <span className="incident-meta">
                    <b>{incident.severity}</b>
                    <small>{incident.status}</small>
                  </span>
                  <ChevronRight size={18} />
                </button>
              ))}
            </div>
          </section>

          <section className="panel detail-panel" aria-label="Selected incident details">
            <div className="detail-status">
              <span className={`badge ${activeIncident.severity.toLowerCase()}`}>
                {activeIncident.severity}
              </span>
              <span className="badge neutral">{activeIncident.status}</span>
            </div>
            <h2>{activeIncident.title}</h2>
            <p>{activeIncident.signal}</p>

            <div className="detail-stats">
              <div>
                <Clock3 size={17} />
                <span>ETA</span>
                <strong>{activeIncident.eta}</strong>
              </div>
              <div>
                <Eye size={17} />
                <span>Confidence</span>
                <strong>{activeIncident.confidence}%</strong>
              </div>
              <div>
                <TerminalSquare size={17} />
                <span>Owner</span>
                <strong>{activeIncident.owner}</strong>
              </div>
            </div>

            <div className="response-plan">
              <h3>Response plan</h3>
              <label>
                <input type="checkbox" defaultChecked />
                Isolate affected asset
              </label>
              <label>
                <input type="checkbox" defaultChecked={activeIncident.status === 'Contained'} />
                Revoke suspicious sessions
              </label>
              <label>
                <input type="checkbox" />
                Prepare executive summary
              </label>
            </div>
          </section>
        </section>

        <section className="lower-grid">
          <section className="panel timeline-panel" aria-label="Investigation timeline">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Investigation</p>
                <h2>Analyst timeline</h2>
              </div>
              <AlertTriangle size={20} />
            </div>
            <ol className="timeline">
              {timeline.map((item) => (
                <li key={item.time}>
                  <time>{item.time}</time>
                  <div>
                    <strong>{item.title}</strong>
                    <p>{item.text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          <section className="panel coverage-panel" id="coverage" aria-label="Detection coverage">
            <div className="panel-heading">
              <div>
                <p className="eyebrow">Detection engineering</p>
                <h2>Coverage health</h2>
              </div>
              <CheckCircle2 size={20} />
            </div>
            <div className="coverage-bars">
              {coverage.map((item) => (
                <div className="coverage-item" key={item.name}>
                  <div>
                    <span>{item.name}</span>
                    <strong>{item.value}%</strong>
                  </div>
                  <progress value={item.value} max="100">
                    {item.value}%
                  </progress>
                </div>
              ))}
            </div>
          </section>

          <section className="panel playbook-panel" id="playbooks" aria-label="Playbook summary">
            <LockKeyhole size={24} />
            <h2>Zero-trust playbook</h2>
            <p>
              Combines identity risk, endpoint telemetry, and network indicators into a
              repeatable triage workflow for faster incident decisions.
            </p>
            <button type="button">
              Open playbook
              <ChevronRight size={17} />
            </button>
          </section>
        </section>
      </section>
    </main>
  )
}

export default App
