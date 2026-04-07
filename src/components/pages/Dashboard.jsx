import { CATEGORY_CLASS, CATEGORY_LABEL, PRIORITY_CLASS, DAYS } from '../../lib/constants'
import { getGreeting, getGreetingEmoji, getFormattedDate } from '../../lib/auth'

export default function Dashboard({ user, tasks, goals, streak, setPage }) {
  const done     = tasks.filter((t) => t.done).length
  const total    = tasks.length
  const pct      = total ? Math.round((done / total) * 100) : 0
  const high     = tasks.filter((t) => t.priority === 'high' && !t.done).length
  const pending  = tasks.filter((t) => !t.done).length
  const firstName = user.name.split(' ')[0]
  const avgGoal  = goals.length
    ? Math.round(goals.reduce((a, g) => a + g.progress, 0) / goals.length)
    : 0

  return (
    <div className="content">
      <div className="greeting">
        <h2>
          {getGreeting()}, {firstName} {getGreetingEmoji()}
        </h2>
        <p>
          {getFormattedDate()} —{' '}
          {pending === 0
            ? 'Nenhuma tarefa pendente. Ótimo trabalho! 🎉'
            : `${pending} tarefa${pending > 1 ? 's' : ''} pendente${pending > 1 ? 's' : ''}`}
        </p>
      </div>

      {/* Stats */}
      <div className="stats-grid">
        <div className="stat-card lime">
          <div className="stat-icon">✓</div>
          <div className="stat-value">{done}/{total}</div>
          <div className="stat-label">Concluídas</div>
          <div className={`stat-delta ${pct >= 50 ? 'delta-up' : 'delta-down'}`}>{pct}%</div>
        </div>
        <div className="stat-card coral">
          <div className="stat-icon">⚡</div>
          <div className="stat-value">{high}</div>
          <div className="stat-label">Urgentes</div>
          {high > 0 && <div className="stat-delta delta-down">Atenção</div>}
        </div>
        <div className="stat-card sky">
          <div className="stat-icon">🔥</div>
          <div className="stat-value">{streak}</div>
          <div className="stat-label">Streak dias</div>
          {streak > 0 && <div className="stat-delta delta-up">Ativo</div>}
        </div>
        <div className="stat-card violet">
          <div className="stat-icon">◎</div>
          <div className="stat-value">{goals.length}</div>
          <div className="stat-label">Metas</div>
          {goals.length > 0 && <div className="stat-delta delta-up">{avgGoal}% avg</div>}
        </div>
      </div>

      {/* Empty welcome state */}
      {total === 0 && goals.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '48px 24px' }}>
          <div style={{ fontSize: 48, marginBottom: 16 }}>🚀</div>
          <div style={{ fontFamily: "'DM Serif Display', serif", fontSize: 22, color: 'var(--text)', marginBottom: 8, letterSpacing: '-.3px' }}>
            Tudo pronto, {firstName}!
          </div>
          <div style={{ fontSize: 14, color: 'var(--muted)', marginBottom: 24, lineHeight: 1.6 }}>
            Sua área de trabalho está em branco.<br />
            Crie sua primeira tarefa ou meta para começar.
          </div>
          <div style={{ display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setPage('tasks')}>
              + Criar tarefa
            </button>
            <button className="btn btn-ghost" onClick={() => setPage('goals')}>
              ◎ Definir meta
            </button>
          </div>
        </div>
      ) : (
        <div className="dash-grid">
          {/* Tasks card */}
          <div className="card">
            <div className="card-header">
              <span className="card-title">Tarefas de hoje</span>
              <span className="card-action" onClick={() => setPage('tasks')}>
                Ver todas →
              </span>
            </div>
            {total > 0 && (
              <div className="progress-bar-wrap" style={{ marginBottom: 14 }}>
                <div className="progress-bar-label">
                  <span>Progresso</span>
                  <span style={{ color: 'var(--lime)', fontWeight: 600 }}>{pct}%</span>
                </div>
                <div className="progress-bar">
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
              </div>
            )}
            {tasks.length === 0 ? (
              <div className="empty" style={{ padding: '24px 0' }}>
                <div className="empty-icon">✓</div>
                <div className="empty-title">Sem tarefas</div>
                <div className="empty-sub">Adicione tarefas na aba Tarefas</div>
              </div>
            ) : (
              tasks.slice(0, 5).map((t) => (
                <div className="task-item" key={t.id}>
                  <div className={`task-check ${t.done ? 'checked' : ''}`} />
                  <div className="task-info">
                    <div className={`task-name ${t.done ? 'done' : ''}`}>{t.name}</div>
                    <div className="task-meta">
                      <span className={`tag ${CATEGORY_CLASS[t.category]}`}>
                        {CATEGORY_LABEL[t.category]}
                      </span>
                      {t.due && <span className="task-date">{t.due}</span>}
                    </div>
                  </div>
                  <div className={`priority-dot ${PRIORITY_CLASS[t.priority]}`} />
                </div>
              ))
            )}
          </div>

          {/* Side column */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {/* Streak */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">🔥 Streak</span>
              </div>
              <div className="streak-display">
                <div className="streak-number">{streak}</div>
                <div className="streak-label">
                  {streak === 1 ? 'dia consecutivo' : 'dias consecutivos'}
                </div>
              </div>
              <div className="streak-days">
                {DAYS.map((d, i) => (
                  <div
                    key={d}
                    className={`streak-day ${
                      i < Math.min(streak, 5) ? 'filled' : i === 5 && streak > 0 ? 'today' : ''
                    }`}
                  >
                    {d[0]}
                  </div>
                ))}
              </div>
            </div>

            {/* Goals preview */}
            <div className="card">
              <div className="card-header">
                <span className="card-title">Metas</span>
                <span className="card-action" onClick={() => setPage('goals')}>
                  Todas →
                </span>
              </div>
              {goals.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--muted)', fontSize: 13 }}>
                  Nenhuma meta ainda.{' '}
                  <span style={{ color: 'var(--lime)', cursor: 'pointer' }} onClick={() => setPage('goals')}>
                    Criar meta →
                  </span>
                </div>
              ) : (
                goals.slice(0, 3).map((g) => (
                  <div key={g.id} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                      <span style={{ fontSize: 13, color: 'var(--text)', fontWeight: 500, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis', maxWidth: '80%' }}>
                        {g.emoji} {g.name}
                      </span>
                      <span style={{ fontSize: 12, color: 'var(--muted)', flexShrink: 0 }}>
                        {g.progress}%
                      </span>
                    </div>
                    <div className="goal-bar">
                      <div className={`goal-fill ${g.color}`} style={{ width: `${g.progress}%` }} />
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
