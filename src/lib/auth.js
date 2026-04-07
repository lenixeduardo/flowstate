// Simple non-cryptographic hash — sufficient for client-side demo
// For production: use bcrypt on a real backend with HTTPS
export function simpleHash(str) {
  let hash = 0
  for (let i = 0; i < str.length; i++) {
    hash = ((hash << 5) - hash) + str.charCodeAt(i)
    hash |= 0
  }
  return hash.toString(16)
}

export function generateUid() {
  return `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`
}

export function pwdStrength(pwd) {
  let score = 0
  if (pwd.length >= 8)          score++
  if (/[A-Z]/.test(pwd))        score++
  if (/[0-9]/.test(pwd))        score++
  if (/[^A-Za-z0-9]/.test(pwd)) score++
  return score
}

export const STRENGTH_LABEL = ['', 'Fraca', 'Média', 'Boa', 'Forte']
export const STRENGTH_CLASS = ['', 's1', 's2', 's3', 's4']

export function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

export function getGreeting() {
  const h = new Date().getHours()
  return h < 12 ? 'Bom dia' : h < 18 ? 'Boa tarde' : 'Boa noite'
}

export function getGreetingEmoji() {
  const h = new Date().getHours()
  return h < 12 ? '☀️' : h < 18 ? '🌤' : '🌙'
}

export function getFormattedDate() {
  return new Date().toLocaleDateString('pt-BR', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  })
}
