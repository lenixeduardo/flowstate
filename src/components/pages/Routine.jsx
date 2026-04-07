import { useState } from 'react'
import { ROUTINE } from '../../lib/constants'

export default function Routine() {
  const [routine, setRoutine] = useState(ROUTINE)

  const handleTimeChange = (blockIndex, value) => {
    setRoutine((prev) =>
      prev.map((block, i) =>
        i === blockIndex ? { ...block, time: value } : block
      )
    )
  }

  const handleEventChange = (blockIndex, eventIndex, field, value) => {
    setRoutine((prev) =>
      prev.map((block, i) => {
        if (i !== blockIndex) return block
        return {
          ...block,
          events: block.events.map((event, j) =>
            j === eventIndex ? { ...event, [field]: value } : event
          ),
        }
      })
    )
  }

  return (
    <div className="content">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Rotina ideal — Template deep work</span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>Personalizável</span>
        </div>
        <div className="time-blocks">
          {routine.map((block, blockIndex) => (
            <div className="time-block" key={blockIndex}>
              <div className="time-label">
                <input
                  className="routine-input time-input"
                  type="time"
                  value={block.time}
                  onChange={(e) => handleTimeChange(blockIndex, e.target.value)}
                />
              </div>
              <div className="time-events">
                {block.events.map((ev, eventIndex) => (
                  <div key={eventIndex} className={`time-event editable ${ev.color}`}>
                    <input
                      className="routine-input event-title"
                      value={ev.name}
                      onChange={(e) => handleEventChange(blockIndex, eventIndex, 'name', e.target.value)}
                    />
                    <textarea
                      className="routine-input event-sub"
                      rows={1}
                      value={ev.sub}
                      onChange={(e) => handleEventChange(blockIndex, eventIndex, 'sub', e.target.value)}
                    />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
