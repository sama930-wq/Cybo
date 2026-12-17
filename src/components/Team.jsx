import { teams } from '../data/stages.js'
import amr from '../assets/amr.webp'
import abla from '../assets/abla.webp'
import { Wordmark } from './Logo.jsx'

export function Team({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section team theme-light" id="team" data-theme="light" aria-label={en ? 'The team' : 'التيم'}>
      <div className="wrap">
        <div className="section-head"><div>
          <span className="eyebrow reveal">{en ? 'The team' : 'التيم'}</span>
          <h2 className="h2 reveal">{en ? <>Four teams, <span className="grad">one game</span></> : <>أربع تيمات، <span className="grad">ولعبة واحدة</span></>}</h2>
        </div></div>
        <div className="team-grid">
          {teams.map((t) => <article className="team-card reveal" key={t.nameEn}>
            <b>{en ? t.nameEn : t.name}</b><div className="cnt">{t.count}</div><p>{en ? t.roleEn : t.role}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}

export function CTA({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="cta theme-dark" id="cta" data-theme="dark" aria-label={en ? 'Feedback' : 'رأيكم'}>
      <img className="cta-char r" src={amr} alt="" loading="lazy" />
      <img className="cta-char l" src={abla} alt="" loading="lazy" />
      <div className="wrap cta-inner">
        <h2 className="h2 reveal">{en ? <>We want <span className="grad">your feedback</span></> : <>عايزين <span className="grad">رأيكم</span></>}</h2>
        <p className="lead reveal">{en ? 'This site is a task presenting suggestions to the team. Tell us what to keep, change, or drop.' : 'الموقع ده تاسك بنعرض بيه اقتراحات للتيم. قولوا نبقي إيه ونغيّر إيه ونشيل إيه.'}</p>
        <a className="btn btn-primary" href="#ideas">{en ? 'See the suggestions' : 'شوفوا الاقتراحات'}</a>
      </div>
      <footer><div className="wrap foot-inner"><Wordmark lang={lang} /><span>{en ? 'NEXO · Web team task for Wasla Tech teams. All scenarios are fictional.' : 'نيكسو · تاسك فريق الويب لتيمات Wasla Tech. كل المواقف خيالية.'}</span></div></footer>
    </section>
  )
}
