'use client'

import { useStore } from '@/lib/store'

export default function Navigation() {
  const { currentView, setCurrentView, user } = useStore()

  const navItems = [
    { key: 'dashboard', label: 'Dashboard', icon: '🏠' },
    { key: 'habits', label: 'My Habits', icon: '📋' },
    { key: 'stats', label: 'Statistics', icon: '📊' },
    { key: 'insights', label: 'AI Insights', icon: '🤖' },
  ]

  return (
    <nav className="bg-white/10 backdrop-blur-md border-b border-white/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center">
            <span className="text-white font-bold text-xl">✨ HabitFlow AI</span>
          </div>

          {/* Navigation Links */}
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setCurrentView(item.key)}
                  className={`
                    flex items-center px-3 py-2 rounded-md text-sm font-medium transition-all duration-200
                    ${currentView === item.key 
                      ? 'bg-white/20 text-white shadow-lg' 
                      : 'text-white/70 hover:text-white hover:bg-white/10'
                    }
                  `}
                >
                  <span className="mr-2">{item.icon}</span>
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {/* User Menu */}
          <div className="flex items-center space-x-4">
            <span className="text-white/90 hidden sm:block">
              Hi, {user?.name || 'User'}! 👋
            </span>
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden pb-4">
          <div className="flex space-x-1 overflow-x-auto">
            {navItems.map((item) => (
              <button
                key={item.key}
                onClick={() => setCurrentView(item.key)}
                className={`
                  flex flex-col items-center px-3 py-2 rounded-md text-xs font-medium transition-all duration-200 min-w-0 flex-1
                  ${currentView === item.key 
                    ? 'bg-white/20 text-white shadow-lg' 
                    : 'text-white/70 hover:text-white hover:bg-white/10'
                  }
                `}
              >
                <span className="text-lg mb-1">{item.icon}</span>
                <span className="truncate">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}