import { ShieldAlert, Search, Languages, Mic, Video, FileText, Captions } from 'lucide-react'
import ToolCard from '../components/ToolCard'

export default function Dashboard() {
  return (
    <div className="page">
      <section className="hero-card">
        <div className="hero-content">
          <p className="hero-kicker">AI Localization</p>
          <h1>
            Localize content for <span>every</span> language
          </h1>
          <p>
            AI-powered translation, cultural adaptation, and bias detection built for
            high-stakes localization teams.
          </p>
          <div className="hero-actions">
            <button className="primary">Start Localizing</button>
            <button className="secondary">Try SEO Tools</button>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Available tools</h2>
        <div className="tool-grid">
          <ToolCard
            icon={<Languages size={18} />}
            title="Text Localization"
            tag="Popular"
            description="Translate and culturally adapt content into Indian languages with tone control."
          />
          <ToolCard
            icon={<Mic size={18} />}
            title="Audio Translation"
            tag="Media"
            description="Transcribe speech, translate it, and generate localized audio output."
          />
          <ToolCard
            icon={<Video size={18} />}
            title="Video Translation"
            tag="Media"
            description="Translate video content and produce subtitle-ready localized output."
          />
          <ToolCard
            icon={<Captions size={18} />}
            title="Video Captioning"
            tag="Media"
            description="Extract captions from YouTube videos and generate transcriptions with optional translation."
          />
          <ToolCard
            icon={<FileText size={18} />}
            title="Document Translation"
            tag="Docs"
            description="Extract text from documents and localize it for publication."
          />
          <ToolCard
            icon={<Search size={18} />}
            title="SEO Localization"
            tag="SEO"
            description="Localize metadata and keywords for regional search engines."
          />
          <ToolCard
            icon={<ShieldAlert size={18} />}
            title="Bias & Sensitivity"
            tag="Safety"
            description="Detect bias and cultural sensitivity issues before publishing."
          />
        </div>
      </section>
    </div>
  )
}
