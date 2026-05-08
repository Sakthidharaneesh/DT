import { Menu } from 'lucide-react'

export default function Topbar({ onToggleSidebar }) {
  return (
    <header className="topbar">
      <div className="breadcrumbs">
        <button 
          onClick={onToggleSidebar}
          style={{ background: 'none', border: 'none', color: '#8e9bb7', cursor: 'pointer', padding: '4px', display: 'flex', alignItems: 'center' }}
        >
          <Menu size={20} />
        </button>
        <span className="crumb">Polylingua</span>
        <span className="crumb-divider">/</span>
        <span className="crumb-active">Dashboard</span>
      </div>
      <div className="status-pill">
        <span className="status-dot" />
        Live
      </div>
    </header>
  )
}
