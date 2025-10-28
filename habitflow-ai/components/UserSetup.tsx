'use client'

import { useState } from 'react'
import { useStore } from '@/lib/store'

export default function UserSetup() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const setUser = useStore(state => state.setUser)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (name.trim()) {
      setUser({
        id: Date.now().toString(),
        name: name.trim(),
        email: email.trim()
      })
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="bg-white/20 rounded-full p-4">
              <svg className="h-12 w-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
              </svg>
            </div>
          </div>
          <h1 className="text-4xl font-bold text-white mb-2">
            Welcome to HabitFlow AI
          </h1>
          <p className="text-white/80 text-lg">
            Your personal AI-powered habit tracker
          </p>
        </div>

        <div className="card">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-2">
                Let&apos;s get started
              </h2>
              <p className="text-gray-600">
                Tell us a bit about yourself
              </p>
            </div>

            <div>
              <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                Your Name *
              </label>
              <input
                type="text"
                id="name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your name"
              />
            </div>

            <div>
              <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                Email (Optional)
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="your@email.com"
              />
            </div>

            <button
              type="submit"
              disabled={!name.trim()}
              className="w-full btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
            >
              Start Your Journey 🚀
            </button>

            <div className="text-center">
              <button
                type="button"
                onClick={() => setUser({ id: 'demo', name: 'Demo User', email: 'demo@habitflow.ai' })}
                className="text-white/80 hover:text-white underline text-sm"
              >
                Try Demo Mode
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}