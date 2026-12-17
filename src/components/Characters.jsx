import { useState } from 'react'
import Tilt from './Tilt.jsx'
import { characters } from '../data/stages.js'
import amr from '../assets/amr.webp'
import abla from '../assets/abla.webp'
import rafiq from '../assets/rafiq.webp'
import hako from '../assets/hako.webp'

const art = { amr, abla, rafiq, hako }

export default function Characters({ lang = 'ar' }) {
  const en = lang === 'en'
  const [index, setIndex] = useState(0)
  const c = characters[index]
  const name = en ? c.nameEn : c.name
  return (
    <section className="section chars theme-dark" id="characters" data-theme="dark" aria-label={en ? 'Characters' : 'الشخصيات'}>
      <div className="wrap">
        <div className="section-head"><div>
          <span className="eyebrow reveal">{en ? 'Characters' : 'الشخصيات'}</span>
          <h2 className="h2 reveal">{en ? <>Meet your <span className="grad">companions</span></> : <>اتعرّفوا على <span className="grad">أصحاب الرحلة</span></>}</h2>
        </div></div>
        <div className="char-layout" style={{ '--accent': c.accent }}>
          <div className="char-stage"><Tilt className="char-tilt"><img className="char-img" src={art[c.id]} alt={name} /></Tilt></div>
          <div id="char-panel" role="tabpanel" aria-live="polite">
            <span className="char-role">{en ? c.roleEn : c.role}</span>
            <h3 className="char-name">{name}</h3>
            <p className="char-desc">{en ? c.descEn : c.desc}</p>
            <blockquote className="char-quote">{en ? `“${c.quoteEn}”` : `«${c.quote}»`}</blockquote>
            <div className="tabs" role="tablist" aria-label={en ? 'Choose a character' : 'اختاروا شخصية'}>
              {characters.map((item, i) => <button type="button" role="tab" aria-controls="char-panel" className="tab" key={item.id} aria-selected={i === index} onClick={() => setIndex(i)}>{en ? item.nameEn : item.name}</button>)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
