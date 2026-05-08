import { useState } from 'react'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'
import Topbar from './Topbar'

export default function Layout() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true)

  return (
    <div className="app-shell">
      <Sidebar isOpen={isSidebarOpen} />
      <div className="app-main border-l border-ink-200/60 dark:border-ink-800/60">
        <Topbar onToggleSidebar={() => setIsSidebarOpen(!isSidebarOpen)} />
        <div className="app-content min-h-[calc(100vh-73px)]">
          <Outlet />
        </div>
      </div>
    </div>
  )
}
