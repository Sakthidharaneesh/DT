import { Route, Routes, Navigate } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Dashboard from './pages/Dashboard'
import TextLocalization from './pages/TextLocalization'
import AudioTranslation from './pages/AudioTranslation'
import VideoTranslation from './pages/VideoTranslation'
import VideoCaptioning from './pages/VideoCaptioning'
import DocumentTranslation from './pages/DocumentTranslation'
import BiasCheck from './pages/BiasCheck'
import Login from './pages/Login'
import SignUp from './pages/SignUp'
import ClickSpark from './components/ui/ClickSpark'

function App() {
  return (
    <ClickSpark sparkColor="#2dd4bf" sparkSize={12} sparkRadius={20} sparkCount={8} duration={500}>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<SignUp />} />
        <Route element={<Layout />}>
          <Route path="/home" element={<Home />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/text" element={<TextLocalization />} />
          <Route path="/audio" element={<AudioTranslation />} />
          <Route path="/video" element={<VideoTranslation />} />
          <Route path="/caption" element={<VideoCaptioning />} />
          <Route path="/document" element={<DocumentTranslation />} />
          <Route path="/bias" element={<BiasCheck />} />
        </Route>
      </Routes>
    </ClickSpark>
  )
}

export default App
