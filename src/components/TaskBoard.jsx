import TaskCard from './TaskCard.jsx'

const COLUMNS = [
  { id: 'todo', label: 'To Do', color: '#7b7f99', dot: '#7b7f99' },
  { id: 'in-progress', label: 'In Progress', color: '#6366f1', dot: '#6366f1' },
  { id: 'done', label: 'Done', color: '#10b981', dot: '#10b981' },
]

export default function TaskBoard({ tasks, onCompleteTask }) {
  return (
    <main style={{
      flex: 1,
      overflow: 'auto',
      padding: '20px',
      background: 'var(--bg)',
    }}>
      <div style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(3, 1fr)',
        gap: '16px',
        minWidth: '800px',
      }}>
        {COLUMNS.map(col => {
          const colTasks = tasks.filter(t => t.status === col.id)
          return (
            <div key={col.id}>
              {/* Column header */}
              <div style={{
                display: 'flex', alignItems: 'center', gap: '8px',
                marginBottom: '12px', padding: '0 4px',
              }}>
                <div style={{
                  width: 8, height: 8, borderRadius: '50%', background: col.dot,
                }} />
                <span style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text)' }}>
                  {col.label}
                </span>
                <span style={{
                  fontSize: '11px', fontWeight: 600,
                  color: 'var(--text-muted)',
                  background: 'var(--surface)',
                  border: '1px solid var(--border)',
                  padding: '1px 7px', borderRadius: '20px',
                  marginLeft: '2px',
                }}>
                  {colTasks.length}
                </span>
              </div>

              {/* Cards */}
              <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                {colTasks.map(task => (
                  <TaskCard key={task.id} task={task} onComplete={onCompleteTask} />
                ))}

                {/* Add card placeholder */}
                <button style={{
                  width: '100%', padding: '10px',
                  background: 'transparent',
                  border: '1.5px dashed var(--border)',
                  borderRadius: '10px',
                  color: 'var(--text-dim)',
                  fontSize: '13px',
                  cursor: 'pointer',
                  marginTop: '2px',
                }}>
                  + Add task
                </button>
              </div>
            </div>
          )
        })}
      </div>
    </main>
  )
}
