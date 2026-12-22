import SectionHead from './SectionHead'
import Icon from './Icon'
import { CLIENTS } from '@/content/site'

export default function ClientsSection({ tint = false, id = 'clients' }) {
  return (
    <section className={`sec${tint ? ' tint' : ''}`} aria-labelledby={`${id}-h`}>
      <div className="wrap">
        <SectionHead
          id={`${id}-h`}
          title="Plans we administer"
          sub="Are you a participant? If your college is listed here, MNM Pensions keeps the records for your plan."
        />
        <ul className="roll">
          {CLIENTS.map((c) => (
            <li key={c.name}>
              <Icon name="cap" size={18} />
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
