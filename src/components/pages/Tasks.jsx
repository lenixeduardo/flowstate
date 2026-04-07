import { useState } from 'react'
import { CATEGORY_CLASS, CATEGORY_LABEL, PRIORITY_CLASS } from '../../lib/constants'

const FILTERS = [
  { id: 'all',      label: 'Todas' },
  { id: 'pending',  label: 'Pendentes' },
  { id: 'done',     label: 'Concluídas' },
  { id: 'high',     label: '🔴 Alta' },
  { id: 'medium',   label: '🟡 Média' },
  { id: 'low',      label: '🔵 Baixa' },
  { id: 'work',     label: 'Trabalho' },
  { id: 'study',    label: 'Estudo' },
  { id: 'health',   label: 'Saúde' },
  { id: 'personal', label: 'Pessoal' },
]

const EMPTY_TASK = { name: '', priority: 'medium', category: 'work', due: '' }

export default function Tasks({ tasks, addTask, toggleTask, removeTask }) {
  const [filter, setFilter] = useState('all')
  const [search, setSearch] = useState('')
  const [modal,  setModal]  = useState(false)
  const [form,   setForm]   = useState(EMPTY_TASK)

  const filtered = tasks.filter((t) => {
    const matchFilter =
      filter === 'all' ||
      filter === t.priority ||
      (filter === 'done'    && t.done) ||
      (filter === 'pending' && !t.done) ||
      filter === t.category
    const matchSearch = t.name.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  const handleAdd = () => {
    if (!form.name.trim()) return
    addTask(form)
    setForm(EMPTY_TASK)
    setModal(false)
  }

  const onKey = (e) => { if (e.key === 'Enter') handleAdd() }

  return (
    <div className="content">
      {/* Filters */}
      <div className="filter-scroll">
        {FILTERS.map((f) => (
          <button
            key={f.id}
            className={`filter-btn ${filter === f.id ? 'active' : ''}`}
            onClick={() => setFilter(f.id)}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* Search */}
      <div className="search-wrap">
        <span className="search-icon">⌕</span>
        <input
          className="search-input"
          placeholder="Buscar tarefa..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* List */}
      {filtered.length === 0 ? (
        <div className="empty">
          <div className="empty-icon">✓</div>
          <div className="empty-title">
            {tasks.length === 0 ? 'Nenhuma tarefa ainda' : 'Nenhuma tarefa encontrada'}
          </div>
          <div className="empty-sub">
            {tasks.length === 0
              ? 'Clique em + Nova tarefa para começar'
              : 'Tente ajustar os filtros'}
          </div>
        </div>
      ) : (
        <div className="tasks-list">
          {filtered.map((t) => (
            <div className="task-row" key={t.id}>
              <div
                className={`task-check ${t.done ? 'checked' : ''}`}
                onClick={() => toggleTask(t.id)}
                style={{ cursor: 'pointer' }}
              />
              <div className={`priority-dot ${PRIORITY_CLASS[t.priority]}`} style={{ marginTop: 0 }} />
              <div className="task-row-info">
                <div className={`task-row-name ${t.done ? 'done' : ''}`}>{t.name}</div>
                <div className="task-row-meta">
                  <span className={`tag ${CATEGORY_CLASS[t.category]}`}>
                    {CATEGORY_LABEL[t.category]}
                  </span>
                  {t.due && <span className="task-date">{t.due}</span>}
                </div>
              </div>
              <div className="task-actions">
                <button className="icon-btn delete" onClick={() => removeTask(t.id)}>✕</button>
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
            <div className="modal-title">Nova tarefa</div>

            <div className="form-group">
              <label className="form-label">Nome da tarefa</label>
              <input
                className="form-input"
                placeholder="O que precisa ser feito?"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                onKeyDown={onKey}
                autoFocus
              />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label className="form-label">Prioridade</label>
                <select
                  className="form-select"
                  value={form.priority}
                  onChange={(e) => setForm({ ...form, priority: e.target.value })}
                >
                  <option value="high">🔴 Alta</option>
                  <option value="medium">🟡 Média</option>
                  <option value="low">🔵 Baixa</option>
                </select>
              </div>
              <div className="form-group">
                <label className="form-label">Categoria</label>
                <select
                  className="form-select"
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                >
                  <option value="work">Trabalho</option>
                  <option value="personal">Pessoal</option>
                  <option value="health">Saúde</option>
                  <option value="study">Estudo</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Prazo (opcional)</label>
              <input
                className="form-input"
                placeholder="Ex: Hoje, Amanhã, Sex"
                value={form.due}
                onChange={(e) => setForm({ ...form, due: e.target.value })}
              />
            </div>

            <div className="modal-footer">
              <button className="btn btn-ghost" onClick={() => setModal(false)}>Cancelar</button>
              <button className="btn btn-primary" onClick={handleAdd}>Criar tarefa</button>
            </div>
          </div>
        </div>
      )}

      <button className="fab" onClick={() => setModal(true)}>+ Nova tarefa</button>
    </div>
  )
}
