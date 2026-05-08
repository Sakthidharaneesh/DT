import { motion } from 'framer-motion';
import { Globe2, Sparkles, Subtitles, AudioLines, FileText, ShieldAlert, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import Galaxy from '../components/ui/Galaxy';

const features = [
  {
    title: 'Multilingual Intelligence',
    description: 'mT5 translation with contextual cultural tuning and adaptive tone control.',
    icon: Globe2,
  },
  {
    title: 'Live Captions',
    description: 'Whisper-powered captioning with language-specific style guides.',
    icon: Subtitles,
  },
  {
    title: 'Voice Localization',
    description: 'Sarvam speech pipelines for instant voice re-synthesis.',
    icon: AudioLines,
  },
  {
    title: 'Document AI',
    description: 'OCR + layout aware document translation workflows.',
    icon: FileText,
  },
  {
    title: 'Bias Detection',
    description: 'Detoxify analytics with suggestion overlays.',
    icon: ShieldAlert,
  },
  {
    title: 'Cultural Adaptation',
    description: 'Gemini prompts tuned for regional resonance.',
    icon: Sparkles,
  },
];

const stats = [
  { label: 'Live locales', value: '6+' },
  { label: 'Avg. response', value: '1.4s' },
  { label: 'Accuracy', value: '94%' },
];

export default function Home() {
  return (
    <div className="page" style={{ position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', zIndex: 0, overflow: 'hidden', borderRadius: '16px' }}>
        <Galaxy saturation={0.8} twinkleIntensity={0.5} hueShift={210} mouseInteraction={true} transparent={true} />
      </div>
      
      <motion.section 
        className="hero-card"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        style={{ position: 'relative', zIndex: 1, background: 'rgba(255, 255, 255, 0.05)', backdropFilter: 'blur(10px)' }}
      >
        <div className="hero-content" style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}>
          <motion.p 
            className="hero-kicker"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            Polylingua Enterprise
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            Localize content with <span>cultural intelligence</span>, not just translation.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            style={{ margin: '0 auto 30px', fontSize: '18px' }}
          >
            Polylingua orchestrates multilingual content workflows across text, audio, video, and
            documents with real-time accessibility and bias defense built in.
          </motion.p>
          
          <motion.div 
            className="hero-actions"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            style={{ justifyContent: 'center', display: 'flex', gap: '16px', flexWrap: 'wrap' }}
          >
            <Link to="/login">
              <button className="secondary" style={{ padding: '0.75rem 1.5rem', fontWeight: '500' }}>
                Log In
              </button>
            </Link>
            <Link to="/signup">
              <button className="primary" style={{ padding: '0.75rem 1.5rem', fontWeight: '500' }}>
                Sign Up
              </button>
            </Link>
            <Link to="/dashboard">
              <button className="primary" style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'rgba(56, 189, 248, 0.15)', color: '#38bdf8', border: '1px solid rgba(56, 189, 248, 0.3)' }}>
                Open Dashboard <ArrowRight size={18} />
              </button>
            </Link>
          </motion.div>
        </div>
      </motion.section>

      <section className="section">
        <h2 style={{ marginBottom: '24px' }}>Localization Signal Map</h2>
        <div className="stat-grid">
          {stats.map((stat, i) => (
            <motion.div 
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.7 + i * 0.1 }}
            >
              <div className="stat-icon">
                <Globe2 size={20} />
              </div>
              <div>
                <p className="stat-value">{stat.value}</p>
                <p className="stat-label">{stat.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 style={{ marginBottom: '24px' }}>AI Modules</h2>
        <div className="tool-grid">
          {features.map((feature, i) => (
            <motion.div 
              key={feature.title} 
              className="tool-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 + i * 0.1 }}
            >
              <div className="tool-icon">
                <feature.icon size={22} color="#38bdf8" />
              </div>
              <div>
                <h3 style={{ margin: '0 0 6px', fontSize: '16px' }}>{feature.title}</h3>
                <p style={{ margin: 0, fontSize: '13px', color: '#92a0bd', lineHeight: 1.5 }}>
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
}
