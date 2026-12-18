import keyart from '../assets/keyart.webp'
import amr from '../assets/amr.webp'
import abla from '../assets/abla.webp'

export default function Hero({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="hero theme-dark" id="top" data-theme="dark" aria-label={en ? 'NEXO introduction' : 'مقدمة NEXO'}>
      <div className="hero-bg"><img src={keyart} alt={en ? 'NEXO adventure worlds' : 'عوالم NEXO الخيالية'} width="1600" height="900" fetchPriority="high" decoding="async" /></div>
      <div className="hero-wash" aria-hidden="true" />
      <div className="glow g1" aria-hidden="true" /><div className="glow g2" aria-hidden="true" />
      <div className="hero-char amr" aria-hidden="true"><img className="d-abla" src={abla} alt="" decoding="async" /><img className="d-amr" src={amr} alt="" decoding="async" /></div>
      <div className="wrap hero-wrap">
        <div className="hero-inner">
          <span className="eyebrow hero-eyebrow"><span>{en ? 'A CYBER-SMART ADVENTURE' : 'مغامرة بتعلّم الأمان الرقمي'}</span><i aria-hidden="true" /><span>{en ? 'A learning adventure for kids' : 'مغامرة تعليمية للأطفال'}</span></span>
          <h1>
            <span className="line"><span>{en ? 'Play smart.' : 'المغامرة تبدأ'}</span></span>
            <span className="line"><span><span className="grad">{en ? 'Stay safe.' : 'بوعي'}</span></span></span>
          </h1>
          <p className="lead">{en
            ? 'Join Antar, Abla, and Rafiq as kids learn to spot a trick before it catches them — through familiar digital situations, not lectures.'
            : 'مع عنتر وعبلة ورفيق، بيتعلّم الأطفال يكتشفوا الخدعة قبل ما يقعوا فيها — من خلال مواقف رقمية قريبة من حياتهم، مش محاضرات نظرية.'}</p>
          <div className="hero-motto">{en ? <>PLAY <b>·</b> NOTICE <b>·</b> PROTECT</> : <>العبوا <b>·</b> لاحظوا <b>·</b> احموا بياناتكم</>}</div>
          <div className="hero-cta">
            <a className="btn btn-primary" href="#stages">{en ? 'Explore NEXO' : 'اكتشفوا عالم NEXO'} <span aria-hidden="true">{en ? '→' : '←'}</span></a>
            <a className="btn btn-ghost" href="#idea">{en ? 'How it works' : 'إزاي بتشتغل؟'}</a>
          </div>
          <div className="hero-meta">
            <span>{en ? 'Ages 7–15' : 'من 7 إلى 15 سنة'}</span>
            <span>{en ? 'Three age bands' : 'ثلاث فئات عمرية'}</span>
            <span>{en ? 'Practice digital safety' : 'تدريب عملي على الأمان الرقمي'}</span>
          </div>
        </div>
      </div>
      <div className="scroll-hint" aria-hidden="true"><span>{en ? 'Scroll to discover the story' : 'اسحبوا لاكتشاف الحكاية'}</span><i /></div>
    </section>
  )
}
