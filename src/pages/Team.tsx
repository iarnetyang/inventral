import Glass from '../components/Glass'
import { team } from '../data/content'

const initials = (n: string) => n.split(' ').map((w) => w[0]).join('').slice(0, 2)

export default function Team() {
  return (
    <>
      <section className="phead wrap">
        <h1 className="metal">The founding team.</h1>
        <p className="lede">Five people building technology for clients and products of our own. Profiles are added here as each team member is confirmed.</p>
      </section>
      <section className="wrap" style={{ paddingBottom: 'clamp(40px,6vw,90px)' }}>
        <ul className="team">
          {team.map((p, i) => (
            <li key={i} style={{ display: 'contents' }}>
              <Glass spot={!p.placeholder} className={`person ${i === 0 ? 'person--lead' : 'person--sm'}${p.placeholder ? ' person--ph' : ''}`}>
                <div className={`portrait${i === 0 ? ' portrait--lead' : ''}${p.placeholder ? ' portrait--empty' : ''}`} aria-hidden>
                  {p.photo ? <img src={p.photo} alt="" /> : <span>{p.placeholder ? '+' : initials(p.name)}</span>}
                </div>
                <div>
                  <h3>{p.name}</h3>
                  <small>{p.role}</small>
                  <p>{p.bio}</p>
                </div>
              </Glass>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
