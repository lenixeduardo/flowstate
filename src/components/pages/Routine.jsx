import { ROUTINE } from '../../lib/constants'

export default function Routine() {
  return (
    <div className="content">
      <div className="card">
        <div className="card-header">
          <span className="card-title">Rotina ideal — Template deep work</span>
          <span style={{ fontSize: 11, color: 'var(--muted)' }}>Personalizável</span>
        </div>
        <div className="time-blocks">
          {ROUTINE.map((block, i) => (
            <div className="time-block" key={i}>
              <div className="time-label">{block.time}</div>
              <div className="time-events">
                {block.events.map((ev, j) => (
                  <div key={j} className={`time-event ${ev.color}`}>
                    {ev.name}
                    {ev.sub && <div className="time-event-sub">{ev.sub}</div>}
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
