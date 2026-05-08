import { useNavigate } from 'react-router-dom'

export default function ToolCard({ icon, title, tag, description, path }) {
  const navigate = useNavigate()

  const toolMap = {
    'Text Localization': '/text',
    'Audio Translation': '/audio',
    'Video Translation': '/video',
    'Video Captioning': '/caption',
    'Document Translation': '/document',
    'SEO Localization': '/document',
    'Bias & Sensitivity': '/bias',
  }

  const handleClick = () => {
    const route = path || toolMap[title]
    if (route) {
      navigate(route)
    }
  }

  return (
    <div className="tool-card" onClick={handleClick} style={{ cursor: 'pointer' }}>
      <div className="tool-icon">{icon}</div>
      <div className="tool-body">
        <div className="tool-header">
          <h3>{title}</h3>
          <span className="tool-tag">{tag}</span>
        </div>
        <p>{description}</p>
      </div>
    </div>
  )
}
