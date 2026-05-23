import { LayoutGrid, ListTodo, BarChart2, Settings, Users, Zap, ChevronDown } from 'lucide-react'

const NAV = [
  { icon: LayoutGrid, label: 'Board', id: 'board' },
  { icon: ListTodo, label: 'My Tasks', id: 'tasks' },
  { icon: BarChart2, label: 'Analytics', id: 'analytics' },
  { icon: Users, label: 'Team', id: 'team' },
]

export default function Sidebar({ activeView, setActiveView }) {
  return (
    <aside style={{
      width: '220px',
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      padding: '0',
      flexShrink: 0,
    }}>
      {/* Logo */}
      <div style={{
        padding: '20px 16px 16px',
        borderBottom: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <div style={{
          width: 32, height: 32,
          background: 'linear-gradient(135deg, #6366f1, #8b5cf6)',
          borderRadius: '8px',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <Zap size={16} color="#fff" fill="#fff" />
        </div>
        <div>
          <div style={{ fontSize: '15px', fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.3px' }}>TaskFlow</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)', marginTop: '1px' }}>Engineering</div>
        </div>
      </div>

      {/* Project selector */}
      <div style={{ padding: '12px 10px 8px' }}>
        <div style={{
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          padding: '6px 8px', borderRadius: '6px', cursor: 'pointer',
          color: 'var(--text-muted)', fontSize: '11px', fontWeight: 600,
          textTransform: 'uppercase', letterSpacing: '0.06em',
        }}>
          <span>Projects</span>
          <ChevronDown size={12} />
        </div>

        <div style={{
          padding: '6px 8px',
          borderRadius: '6px',
          background: 'var(--accent-light)',
          display: 'flex', alignItems: 'center', gap: '8px',
          cursor: 'pointer', marginBottom: '2px',
        }}>
          <div style={{
            width: 6, height: 6, borderRadius: '50%', background: 'var(--accent)', flexShrink: 0,
          }} />
          <span style={{ fontSize: '13px', fontWeight: 500, color: 'var(--text)' }}>Conversation </span>
        </div>
      </div>

      {/* Nav */}
      <nav style={{ padding: '4px 10px', flex: 1 }}>
        {NAV.map(({ icon: Icon, label, id }) => (
          <button
            key={id}
            onClick={() => setActiveView(id)}
            style={{
              width: '100%',
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              padding: '8px 8px',
              borderRadius: '6px',
              background: activeView === id ? 'var(--accent-light)' : 'transparent',
              color: activeView === id ? 'var(--accent)' : 'var(--text-muted)',
              fontSize: '13px',
              fontWeight: activeView === id ? 600 : 400,
              marginBottom: '2px',
              transition: 'all 0.15s',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            <Icon size={15} />
            {label}
          </button>
        ))}
      </nav>

      {/* User */}
      <div style={{
        padding: '12px 16px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
      }}>
        <div style={{
          width: 28, height: 28, borderRadius: '50%',
          background: 'linear-gradient(135deg, #f59e0b, #ef4444)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: '11px', fontWeight: 700, color: '#fff', flexShrink: 0,
        }}>MH</div>
        <div style={{ minWidth: 0 }}>
          <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>Mahima Hans</div>
          <div style={{ fontSize: '11px', color: 'var(--text-muted)' }}>Admin</div>
        </div>
        <Settings size={14} color="var(--text-dim)" style={{ marginLeft: 'auto', flexShrink: 0 }} />
      </div>
    </aside>
  )
}
