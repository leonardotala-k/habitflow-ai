'use client'

import { useStore } from '@/lib/store'

export default function Dashboard() {
  const { user, habits, toggleHabit } = useStore()

  const completedToday = habits.filter(habit => habit.completed).length
  const totalHabits = habits.length
  const completionRate = totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0

  return (
    <div className="space-y-8">
      {/* Welcome Header */}
      <div className="text-center text-white">
        <h1 className="text-3xl md:text-4xl font-bold mb-2">
          Welcome back, {user?.name}! 👋
        </h1>
        <p className="text-white/80 text-lg">
          Ready to build some amazing habits today?
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{totalHabits}</div>
          <div className="text-gray-600">Total Habits</div>
        </div>

        <div className="card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{completionRate}%</div>
          <div className="text-gray-600">Completion Rate</div>
        </div>

        <div className="card text-center">
          <div className="text-3xl font-bold text-gray-900 mb-1">{completedToday}</div>
          <div className="text-gray-600">Completed Today</div>
        </div>
      </div>

      {/* Today&apos;s Habits */}
      <div className="card">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
          🕐 Today&apos;s Habits
        </h2>

        {habits.length > 0 ? (
          <div className="space-y-3">
            {habits.map((habit) => (
              <div
                key={habit.id}
                className={`flex items-center justify-between p-4 rounded-lg border transition-all ${
                  habit.completed
                    ? 'bg-green-50 border-green-200'
                    : 'bg-white border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => toggleHabit(habit.id)}
                    className={`p-2 rounded-full transition-colors ${
                      habit.completed
                        ? 'text-green-600 bg-green-100'
                        : 'text-gray-400 hover:text-green-600 hover:bg-green-50 border-2 border-gray-200'
                    }`}
                  >
                    {habit.completed ? '✅' : '⭕'}
                  </button>
                  <div>
                    <h3 className={`font-medium ${habit.completed ? 'text-green-800' : 'text-gray-900'}`}>
                      {habit.name}
                    </h3>
                    <p className="text-sm text-gray-600">{habit.description}</p>
                  </div>
                </div>
                <span className={`text-sm px-3 py-1 rounded-full font-medium ${
                  habit.completed
                    ? 'bg-green-100 text-green-800'
                    : 'bg-gray-100 text-gray-600'
                }`}>
                  {habit.completed ? 'Completed' : 'Pending'}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12">
            <div className="text-4xl mb-4">🎯</div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No habits yet</h3>
            <p className="text-gray-600 mb-4">
              Start building better habits by adding your first one!
            </p>
            <button className="btn-primary">
              Add Your First Habit
            </button>
          </div>
        )}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card hover:shadow-xl transition-shadow cursor-pointer text-center group">
          <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">📊</div>
          <h3 className="font-semibold text-gray-900 mb-2">View Statistics</h3>
          <p className="text-gray-600 text-sm">Analyze your progress and trends</p>
        </div>

        <div className="card hover:shadow-xl transition-shadow cursor-pointer text-center group">
          <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">🤖</div>
          <h3 className="font-semibold text-gray-900 mb-2">AI Insights</h3>
          <p className="text-gray-600 text-sm">Get personalized recommendations</p>
        </div>

        <div className="card hover:shadow-xl transition-shadow cursor-pointer text-center group">
          <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">➕</div>
          <h3 className="font-semibold text-gray-900 mb-2">Add New Habit</h3>
          <p className="text-gray-600 text-sm">Start tracking a new behavior</p>
        </div>
      </div>
    </div>
  )
}