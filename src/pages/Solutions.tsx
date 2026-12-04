import { Link } from 'react-router-dom'
import Glass from '../components/Glass'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { artById } from '../components/Art'
import { process, services } from '../data/content'

const layout = ['cap--wide cap--3', 'cap--3', 'cap--2', 'cap--2', 'cap--2', 'cap--3', 'cap--3']

export default function Solutions() {
  return (
    <>
      <section className="phead wrap">
        <h1 className="metal">Seven ways to put technology to work.</h1>
        <p className="lede">Software, websites, applications, AI, connected devices, digital advice and research. Most real projects borrow from more than one.</p>
        <div className="row"><Button to="/contact">Start a project</Button><Button to="/projects" variant="ghost">See our work</Button></div>
      </section>

      <section className="wrap" style={{ paddingBottom: 'clamp(60px,8vw,120px)' }}>
        <div className="caps-grid">
          {services.map((s, i) => {
            const Art = artById[s.id]
            return (
              <Glass key={s.id} className={`cap ${layout[i]}`}>
                <div className="cap__text">
                  <h3>{s.name}</h3>
                  <p><strong style={{ color: 'var(--text)', fontWeight: 500 }}>{s.line}</strong> {s.body}</p>
                  <ul className="tags">{s.tags.map((t) => <li key={t}>{t}</li>)}</ul>
                </div>
                <Art />
              </Glass>
            )
          })}
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">Systems we have designed and built.</h2>
          <p>Our own products and client platforms show how we work when the problem is a real one.</p>
        </Reveal>
        <div className="systems">
          <Glass className="system" style={{ ['--acc' as string]: '#34d3a9' }}>
            <span className="pill"><i />Inventral product</span>
            <h3>Smart Rentals</h3>
            <p>Property and rental management: operations, tenants, rent tracking and administration.</p>
            <Link className="link" to="/smart-rentals" style={{ justifySelf: 'start' }}>See the product</Link>
          </Glass>
          <Glass className="system">
            <span className="pill"><i />Client project</span>
            <h3>HMG Realty</h3>
            <p>A real estate platform developed for a client. Client work, not an Inventral product.</p>
            <Link className="link" to="/projects" style={{ justifySelf: 'start' }}>See the project</Link>
          </Glass>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">How working together usually goes.</h2>
          <p>You see progress throughout, and you always know what comes next.</p>
        </Reveal>
        <ol className="steps">
          {process.map((p) => <li className="step" key={p.name}><h3>{p.name}</h3><p>{p.body}</p></li>)}
        </ol>
      </section>
    </>
  )
}
