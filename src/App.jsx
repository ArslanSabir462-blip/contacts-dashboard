import { useState } from 'react'
import Sidebar from './components/Sidebar.jsx'
import Header from './components/Header.jsx'
import Contacts from './pages/Contacts.jsx'

export default function App() {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const [searchTerm, setSearchTerm] = useState('')

  return (
    <div className="min-h-screen">
      <Sidebar open={sidebarOpen} onClose={() => setSidebarOpen(false)} />

      <div className="lg:pl-64">
        <Header
          searchTerm={searchTerm}
          onSearchChange={setSearchTerm}
          onMenuClick={() => setSidebarOpen(true)}
        />
        <main className="mx-auto max-w-[1600px] px-4 py-6 sm:px-6">
          <Contacts searchTerm={searchTerm} onClearSearch={() => setSearchTerm('')} />
        </main>
      </div>
    </div>
  )
}
