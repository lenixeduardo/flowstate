import { useState, useEffect } from 'react'
import { loadUserData, saveTasks, saveGoals, saveStreak, getSession, setSession, clearSession } from '../lib/storage'
import { getUsers, setUsers } from '../lib/storage'
import { simpleHash, generateUid } from '../lib/auth'

/**
 * Main app data hook.
 * Handles: auth state, session restore, tasks, goals, streak.
 */
export function useAppData() {
  const [appState, setAppState] = useState('loading') // 'loading' | 'auth' | 'app'
  const [user,     setUser]     = useState(null)
  const [tasks,    setTasksState] = useState([])
  const [goals,    setGoalsState] = useState([])
  const [streak,   setStreakState] = useState(0)

  // Restore session on mount
  useEffect(() => {
    try {
      const session = getSession()
      if (session) {
        loadUserData(session.uid).then((data) => {
          setUser(session)
          setTasksState(data.tasks)
          setGoalsState(data.goals)
          setStreakState(data.streak)
          setAppState('app')
        })
      } else {
        setAppState('auth')
      }
    } catch {
      setAppState('auth')
    }
  }, [])

  // ── Auth actions ────────────────────────────────────────────────────────────
  const register = async ({ name, email, password }) => {
    const users = getUsers()
    const normalizedEmail = email.toLowerCase().trim()

    if (users[normalizedEmail]) {
      throw new Error('E-mail já cadastrado. Faça login.')
    }

    const uid  = generateUid()
    const hash = simpleHash(password)
    const user = { uid, name: name.trim(), email: normalizedEmail, hash, createdAt: Date.now() }

    users[normalizedEmail] = user
    setUsers(users)
    setSession(user)

    setUser(user)
    setTasksState([])
    setGoalsState([])
    setStreakState(0)
    setAppState('app')
  }

  const login = async ({ email, password }) => {
    const users = getUsers()
    const normalizedEmail = email.toLowerCase().trim()
    const user = users[normalizedEmail]

    if (!user) throw new Error('Conta não encontrada. Crie uma conta.')
    if (user.hash !== simpleHash(password)) throw new Error('Senha incorreta.')

    setSession(user)
    const data = await loadUserData(user.uid)

    setUser(user)
    setTasksState(data.tasks)
    setGoalsState(data.goals)
    setStreakState(data.streak)
    setAppState('app')
  }

  const logout = () => {
    clearSession()
    setUser(null)
    setTasksState([])
    setGoalsState([])
    setStreakState(0)
    setAppState('auth')
  }

  // ── Task actions ────────────────────────────────────────────────────────────
  const setTasks = (next) => {
    const resolved = typeof next === 'function' ? next(tasks) : next
    setTasksState(resolved)
    if (user) saveTasks(user.uid, resolved)
  }

  const addTask = (taskData) => {
    const next = [
      ...tasks,
      { id: `t_${Date.now()}`, ...taskData, done: false, createdAt: Date.now() },
    ]
    setTasks(next)
  }

  const toggleTask = (id) => {
    setTasks(tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  }

  const removeTask = (id) => {
    setTasks(tasks.filter((t) => t.id !== id))
  }

  // ── Goal actions ────────────────────────────────────────────────────────────
  const setGoals = (next) => {
    const resolved = typeof next === 'function' ? next(goals) : next
    setGoalsState(resolved)
    if (user) saveGoals(user.uid, resolved)
  }

  const addGoal = (goalData) => {
    const colorMap = { short: 'fill-lime', medium: 'fill-amber', long: 'fill-violet' }
    const next = [
      ...goals,
      {
        id: `g_${Date.now()}`,
        ...goalData,
        progress: Number(goalData.progress) || 0,
        color: colorMap[goalData.horizon] || 'fill-lime',
        createdAt: Date.now(),
      },
    ]
    setGoals(next)
  }

  const updateGoalProgress = (id, value) => {
    setGoals(goals.map((g) =>
      g.id === id ? { ...g, progress: Math.min(100, Math.max(0, value)) } : g,
    ))
  }

  const removeGoal = (id) => {
    setGoals(goals.filter((g) => g.id !== id))
  }

  return {
    appState,
    user,
    tasks,
    goals,
    streak,
    // auth
    register,
    login,
    logout,
    // tasks
    addTask,
    toggleTask,
    removeTask,
    // goals
    addGoal,
    updateGoalProgress,
    removeGoal,
  }
}
