'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'

export default function HabitsView() {
  const { habits, addHabit, toggleHabit } = useStore()
  const [showForm, setShowForm] = useState(false)
  const [newHabit, setNewHabit] = useState({ name: '', description: '' })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (newHabit.name.trim()) {
      addHabit({
        id: Date.now().toString(),
        name: newHabit.name.trim(),
        description: newHabit.description.trim(),
        completed: false
      })
      setNewHabit({ name: '', description: '' })
      setShowForm(false)
    }
  }

  const completedToday = habits.filter(h => h.completed).length
  const totalHabits = habits.length

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">My Habits</h1>
          <p className="text-white/80">Manage and track your daily habits</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center"
        >
          ➕ Add Habit
        </button>
      </div>

      {/* Add Habit Form */}
      {showForm && (
        <div className="card">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            Add New Habit
          </h2>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Habit Name *
              </label>
              <input
                type="text"
                value={newHabit.name}
                onChange={(e) => setNewHabit({ ...newHabit, name: e.target.value })}
                placeholder="e.g., Morning Exercise, Read 20 minutes"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Description (Optional)
              </label>
              <textarea
                value={newHabit.description}
                onChange={(e) => setNewHabit({ ...newHabit, description: e.target.value })}
                placeholder="Add some notes about this habit"
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                rows={3}
              />
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="submit"
                disabled={!newHabit.name.trim()}
                className="btn-primary flex-1 disabled:opacity-50"
              >
                Create Habit
              </button>
              <button
                type="button"
                onClick={() => setShowForm(false)}
                className="btn-secondary px-8"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Habits List */}
      {habits.length > 0 ? (
        <div className="space-y-4">
          {habits.map((habit) => (
            <div key={habit.id} className="card">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-4 flex-1">
                  <button
                    onClick={() => toggleHabit(habit.id)}
                    className={`p-3 rounded-full transition-all ${
                      habit.completed
                        ? 'text-green-600 bg-green-100'
                        : 'text-gray-400 hover:text-green-600 hover:bg-green-50 border-2 border-gray-200'
                    }`}
                  >
                    {habit.completed ? '✅' : '⭕'}
                  </button>

                  <div className="flex-1">
                    <h3 className={`text-lg font-semibold ${
                      habit.completed ? 'text-green-800' : 'text-gray-900'
                    }`}>
                      {habit.name}
                    </h3>
                    {habit.description && (
                      <p className="text-gray-600 mt-1">{habit.description}</p>
                    )}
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
            </div>
          ))}
        </div>
      ) : (
        <div className="card text-center py-12">
          <div className="text-6xl mb-4">📋</div>
          <h3 className="text-xl font-semibold text-gray-900 mb-2">No habits yet</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Start building better habits by creating your first one. Small steps lead to big changes!
          </p>
          <button
            onClick={() => setShowForm(true)}
            className="btn-primary"
          >
            Create Your First Habit
          </button>
        </div>
      )}

      {/* Progress Summary */}
      {habits.length > 0 && (
        <div className="card">
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
            📈 Today&apos;s Progress
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-600">{totalHabits}</div>
              <div className="text-blue-800 text-sm font-medium">Total Habits</div>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-600">{completedToday}</div>
              <div className="text-green-800 text-sm font-medium">Completed Today</div>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-600">
                {totalHabits > 0 ? Math.round((completedToday / totalHabits) * 100) : 0}%
              </div>
              <div className="text-purple-800 text-sm font-medium">Completion Rate</div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}