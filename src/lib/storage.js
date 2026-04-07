// ─── Per-user storage keys ───────────────────────────────────────────────────
const SK = (uid) => ({
  tasks:  `u:${uid}:tasks`,
  goals:  `u:${uid}:goals`,
  streak: `u:${uid}:streak`,
})

// ─── User data ────────────────────────────────────────────────────────────────
export async function loadUserData(uid) {
  const k = SK(uid)
  try {
    return {
      tasks:  JSON.parse(localStorage.getItem(k.tasks)  || '[]'),
      goals:  JSON.parse(localStorage.getItem(k.goals)  || '[]'),
      streak: JSON.parse(localStorage.getItem(k.streak) || '0'),
    }
  } catch {
    return { tasks: [], goals: [], streak: 0 }
  }
}

export function saveTasks(uid, tasks) {
  try { localStorage.setItem(SK(uid).tasks, JSON.stringify(tasks)) } catch {}
}

export function saveGoals(uid, goals) {
  try { localStorage.setItem(SK(uid).goals, JSON.stringify(goals)) } catch {}
}

export function saveStreak(uid, streak) {
  try { localStorage.setItem(SK(uid).streak, JSON.stringify(streak)) } catch {}
}

// ─── Auth storage ─────────────────────────────────────────────────────────────
export function getUsers() {
  try { return JSON.parse(localStorage.getItem('auth:users') || '{}') } catch { return {} }
}

export function setUsers(users) {
  try { localStorage.setItem('auth:users', JSON.stringify(users)) } catch {}
}

export function getSession() {
  try { return JSON.parse(localStorage.getItem('auth:session') || 'null') } catch { return null }
}

export function setSession(user) {
  try { localStorage.setItem('auth:session', JSON.stringify(user)) } catch {}
}

export function clearSession() {
  try { localStorage.removeItem('auth:session') } catch {}
}
