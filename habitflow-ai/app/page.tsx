'use client'

import Navigation from '@/components/Navigation'
import Dashboard from '@/components/Dashboard'
import HabitsView from '@/components/HabitsView'
import UserSetup from '@/components/UserSetup'
import { useStore } from '@/lib/store'

function StatsView() {
  const { habits } = useStore()
  const completed = habits.filter(h => h.completed).length
  const total = habits.length
  
  return (
    <div className="space-y-8">
      <div className="text-center text-white">
        <h1 className="text-3xl font-bold mb-2">Your Progress Statistics</h1>
        <p className="text-white/80">Track your journey and celebrate your wins</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{total}</div>
          <div className="text-gray-600">Total Habits</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{completed}</div>
          <div className="text-gray-600">Completed Today</div>
        </div>
      </div>
      
      <div className="card">
        <h2 className="text-xl font-semibold mb-4">Progress Overview</h2>
        <div className="bg-gray-200 rounded-full h-4 mb-2">
          <div 
            className="bg-blue-500 h-4 rounded-full transition-all"
            style={{ width: `${total > 0 ? (completed / total) * 100 : 0}%` }}
          />
        </div>
        <p className="text-gray-600">
          {total > 0 ? Math.round((completed / total) * 100) : 0}% completion rate
        </p>
      </div>
    </div>
  )
}

function InsightsView() {
  const { habits } = useStore()
  const completedHabits = habits.filter(h => h.completed)
  
  return (
    <div className="space-y-8">
      <div className="text-center text-white">
        <h1 className="text-3xl font-bold mb-2">🤖 AI-Powered Insights</h1>
        <p className="text-white/80">Personalized recommendations to optimize your habits</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card bg-green-50 border-green-200">
          <h3 className="font-semibold text-green-800 mb-2">🏆 Great Job!</h3>
          <p className="text-green-700">
            {completedHabits.length > 0 
              ? `You&apos;ve completed ${completedHabits.length} habit${completedHabits.length > 1 ? 's' : ''} today. Keep up the momentum!`
              : 'Ready to start your habit journey? Complete your first habit today!'
            }
          </p>
        </div>
        
        <div className="card bg-blue-50 border-blue-200">
          <h3 className="font-semibold text-blue-800 mb-2">💡 Tip</h3>
          <p className="text-blue-700">
            Start small and be consistent. It&apos;s better to do a little every day than a lot once in a while.
          </p>
        </div>
      </div>
      
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">🎯 Recommendations</h3>
        <ul className="space-y-2 text-gray-700">
          <li>• Try habit stacking: attach new habits to existing routines</li>
          <li>• Focus on consistency over perfection</li>
          <li>• Celebrate small wins to build momentum</li>
          <li>• Track your habits daily for better accountability</li>
        </ul>
      </div>
    </div>
  )
}

export default function Home() {
  const { user, currentView } = useStore()

  if (!user) {
    return <UserSetup />
  }

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {currentView === 'dashboard' && <Dashboard />}
        {currentView === 'habits' && <HabitsView />}
        {currentView === 'stats' && <StatsView />}
        {currentView === 'insights' && <InsightsView />}
      </main>
      
      <footer className="text-center text-white/80 py-8">
        <p>HabitFlow AI - Your journey to better habits starts here 🌟</p>
      </footer>
    </div>
  )
}

