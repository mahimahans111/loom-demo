import { useState } from 'react'
import { MessageSquare, CheckCircle, Clock, AlertCircle, Loader } from 'lucide-react'

const PRIORITY_CONFIG = {
  high: { label: 'High', color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  medium: { label: 'Medium', color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  low: { label: 'Low', color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
}

const TAG_COLORS = {
  red: { color: '#ef4444', bg: 'rgba(239,68,68,0.12)' },
  blue: { color: '#3b82f6', bg: 'rgba(59,130,246,0.12)' },
  yellow: { color: '#f59e0b', bg: 'rgba(245,158,11,0.12)' },
  purple: { color: '#8b5cf6', bg: 'rgba(139,92,246,0.12)' },
  green: { color: '#10b981', bg: 'rgba(16,185,129,0.12)' },
}

export default function TaskCard({ task, onComplete }) {
  const [loading, setLoading] = useState(false)
  const priority = PRIORITY_CONFIG[task.priority]
  const tagStyle = TAG_COLORS[task.tagColor] || TAG_COLORS.blue

  const handleComplete = async () => {
    if (loading || task.status === 'done') return
    setLoading(true)
    await onComplete(task.id)
    setLoading(false)
  }

  const isDone = task.status === 'done'

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: '12px',
      padding: '14px',
      cursor: 'default',
      transition: 'border-color 0.15s, box-shadow 0.15s',
      opacity: isDone ? 0.6 : 1,
    }}
    onMouseEnter={e => {
      e.currentTarget.style.borderColor = '#3a3d5a'
      e.currentTarget.style.boxShadow = '0 4px 16px rgba(0,0,0,0.3)'
    }}
    onMouseLeave={e => {
      e.currentTarget.style.borderColor = 'var(--border)'
      e.currentTarget.style.boxShadow = 'none'
    }}>

      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '8px', marginBottom: '8px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '6px', flexWrap: 'wrap' }}>
          {/* Tag */}
          <span style={{
            fontSize: '10px', fontWeight: 600, padding: '2px 7px', borderRadius: '20px',
            color: tagStyle.color, background: tagStyle.bg, letterSpacing: '0.04em',
          }}>
            {task.tag}
          </span>
          {/* Priority */}
          <span style={{
            fontSize: '10px', fontWeight: 600, padding: '2px 7px', borderRadius: '20px',
            color: priority.color, background: priority.bg, letterSpacing: '0.04em',
          }}>
            {priority.label}
          </span>
        </div>
        {/* ID */}
        <span style={{ fontSize: '11px', color: 'var(--text-dim)', flexShrink: 0 }}>{task.id}</span>
      </div>

      {/* Title */}
      <p style={{
        fontSize: '13px',
        fontWeight: 500,
        color: 'var(--text)',
        lineHeight: 1.5,
        marginBottom: '6px',
        textDecoration: isDone ? 'line-through' : 'none',
      }}>
        {task.title}
      </p>

      {/* Description */}
      <p style={{
        fontSize: '12px',
        color: 'var(--text-muted)',
        lineHeight: 1.55,
        marginBottom: '12px',
        display: '-webkit-box',
        WebkitLineClamp: 2,
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
      }}>
        {task.description}
      </p>

      {/* Footer */}
      <div style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        paddingTop: '10px', borderTop: '1px solid var(--border)',
      }}>
        {/* Left: assignee + due */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: 24, height: 24, borderRadius: '50%',
            background: task.assignee.color,
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: '9px', fontWeight: 700, color: '#fff', flexShrink: 0,
          }}>
            {task.assignee.initials}
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
            <Clock size={11} />
            <span style={{ fontSize: '11px' }}>{task.dueDate}</span>
          </div>
          {task.comments > 0 && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '4px', color: 'var(--text-muted)' }}>
              <MessageSquare size={11} />
              <span style={{ fontSize: '11px' }}>{task.comments}</span>
            </div>
          )}
        </div>

        {/* Complete button */}
        {!isDone ? (
          <button
            onClick={handleComplete}
            disabled={loading}
            style={{
              display: 'flex', alignItems: 'center', gap: '5px',
              padding: '5px 10px', borderRadius: '6px',
              background: loading ? 'var(--accent-light)' : 'var(--accent-light)',
              border: '1px solid var(--accent)',
              color: 'var(--accent)', fontSize: '11px', fontWeight: 600,
              cursor: loading ? 'not-allowed' : 'pointer',
              transition: 'all 0.15s',
              opacity: loading ? 0.7 : 1,
            }}
          >
            {loading ? (
              <>
                <Loader size={11} style={{ animation: 'spin 1s linear infinite' }} />
                Saving...
              </>
            ) : (
              <>
                <CheckCircle size={11} />
                Mark Complete
              </>
            )}
          </button>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px', color: 'var(--green)', fontSize: '11px', fontWeight: 600 }}>
            <CheckCircle size={11} />
            Completed
          </div>
        )}
      </div>
    </div>
  )
}
