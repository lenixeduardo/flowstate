import { getInitials } from '../../lib/auth'

const NAV_ITEMS = [
  { id: 'dashboard',    icon: '⬡', label: 'Dashboard' },
  { id: 'tasks',        icon: '✓', label: 'Tarefas' },
  { id: 'goals',        icon: '◎', label: 'Metas' },
  { id: 'routine',      icon: '⊙', label: 'Rotina' },
  { id: 'productivity', icon: '▦', label: 'Produtividade' },
]

function NavItems({ page, setPage, pendingCount, close }) {
  return (
    <div className="sidebar-section">
      <div className="sidebar-label">Navegação</div>
      {NAV_ITEMS.map((item) => (
        <div
          key={item.id}
          className={`sidebar-item ${page === item.id ? 'active' : ''}`}
          onClick={() => { setPage(item.id); close?.() }}
        >
          <span className="sidebar-icon">{item.icon}</span>
          {item.label}
          {item.id === 'tasks' && pendingCount > 0 && (
            <span className={`badge ${page === item.id ? 'ab' : ''}`}>
              {pendingCount}
            </span>
          )}
        </div>
      ))}
    </div>
  )
}

function UserSection({ user, onLogout }) {
  return (
    <div className="sidebar-bottom">
      <div className="user-pill">
        <div className="avatar">{getInitials(user.name)}</div>
        <div>
          <div className="user-name">{user.name.split(' ')[0]}</div>
          <div className="user-plan">FlowState</div>
        </div>
      </div>
      <div className="logout-btn" onClick={onLogout}>
        <span className="logout-icon">⎋</span>
        Sair da conta
      </div>
    </div>
  )
}

export function Sidebar({ page, setPage, pendingCount, user, onLogout }) {
  return (
    <div className="sidebar">
      <div className="sidebar-logo">
        <div className="logo-mark">F</div>
        <span className="logo-text">FlowState</span>
      </div>
      <NavItems page={page} setPage={setPage} pendingCount={pendingCount} />
      <UserSection user={user} onLogout={onLogout} />
    </div>
  )
}

export function Drawer({ open, onClose, page, setPage, pendingCount, user, onLogout }) {
  return (
    <>
      <div
        className={`drawer-overlay ${open ? 'open' : ''}`}
        onClick={onClose}
      />
      <div className={`drawer ${open ? 'open' : ''}`}>
        <div className="sidebar-logo">
          <div className="logo-mark">F</div>
          <span className="logo-text">FlowState</span>
        </div>
        <NavItems
          page={page}
          setPage={setPage}
          pendingCount={pendingCount}
          close={onClose}
        />
        <UserSection user={user} onLogout={onLogout} />
      </div>
    </>
  )
}
