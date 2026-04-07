import { useState } from 'react'
import { pwdStrength, STRENGTH_LABEL, STRENGTH_CLASS } from '../../lib/auth'

export default function AuthScreen({ onLogin, onRegister }) {
  const [mode,    setMode]    = useState('login')
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [form,    setForm]    = useState({ name: '', email: '', password: '' })
  const [errs,    setErrs]    = useState({})

  const strength = pwdStrength(form.password)

  const validate = () => {
    const e = {}
    if (mode === 'register' && !form.name.trim()) e.name = 'Nome obrigatório'
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = 'E-mail inválido'
    if (!form.password || form.password.length < 6) e.password = 'Mínimo 6 caracteres'
    if (mode === 'register' && strength < 2) e.password = 'Senha muito fraca'
    return e
  }

  const handle = async () => {
    setError('')
    const e = validate()
    if (Object.keys(e).length) { setErrs(e); return }
    setErrs({})
    setLoading(true)
    try {
      if (mode === 'register') {
        await onRegister(form)
      } else {
        await onLogin(form)
      }
    } catch (err) {
      setError(err.message || 'Erro interno. Tente novamente.')
    }
    setLoading(false)
  }

  const switchMode = (next) => {
    setMode(next)
    setError('')
    setErrs({})
    setForm({ name: '', email: '', password: '' })
  }

  const setField = (key, value) => {
    setForm((p) => ({ ...p, [key]: value }))
    setErrs((p) => ({ ...p, [key]: '' }))
    setError('')
  }

  const onKey = (e) => { if (e.key === 'Enter') handle() }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <div className="auth-logo-mark">F</div>
          <span className="auth-logo-text">FlowState</span>
        </div>

        <div className="auth-tabs">
          <div
            className={`auth-tab ${mode === 'login' ? 'active' : ''}`}
            onClick={() => switchMode('login')}
          >
            Entrar
          </div>
          <div
            className={`auth-tab ${mode === 'register' ? 'active' : ''}`}
            onClick={() => switchMode('register')}
          >
            Criar conta
          </div>
        </div>

        <div className="auth-title">
          {mode === 'login' ? 'Bem-vindo de volta' : 'Comece agora'}
        </div>
        <div className="auth-sub">
          {mode === 'login'
            ? 'Entre na sua conta para continuar'
            : 'Crie sua conta e organize sua vida'}
        </div>

        {error && <div className="auth-error">⚠ {error}</div>}

        {mode === 'register' && (
          <div className="form-group">
            <label className="form-label">Seu nome</label>
            <input
              className={`form-input ${errs.name ? 'err' : ''}`}
              placeholder="Como podemos te chamar?"
              value={form.name}
              onChange={(e) => setField('name', e.target.value)}
              onKeyDown={onKey}
              autoFocus
            />
            {errs.name && <div className="field-err">{errs.name}</div>}
          </div>
        )}

        <div className="form-group">
          <label className="form-label">E-mail</label>
          <input
            className={`form-input ${errs.email ? 'err' : ''}`}
            type="email"
            placeholder="seu@email.com"
            value={form.email}
            onChange={(e) => setField('email', e.target.value)}
            onKeyDown={onKey}
            autoFocus={mode === 'login'}
          />
          {errs.email && <div className="field-err">{errs.email}</div>}
        </div>

        <div className="form-group">
          <label className="form-label">Senha</label>
          <div className="pwd-wrap">
            <input
              className={`form-input ${errs.password ? 'err' : ''}`}
              type={showPwd ? 'text' : 'password'}
              placeholder={mode === 'register' ? 'Mínimo 6 caracteres' : 'Sua senha'}
              value={form.password}
              onChange={(e) => setField('password', e.target.value)}
              onKeyDown={onKey}
              style={{ paddingRight: 44 }}
            />
            <span className="pwd-toggle" onClick={() => setShowPwd((p) => !p)}>
              {showPwd ? '🙈' : '👁'}
            </span>
          </div>
          {mode === 'register' && form.password.length > 0 && (
            <>
              <div className="strength-bar">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`strength-seg ${i <= strength ? STRENGTH_CLASS[strength] : ''}`}
                  />
                ))}
              </div>
              <div className="strength-label">
                Força: {STRENGTH_LABEL[strength] || '—'}
              </div>
            </>
          )}
          {errs.password && <div className="field-err">{errs.password}</div>}
        </div>

        <button className="auth-btn" onClick={handle} disabled={loading}>
          {loading ? (
            <>
              <div className="spinner" style={{ width: 18, height: 18, borderWidth: 2 }} />
              Aguarde...
            </>
          ) : mode === 'login' ? (
            '→ Entrar'
          ) : (
            '✓ Criar conta'
          )}
        </button>

        <div className="auth-switch">
          {mode === 'login' ? (
            <>
              Não tem conta?{' '}
              <span onClick={() => switchMode('register')}>Criar agora</span>
            </>
          ) : (
            <>
              Já tem conta?{' '}
              <span onClick={() => switchMode('login')}>Entrar</span>
            </>
          )}
        </div>
      </div>
    </div>
  )
}
