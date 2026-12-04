import { Link } from 'react-router-dom'
import Glass from '../components/Glass'
import Reveal from '../components/Reveal'
import Button from '../components/Button'
import { process, values } from '../data/content'

export default function About() {
  return (
    <>
      <section className="phead wrap">
        <h1 className="metal">Built to invent, not just to deliver.</h1>
        <p className="lede">Inventral Tech is a technology company that builds solutions, products and ideas, with a clear ambition: that more of Africa's digital future is designed and owned on the continent.</p>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="who">
          <Reveal><h2 className="metal">Who we are</h2></Reveal>
          <Reveal delay={0.1} className="who__text">
            <p className="statement"><strong>We take on problems for clients,</strong> and we choose problems of our own to build products around.</p>
            <p>Our solutions side designs and develops software, websites, digital platforms and intelligent technology for organisations. Our products side conceptualises, develops and owns digital products that address real-world problems.</p>
            <p>Doing both keeps us honest. Building products means we live with the consequences of our own decisions, and that experience makes the work we do for clients better.</p>
          </Reveal>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <div className="mv">
          <Glass>
            <small>Our mission</small>
            <p>To design and build useful technology that answers real problems, for the clients we work with and through products of our own.</p>
          </Glass>
          <Glass>
            <small>Our vision</small>
            <p>An Africa whose digital future is shaped by solutions imagined, built and owned on the continent, with Inventral Tech among its builders.</p>
          </Glass>
        </div>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">We believe the people closest to a problem can build the answer to it.</h2>
          <p>That is why we treat local context as a design input, and why we make our own products alongside client work. These are the values we hold ourselves to.</p>
        </Reveal>
        <ul className="values">
          {values.map((v) => <li key={v.name}><h3>{v.name}</h3><p>{v.body}</p></li>)}
        </ul>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Reveal className="section-head section-head--split">
          <h2 className="metal">Our approach to innovation.</h2>
          <p>Ideas are cheap and working software is not, so we test early, show our work and let real use decide what to keep.</p>
        </Reveal>
        <ol className="steps">
          {process.map((p) => <li className="step" key={p.name}><h3>{p.name}</h3><p>{p.body}</p></li>)}
        </ol>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass className="mark">
          <img src="/inventral-logo-1200.png" width={360} height={240} alt="Inventral Tech logo with the tagline Innovating Africa's Digital Future." className="logo-lockup" />
          <div>
            <h2>A name and ambition in one identity.</h2>
            <p>This proposed logo brings Inventral Tech together with its ambition to innovate Africa's digital future. It anchors our client work, products and research under one identity.</p>
          </div>
        </Glass>
      </section>

      <section className="section wrap" style={{ paddingTop: 0 }}>
        <Glass className="lead">
          <div className="portrait portrait--sm" aria-hidden><img src="/iarn-etyang.png" alt="" /></div>
          <div>
            <h3>Led by Iarn Etyang, Founder and CEO</h3>
            <p>Iarn sets the direction for both sides of Inventral Tech: the technology it builds for clients and the products it develops for itself.</p>
            <div className="row"><Button to="/team" variant="ghost">Meet the founding team</Button><Link className="link" to="/contact">Talk to us</Link></div>
          </div>
        </Glass>
      </section>
    </>
  )
}
