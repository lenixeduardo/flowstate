const NAV_ITEMS = [
  { id: 'dashboard',    icon: '⬡', label: 'Início' },
  { id: 'tasks',        icon: '✓', label: 'Tarefas' },
  { id: 'goals',        icon: '◎', label: 'Metas' },
  { id: 'routine',      icon: '⊙', label: 'Rotina' },
  { id: 'productivity', icon: '▦', label: 'Stats' },
]

export default function BottomNav({ page, setPage, pendingCount }) {
  return (
    <div className="bottom-nav">
      {NAV_ITEMS.map((item) => (
        <div
          key={item.id}
          className={`bn-item ${page === item.id ? 'active' : ''}`}
          onClick={() => setPage(item.id)}
        >
          {item.id === 'tasks' && pendingCount > 0 && <div className="bn-dot" />}
          <span className="bn-icon">{item.icon}</span>
          <span className="bn-label">{item.label}</span>
        </div>
      ))}
    </div>
  )
}
