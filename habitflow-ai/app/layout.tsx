import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'HabitFlow AI - Your Personal Habit Tracker',
  description: 'Track your habits, analyze your progress, and get AI-powered insights to build better routines.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en">
      <body className="font-sans">
        <div className="min-h-screen bg-gradient-primary">
          {children}
        </div>
      </body>
    </html>
  )
}

