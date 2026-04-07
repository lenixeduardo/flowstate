import { useState } from 'react'
import { HORIZON_CLASS, HORIZON_LABEL } from '../../lib/constants'

const EMPTY_GOAL = { name: '', desc: '', horizon: 'short', emoji: '🎯', progress: 0 }

export default function Goals({ goals, addGoal, updateGoalProgress, removeGoal }) {
  const [modal, setModal] = useState(false)
  const [form,  setForm]  = useState(EMPTY_GOAL)

  const handleAdd = () => {
    if (!form.name.trim()) return
    addGoal(form)
    setForm(EMPTY_GOAL)
    setModal(false)
  }

  return (
    <div className="content">
      {goals.length === 0 ? (
        <div className="empty" style={{ paddingTop: 80 }}>
          <div className="empty-icon">◎</div>
          <div className="empty-title">Nenhuma meta definida</div>
          <div className="empty-sub" style={{ marginBottom: 24 }}>
            Defina objetivos de curto, médio e longo prazo
          </div>
          <button className="btn btn-primary" onClick={() => setModal(true)}>
            + Criar primeira meta
          </button>
        </div>
      ) : (
        <div className="goals-grid">
          {goals.map((g) => (
            <div className="goal-card" key={g.id}>
              <div className="goal-header">
                <span className="goal-emoji">{g.emoji}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                  <span className={`goal-horizon ${HORIZON_CLASS[g.horizon]}`}>
                    {HORIZON_LABEL[g.horizon]}
                  </span>
                  <button
                    className="icon-btn delete"
                    onClick={() => removeGoal(g.id)}
                    style={{ opacity: 0.6 }}
                  >
                    ✕
                  </button>
                </div>
              </div>

              <div className="goal-name">{g.name}</div>
              {g.desc && <div className="goal-desc">{g.desc}</div>}

              <div className="goal-progress">
                <div className="goal-pct">{g.progress}%</div>
                <div className="goal-bar-wrap">
                  <div className="goal-bar">
                    <div
                      className={`goal-fill ${g.color}`}
                      style={{ width: `${g.progress}%` }}
                    />
                  </div>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    value={g.progress}
                    onChange={(e) => updateGoalProgress(g.id, Number(e.target.value))}
                    style={{ width: '100%', marginTop: 6, accentColor: 'var(--lime)', cursor: 'pointer' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modal && (
        <div className="overlay" onClick={() => setModal(false)}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-handle" />
            <div className="modal-title">Nova meta</div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Emoji</label>
                <input
                  className="form-input"
                  value={form.emoji}
                  onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                  maxLength={2}
                />
              </div>
              <div className="form-group">
                <label className="form-label">Horizonte</label>
                <select
                  className="form-select"
                  value={form.horizon}
                  onChange={(e) => setForm({ ...form, horizon: e.target.value })}
                >
                  <option value="short">Curto prazo</option>
                  <option value="medium">Médio prazo</option>
                  <option value="long">Longo prazo</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Nome da meta</label>
              <input
                className="form-input"
                placeholder="Descreva seu objetivo"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                autoFocus
              />
            </div>

            <div className="form-group">
              <label className="form-label">Descrição (opcional)</label>
              <textarea
                className="form-textarea"
                placeholder="Critérios de sucesso, detalhes..."
                value={form.desc}
                onChange={(e) => setForm({ ...form, desc: e.target.value })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Progresso inicial: {form.progress}%</label>
              <input
                type="range"
                min={0}
                max={100}
                value={form.progress}
                onChange={(e) => setForm({ ...form, progress: Number(e.target.value) })}
                style={{ width: '100%', accentColor: 'var(--lime)', cursor: 'pointer' }}
              />
            </div>

            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleAdd}>Criar meta</button>
            </div>
          </div>
        </div>
      )}

      <button className="fab" onClick={() => setModal(true)}>+ Nova meta</button>
    </div>
  )
}
