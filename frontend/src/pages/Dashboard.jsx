import { motion } from 'framer-motion';
import { 
  Activity, CheckCircle2, Clock, Bot, Zap, 
  Globe2, FileText, AudioLines, Subtitles, ShieldAlert, ArrowRight, Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const quickActions = [
  { path: '/text', label: 'Translate Text', icon: Globe2, color: '#38bdf8' },
  { path: '/caption', label: 'YouTube Captions', icon: Subtitles, color: '#2dd4bf' },
  { path: '/audio', label: 'Voice Clone', icon: AudioLines, color: '#818cf8' },
  { path: '/document', label: 'Parse PDF', icon: FileText, color: '#f472b6' },
  { path: '/bias', label: 'Check Bias', icon: ShieldAlert, color: '#fb923c' },
];

const recentWorkflows = [
  { name: 'Product Keynote Q3', type: 'Video Captioning', status: 'Processing', progress: 68, time: '2m ago' },
  { name: 'Marketing Website - pt-BR', type: 'Text Localization', status: 'Completed', progress: 100, time: '1h ago' },
  { name: 'CEO All-Hands Audio', type: 'Voice Translation', status: 'Completed', progress: 100, time: '3h ago' },
  { name: 'Legal Terms Update', type: 'Document Translation', status: 'Failed', progress: 45, time: '1d ago' },
];

const systemStatus = [
  { service: 'mT5 Translation Model', latency: '42ms', status: 'Healthy' },
  { service: 'Whisper x Large', latency: '210ms', status: 'Healthy' },
  { service: 'Sarvam Speech', latency: '85ms', status: 'Healthy' },
  { service: 'Gemini Context API', latency: '315ms', status: 'Degraded' },
];

export default function Dashboard() {
  return (
    <div className="page" style={{ maxWidth: '1200px', margin: '0 auto' }}>
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '12px' }}>
        <div>
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            style={{ margin: 0, fontSize: '28px', color: '#eef3ff' }}
          >
            Command Center
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.1 }}
            style={{ margin: '6px 0 0', color: '#9aa6c1', fontSize: '15px' }}
          >
            Welcome back to Polylingua. Here is your current pipeline status.
          </motion.p>
        </div>
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
        >
          <Link to="/text">
            <button className="primary" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <Sparkles size={16} /> New Job
            </button>
          </Link>
        </motion.div>
      </div>

      {/* Top Stats */}
      <div className="stat-grid" style={{ marginBottom: '24px' }}>
        {[
          { label: 'Words Localized', value: '1.2M', icon: Zap },
          { label: 'Active Workflows', value: '14', icon: Activity },
          { label: 'Overall Quality Score', value: '98.4%', icon: CheckCircle2 },
        ].map((stat, i) => (
          <motion.div 
            key={stat.label}
            className="stat-card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 + i * 0.1 }}
          >
            <div className="stat-icon" style={{ background: 'rgba(45, 212, 191, 0.1)' }}>
              <stat.icon size={20} />
            </div>
            <div>
              <p className="stat-value">{stat.value}</p>
              <p className="stat-label">{stat.label}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Main Grid */}
      <div className="grid-two" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
        {/* Left Column: Recent Workflows */}
        <motion.div 
          className="card" 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3 style={{ margin: 0, fontSize: '18px', color: '#eef3ff' }}>Active Workflows</h3>
            <button style={{ background: 'none', border: 'none', color: '#2dd4bf', cursor: 'pointer', fontSize: '13px' }}>
              View All
            </button>
          </div>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {recentWorkflows.map((job, i) => (
              <div key={i} style={{ padding: '16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px', border: '1px solid rgba(255,255,255,0.04)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '12px' }}>
                  <div>
                    <h4 style={{ margin: '0 0 4px', fontSize: '15px', color: '#eef3ff' }}>{job.name}</h4>
                    <p style={{ margin: 0, fontSize: '12px', color: '#9aa6c1' }}>{job.type} • {job.time}</p>
                  </div>
                  <span style={{ 
                    fontSize: '11px', padding: '4px 10px', borderRadius: '99px', height: 'fit-content',
                    background: job.status === 'Completed' ? 'rgba(45, 212, 191, 0.15)' : job.status === 'Processing' ? 'rgba(56, 189, 248, 0.15)' : 'rgba(244, 63, 94, 0.15)',
                    color: job.status === 'Completed' ? '#2dd4bf' : job.status === 'Processing' ? '#38bdf8' : '#f43f5e'
                  }}>
                    {job.status}
                  </span>
                </div>
                
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ flex: 1, height: '6px', background: 'rgba(255,255,255,0.1)', borderRadius: '3px', overflow: 'hidden' }}>
                    <div style={{ 
                      height: '100%', width: `${job.progress}%`, 
                      background: job.status === 'Completed' ? '#2dd4bf' : job.status === 'Processing' ? '#38bdf8' : '#f43f5e',
                      borderRadius: '3px'
                    }} />
                  </div>
                  <span style={{ fontSize: '12px', color: '#9aa6c1', minWidth: '35px', textAlign: 'right' }}>
                    {job.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Right Column: Mix */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          
          {/* Quick Actions */}
          <motion.div 
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <h3 style={{ margin: '0 0 16px', fontSize: '18px', color: '#eef3ff' }}>Quick Launch</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {quickActions.map((action, i) => (
                <Link to={action.path} key={i} style={{ textDecoration: 'none' }}>
                  <div style={{ 
                    display: 'flex', alignItems: 'center', justifyContent: 'space-between', 
                    padding: '12px 16px', background: 'rgba(255,255,255,0.03)', borderRadius: '12px',
                    border: '1px solid transparent', transition: 'all 0.2s', cursor: 'pointer'
                  }}
                  onMouseOver={(e) => e.currentTarget.style.borderColor = action.color}
                  onMouseOut={(e) => e.currentTarget.style.borderColor = 'transparent'}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                      <action.icon size={18} color={action.color} />
                      <span style={{ color: '#eef3ff', fontSize: '14px', fontWeight: 500 }}>{action.label}</span>
                    </div>
                    <ArrowRight size={16} color="#4b5563" />
                  </div>
                </Link>
              ))}
            </div>
          </motion.div>

          {/* AI Systems Check */}
          <motion.div 
            className="card"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
              <Bot size={18} color="#9aa6c1" />
              <h3 style={{ margin: 0, fontSize: '16px', color: '#eef3ff' }}>AI Endpoints</h3>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {systemStatus.map((sys, i) => (
                <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '13px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <div style={{ 
                      width: '6px', height: '6px', borderRadius: '50%', 
                      background: sys.status === 'Healthy' ? '#2dd4bf' : '#f59e0b',
                      boxShadow: sys.status === 'Healthy' ? '0 0 8px #2dd4bf' : 'none'
                    }} />
                    <span style={{ color: '#9aa6c1' }}>{sys.service}</span>
                  </div>
                  <span style={{ color: '#4b5563', fontFamily: 'monospace' }}>{sys.latency}</span>
                </div>
              ))}
            </div>
          </motion.div>
          
        </div>
      </div>
    </div>
  );
}
