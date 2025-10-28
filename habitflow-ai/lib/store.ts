import { create } from 'zustand'

interface User {
  id: string
  name: string
  email: string
}

interface Habit {
  id: string
  name: string
  description: string
  completed: boolean
}

interface AppState {
  user: User | null
  habits: Habit[]
  currentView: string
  
  setUser: (user: User) => void
  addHabit: (habit: Habit) => void
  toggleHabit: (id: string) => void
  setCurrentView: (view: string) => void
}

export const useStore = create<AppState>((set) => ({
  user: null,
  habits: [
    { id: '1', name: 'Morning Exercise', description: '30 min workout', completed: false },
    { id: '2', name: 'Read Books', description: '20 minutes reading', completed: true },
    { id: '3', name: 'Meditation', description: '10 min mindfulness', completed: false },
  ],
  currentView: 'dashboard',
  
  setUser: (user) => set({ user }),
  addHabit: (habit) => set((state) => ({ habits: [...state.habits, habit] })),
  toggleHabit: (id) => set((state) => ({
    habits: state.habits.map(habit => 
      habit.id === id ? { ...habit, completed: !habit.completed } : habit
    )
  })),
  setCurrentView: (view) => set({ currentView: view }),
}))
