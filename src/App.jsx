import { useState } from 'react'
import { useAppData } from './hooks/useAppData'
import { getInitials } from './lib/auth'

import AuthScreen   from './components/auth/AuthScreen'
import { Sidebar, Drawer } from './components/layout/Sidebar'
import BottomNav    from './components/layout/BottomNav'
import Dashboard    from './components/pages/Dashboard'
import Tasks        from './components/pages/Tasks'
import Goals        from './components/pages/Goals'
import Routine      from './components/pages/Routine'
import Productivity from './components/pages/Productivity'

const PAGE_TITLES = {
  dashboard:    'Dashboard',
  tasks:        'Tarefas',
  goals:        'Metas',
  routine:      'Rotina',
  productivity: 'Produtividade',
}

export default function App() {
  const [page,   setPage]   = useState('dashboard')
  const [drawer, setDrawer] = useState(false)

  const {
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
  } = useAppData()

  const pendingCount = tasks.filter((t) => !t.done).length

  // ── Loading ──────────────────────────────────────────────────────────────────
  if (appState === 'loading') {
    return (
      <div className="loading-screen">
        <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 8 }}>
          <div
            className="logo-mark"
            style={{ width: 40, height: 40, borderRadius: 12, fontSize: 20 }}
          >
            F
          </div>
          <span
            style={{
              fontFamily: "'DM Serif Display', serif",
              fontSize: 22,
              color: 'var(--text)',
              letterSpacing: '-.3px',
            }}
          >
            FlowState
          </span>
        </div>
        <div className="spinner" />
        <div className="loading-text">Carregando sua sessão...</div>
      </div>
    )
  }

  // ── Auth ─────────────────────────────────────────────────────────────────────
  if (appState === 'auth') {
    return <AuthScreen onLogin={login} onRegister={register} />
  }

  // ── App ──────────────────────────────────────────────────────────────────────
  return (
    <div className="app">
      <Sidebar
        page={page}
        setPage={setPage}
        pendingCount={pendingCount}
        user={user}
        onLogout={logout}
      />

      <Drawer
        open={drawer}
        onClose={() => setDrawer(false)}
        page={page}
        setPage={setPage}
        pendingCount={pendingCount}
        user={user}
        onLogout={logout}
      />

      <div className="main">
        {/* Top bar */}
        <div className="topbar">
          <button className="hamburger" onClick={() => setDrawer(true)}>☰</button>
          <span className="page-title">{PAGE_TITLES[page]}</span>
          <div className="topbar-right">
            <div
              className="avatar"
              style={{ width: 30, height: 30, fontSize: 11, cursor: 'default' }}
            >
              {getInitials(user.name)}
            </div>
          </div>
        </div>

        {/* Pages */}
        {page === 'dashboard' && (
          <Dashboard
            user={user}
            tasks={tasks}
            goals={goals}
            streak={streak}
            setPage={setPage}
          />
        )}
        {page === 'tasks' && (
          <Tasks
            tasks={tasks}
            addTask={addTask}
            toggleTask={toggleTask}
            removeTask={removeTask}
          />
        )}
        {page === 'goals' && (
          <Goals
            goals={goals}
            addGoal={addGoal}
            updateGoalProgress={updateGoalProgress}
            removeGoal={removeGoal}
          />
        )}
        {page === 'routine'      && <Routine />}
        {page === 'productivity' && <Productivity tasks={tasks} streak={streak} />}
      </div>

      <BottomNav page={page} setPage={setPage} pendingCount={pendingCount} />
    </div>
  )
}
