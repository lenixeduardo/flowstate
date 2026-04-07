import { DAYS, CATEGORY_CLASS, CATEGORY_LABEL } from '../../lib/constants'

export default function Productivity({ tasks, streak }) {
  const done  = tasks.filter((t) => t.done).length
  const total = tasks.length
  const pct   = total ? Math.round((done / total) * 100) : 0
  const highPending = tasks.filter((t) => t.priority === 'high' && !t.done).length
  const todayIdx = (new Date().getDay() + 6) % 7 // Mon=0

  // Build week bar heights from real task data
  const weekData = DAYS.map((_, i) => {
    const dayStart = Date.now() - (6 - i) * 86_400_000
    const dayEnd   = dayStart + 86_400_000
    return tasks.filter(
      (t) => t.done && t.createdAt >= dayStart && t.createdAt < dayEnd,
    ).length
  })
  const maxBar = Math.max(...weekData, 1)

  return (
    <div className="content">
      {/* Insight cards */}
      <div className="insights-grid">
        <div className="insight-card">
          <div className="insight-label">Taxa conclusão</div>
          <div className="insight-value">{pct}%</div>
          <div className="insight-sub">{done}/{total} tarefas</div>
        </div>
        <div className="insight-card">
          <div className="insight-label">Streak</div>
          <div className="insight-value">{streak} {streak > 0 ? '🔥' : ''}</div>
          <div className="insight-sub">
            {streak === 0 ? 'Comece hoje!' : `${streak} dia${streak > 1 ? 's' : ''} seguido${streak > 1 ? 's' : ''}`}
          </div>
        </div>
        <div className="insight-card">
          <div className="insight-label">Alta prioridade</div>
          <div className="insight-value">{highPending}</div>
          <div className="insight-sub">pendentes agora</div>
        </div>
      </div>

      {/* Weekly bar chart */}
      <div className="card" style={{ marginBottom: 14 }}>
        <div className="card-header">
          <span className="card-title">Atividade — últimos 7 dias</span>
        </div>
        {total === 0 ? (
          <div style={{ textAlign: 'center', padding: '20px 0', color: 'var(--muted)', fontSize: 13 }}>
            Adicione e conclua tarefas para ver sua atividade
          </div>
        ) : (
          <div className="week-grid">
            {DAYS.map((d, i) => (
              <div className="day-bar-wrap" key={d}>
                <div style={{ fontSize: 11, color: 'var(--muted)', fontWeight: 600 }}>
                  {weekData[i]}
                </div>
                <div className="day-bar-track">
                  <div
                    className={`day-bar-fill ${i === todayIdx ? 'tf' : ''}`}
                    style={{ height: `${(weekData[i] / maxBar) * 100}%` }}
                  />
                </div>
                <div className="day-label">{d}</div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Category breakdown */}
      <div className="card">
        <div className="card-header">
          <span className="card-title">Distribuição por categoria</span>
        </div>
        {total === 0 ? (
          <div style={{ textAlign: 'center', padding: '16px 0', color: 'var(--muted)', fontSize: 13 }}>
            Sem dados ainda
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            {['work', 'study', 'health', 'personal'].map((cat) => {
              const count = tasks.filter((t) => t.category === cat).length
              const catPct = Math.round((count / total) * 100)
              if (count === 0) return null
              return (
                <div key={cat}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                    <span className={`tag ${CATEGORY_CLASS[cat]}`}>{CATEGORY_LABEL[cat]}</span>
                    <span style={{ fontSize: 12, color: 'var(--muted)' }}>
                      {count} tarefa{count > 1 ? 's' : ''} — {catPct}%
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div className="progress-fill" style={{ width: `${catPct}%`, opacity: 0.85 }} />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}
