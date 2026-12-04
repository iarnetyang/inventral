import { useMemo, useRef, useState } from 'react'
import type { KeyboardEvent, PointerEvent } from 'react'
import Button from '../components/Button'
import Glass from '../components/Glass'
import Reveal from '../components/Reveal'

const areas = [
  { id: 'iot', tab: 'IoT and automation', title: 'Connected things', q: 'What could a building, a farm or a shop tell us if inexpensive sensors could be heard?', list: ['Low-power sensing', 'Behaviour on unreliable networks', 'Dashboards people can act on'] },
  { id: 'emerging', tab: 'Emerging technology', title: 'What is next', q: 'Which new capabilities are ready to be useful, and which are still only impressive in a demo?', list: ['Practical uses of AI', 'Small, honest prototypes', 'Signals worth following'] },
  { id: 'robotics', tab: 'Robotics', title: 'Machines that help', q: 'Where could simple, well-built machines take on work that is repetitive or hard on people?', list: ['Basic mechanisms and control', 'Sensors working with software', 'Realistic first problems to solve'], note: 'Robotics is an area of interest we are exploring. It is not a current service or programme.' },
  { id: 'experiments', tab: 'Experimentation', title: 'Learning by building', q: 'What do we learn when we build the rough version before we are sure it is a good idea?', list: ['Quick experiments with clear questions', 'Recording what happened', 'Deciding what to develop or drop'] },
] as const

const steps = [
  { name: 'Wonder', body: 'Name the question.' },
  { name: 'Tinker', body: 'Build a rough experiment.' },
  { name: 'Learn', body: 'Record what happened.' },
  { name: 'Decide', body: 'Develop it, change it or drop it.' },
]

function SensorLab() {
  const field = useRef<HTMLDivElement>(null)
  const [hub, setHub] = useState({ x: 260, y: 150 })
  const [radius, setRadius] = useState(120)
  const nodes = useMemo(() => Array.from({ length: 40 }, (_, i) => ({ x: ((i % 8) + 0.5 + Math.sin(i * 12.9) * 0.28) / 8, y: (Math.floor(i / 8) + 0.5 + Math.cos(i * 7.3) * 0.28) / 5 })), [])
  const w = field.current?.clientWidth ?? 900
  const h = field.current?.clientHeight ?? 400
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    setHub({ x: e.clientX - r.left, y: e.clientY - r.top })
  }
  const nudge = (e: KeyboardEvent<HTMLDivElement>) => {
    const amount = 24
    if (!['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) return
    e.preventDefault()
    setHub((point) => ({
      x: Math.max(0, Math.min(w, point.x + (e.key === 'ArrowLeft' ? -amount : e.key === 'ArrowRight' ? amount : 0))),
      y: Math.max(0, Math.min(h, point.y + (e.key === 'ArrowUp' ? -amount : e.key === 'ArrowDown' ? amount : 0))),
    }))
  }
  const inRange = nodes.map((n) => Math.hypot(n.x * w - hub.x, n.y * h - hub.y) <= radius)
  const count = inRange.filter(Boolean).length
  return (
    <Glass spot={false} className="lab">
      <div className="lab__field" ref={field} onPointerMove={move} onPointerDown={move} onKeyDown={nudge} tabIndex={0} role="img" aria-label="Illustration of a sensor network. Move across it, or use the arrow keys when focused, to see which sensors a hub can hear.">
        {nodes.map((n, i) => <span key={i} className={`lab__node${inRange[i] ? ' on' : ''}`} style={{ left: `${n.x * 100}%`, top: `${n.y * 100}%` }} />)}
        <span className="lab__range" style={{ left: hub.x, top: hub.y, width: radius * 2, height: radius * 2 }} />
        <span className="lab__hub" style={{ left: hub.x, top: hub.y }} />
      </div>
      <div className="lab__bar">
        <label>Signal range
          <input type="range" min="60" max="260" value={radius} onChange={(e) => setRadius(Number(e.target.value))} aria-label="Signal range" />
        </label>
        <output aria-live="polite">{count} of {nodes.length} sensors in range</output>
      </div>
    </Glass>
  )
}

export default function Research() {
  const [id, setId] = useState<(typeof areas)[number]['id']>('iot')
  const a = areas.find((x) => x.id === id)!
  return (
    <>
      <section className="phead wrap">
        <h1 className="metal">Curiosity, with a soldering iron nearby.</h1>
        <p className="lede">Research and Innovation is where we follow our interest in emerging technology, IoT, robotics and whatever might come next. These are areas of exploration, not finished offerings.</p>
      </section>

      <section className="wrap" style={{ paddingBottom: 'clamp(50px,7vw,110px)' }}>
        <SensorLab />
        <p className="case-note">An illustration of how a sensor network listens. Move across the field or focus it and use the arrow keys. This is not a live system.</p>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">Questions on the bench.</h2>
          <p>The things we are curious about right now. Each one starts as a question, not a product.</p>
        </Reveal>
        <div className="tabs" role="tablist" aria-label="Areas of exploration">
          {areas.map((x) => <button key={x.id} id={`research-tab-${x.id}`} role="tab" aria-selected={id === x.id} aria-controls="research-panel" onClick={() => setId(x.id)}>{x.tab}</button>)}
        </div>
        <Glass className="focus" id="research-panel" role="tabpanel" aria-labelledby={`research-tab-${a.id}`}>
          <div>
            <h3>{a.title}</h3>
            <p style={{ fontSize: '1.25rem', color: 'var(--text)', fontFamily: 'var(--display)', letterSpacing: '-0.02em', lineHeight: 1.35 }}>{a.q}</p>
            {'note' in a && <p className="note">{a.note}</p>}
          </div>
          <div>
            <h4>Things we want to understand</h4>
            <ul>{a.list.map((l) => <li key={l}>{l}</li>)}</ul>
          </div>
        </Glass>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">From question to something real.</h2>
          <p>Every experiment follows the same short loop, and most of them end with "drop it". That is the point.</p>
        </Reveal>
        <ol className="steps">{steps.map((s) => <li className="step" key={s.name}><h3>{s.name}</h3><p>{s.body}</p></li>)}</ol>
        <div className="row" style={{ marginTop: 44 }}><Button to="/contact">Share an idea to explore</Button></div>
      </section>
    </>
  )
}
