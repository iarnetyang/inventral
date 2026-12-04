import { useState } from 'react'
import { Link } from 'react-router-dom'
import Button from '../components/Button'
import Glass from '../components/Glass'
import { HmgSite } from '../components/Mockups'

const filters = ['All', 'Client work', 'Our products'] as const

export default function Projects() {
  const [f, setF] = useState<(typeof filters)[number]>('All')
  const show = (k: string) => f === 'All' || f === k
  return (
    <>
      <section className="phead wrap">
        <h1 className="metal">Work, in context.</h1>
        <p className="lede">Selected client projects and the products we own, kept clearly apart so you always know whose work you are looking at.</p>
      </section>

      <section className="wrap">
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map((x) => <button key={x} aria-pressed={f === x} onClick={() => setF(x)}>{x}</button>)}
        </div>
        <div className="work">
          {show('Client work') && (
            <Glass className="work__item work__item--big">
              <div>
                <span className="pill"><i />Client project</span>
                <h3 style={{ fontSize: 'clamp(1.8rem,3.4vw,3rem)', marginTop: 18 }}>HMG Realty</h3>
                <p>A real estate platform developed by Inventral Tech for its client, HMG Realty.</p>
                <p style={{ marginTop: 18 }}><a className="link" href="#hmg" onClick={(e) => { e.preventDefault(); document.getElementById('hmg')?.scrollIntoView({ behavior: 'smooth' }) }}>Read the case study</a></p>
              </div>
              <div className="work__thumb" style={{ background: 'linear-gradient(135deg,#cddae9,#e9e1d3)' }}><HmgThumb /></div>
            </Glass>
          )}
          {show('Our products') && (
            <>
              <Link to="/smart-rentals" style={{ textDecoration: 'none' }}>
                <Glass className="work__item">
                  <div className="work__thumb work__thumb--rent"><b>Smart Rentals</b></div>
                  <div><span className="pill" style={{ ['--acc' as string]: '#34d3a9' }}><i />Inventral product</span><h3 style={{ marginTop: 14 }}>Smart Rentals</h3><p>Property and rental management.</p></div>
                </Glass>
              </Link>
            </>
          )}
        </div>
      </section>

      <section id="hmg" className="section wrap">
        <div className="section-head">
          <span className="pill"><i />Client project, not an Inventral product</span>
          <h2 className="metal">Case study: HMG Realty</h2>
          <p>A real estate platform developed by Inventral Tech as client work. The platform belongs to HMG Realty.</p>
        </div>
        <div className="facts">
          <div><small>The client</small><p>HMG Realty, a real estate business.</p></div>
          <div><small>Our role</small><p>Design and development of the platform, delivered by Inventral Tech.</p></div>
          <div><small>Ownership</small><p>A client platform. It is not one of our products.</p></div>
        </div>
        <Glass spot={false} className="case-stage"><HmgSite /></Glass>
        <p className="case-note">An illustrative recreation drawn for this portfolio, not a screenshot of the live platform. Detailed scope, screenshots and results will be added with the client's approval.</p>
        <div className="row" style={{ marginTop: 40 }}><Button to="/contact">Start a project like this</Button></div>
      </section>
    </>
  )
}

function HmgThumb() {
  return (
    <svg viewBox="0 0 300 160" width="100%" height="100%" preserveAspectRatio="xMidYMax slice" aria-hidden>
      <circle cx="240" cy="40" r="22" fill="#f6e3a8" />
      <path d="M0 160V104l56-32 56 32v56zM120 160V84h70v76zM200 160V96l50-24 50 24v64z" fill="#2c3e57" />
      <g fill="#f3c46b"><rect x="38" y="110" width="14" height="14" /><rect x="64" y="110" width="14" height="14" /><rect x="136" y="98" width="12" height="12" /><rect x="162" y="98" width="12" height="12" /></g>
    </svg>
  )
}
