import { useEffect, useState } from 'react'
import amr from '../assets/amr.webp'
import abla from '../assets/abla.webp'
import amrGold from '../assets/amr-gold.webp'
import amrGreen from '../assets/amr-green.webp'
import amrRose from '../assets/amr-rose.webp'
import ablaGold from '../assets/abla-gold.webp'
import ablaGreen from '../assets/abla-green.webp'
import ablaRose from '../assets/abla-rose.webp'

const art = {
  amr: { '#34E0FF': amr, '#F5C24B': amrGold, '#4BE3A0': amrGreen, '#FF5F7E': amrRose },
  abla: { '#34E0FF': abla, '#F5C24B': ablaGold, '#4BE3A0': ablaGreen, '#FF5F7E': ablaRose },
}

function Head({ en, tag, tagEn, h, hEn, lead, leadEn }) {
  return (
    <div className="section-head"><div>
      <span className="eyebrow reveal">{en ? tagEn : tag}</span>
      <h2 className="h2 reveal">{en ? hEn : h}</h2>
    </div>{lead && <p className="lead reveal">{en ? leadEn : lead}</p>}</div>
  )
}

const colors = [['#34E0FF', 'سماوي', 'Sky'], ['#F5C24B', 'دهبي', 'Gold'], ['#4BE3A0', 'أخضر', 'Green'], ['#FF5F7E', 'وردي', 'Rose']]
const load = () => { try { return JSON.parse(localStorage.getItem('nexo-hero') || '{}') } catch { return {} } }

export function Builder({ lang = 'ar' }) {
  const en = lang === 'en'
  const saved = load()
  const [who, setWho] = useState(saved.who === 'abla' ? 'abla' : 'amr')
  const [name, setName] = useState(typeof saved.name === 'string' ? saved.name : '')
  const [color, setColor] = useState(colors.some((c) => c[0] === saved.color) ? saved.color : colors[0][0])
  useEffect(() => { try { localStorage.setItem('nexo-hero', JSON.stringify({ who, name, color })) } catch { /* optional */ } }, [who, name, color])
  const shown = name.trim() || (en ? 'Your hero' : 'بطلك')
  return (
    <section className="section problem builder theme-light" id="builder" data-theme="light" aria-label={en ? 'Build your hero' : 'اصنع بطلك'}>
      <div className="wrap">
        <Head en={en} tag="اصنع بطلك" tagEn="Build your hero" h={<>الطفل <span className="grad">بيصنع بطله</span></>} hEn={<>Kids <span className="grad">create their hero</span></>}
          lead="اقتراح لفكرة تخصيص البطل: الطفل يختار الشخصية ولون الدرع ويكتب اسمه. الاسم بيتحفظ على الجهاز بس." leadEn="A suggestion for the hero-customization idea: the child picks a character, a shield color, and types a name. The name is saved on the device only." />
        <div className="builder-grid reveal" style={{ '--hero': color }}>
          <div className="builder-stage"><img src={art[who][color]} alt={who === 'amr' ? (en ? 'Antar' : 'عنتر') : (en ? 'Abla' : 'عبلة')} /></div>
          <div className="builder-controls">
            <div className="builder-name" aria-live="polite">{shown}</div>
            <label className="builder-label" htmlFor="hero-name">{en ? 'Hero name' : 'اسم البطل'}</label>
            <input id="hero-name" className="builder-input" value={name} maxLength={14} onChange={(e) => setName(e.target.value)} placeholder={en ? 'Type a name' : 'اكتبوا اسم'} />
            <div className="builder-label">{en ? 'Look' : 'الشكل'}</div>
            <div className="tabs" role="group">
              {[['amr', 'عنتر', 'Antar'], ['abla', 'عبلة', 'Abla']].map(([k, a, e]) => <button type="button" key={k} className="tab" aria-pressed={who === k} aria-selected={who === k} onClick={() => setWho(k)}>{en ? e : a}</button>)}
            </div>
            <div className="builder-label">{en ? 'Shield glow' : 'لون الدرع'}</div>
            <div className="swatches" role="group">
              {colors.map(([c, a, e]) => <button type="button" key={c} className={`swatch ${color === c ? 'is-on' : ''}`} style={{ background: c }} aria-label={en ? e : a} aria-pressed={color === c} onClick={() => setColor(c)} />)}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

const ages = [
  { n: '7–9', c: '#34E0FF', t: 'الأساسيات', te: 'The basics', items: ['الجوايز والرسايل اللي بتستعجل', 'اسأل حد كبير قبل ما تضغط', 'كلمة السر سر'], ie: ['Prizes and messages that rush you', 'Ask a grown-up before tapping', 'A password is a secret'] },
  { n: '10–12', c: '#F5C24B', t: 'المتوسط', te: 'Going deeper', items: ['صلاحيات التطبيقات', 'الروابط والفلاشات الغريبة', 'كلمات سر أقوى'], ie: ['App permissions', 'Strange links and flash drives', 'Stronger passwords'] },
  { n: '13–15', c: '#FF5F7E', t: 'المتقدم', te: 'Advanced', items: ['المكالمات المنتحلة وأكواد التحقق', 'أمان الحسابات والتحقق بخطوتين', 'الخدع اللي بتخليك تنفّذ الأمر بنفسك'], ie: ['Impersonation calls and verification codes', 'Account safety and two-step sign-in', 'Tricks that make you act yourself'] },
]

export function Ages({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section idea ages theme-dark" id="ages" data-theme="dark" aria-label={en ? 'Age bands' : 'الفئات العمرية'}>
      <div className="wrap">
        <Head en={en} tag="الفئات العمرية" tagEn="Age bands" h={<>نفس المفاهيم، <span className="grad">بعمق أكبر</span></>} hEn={<>Same ideas, <span className="grad">more depth</span></>}
          lead="تقسيم مبدئي للمنهج حسب وصف المشروع. صناع السيناريوهات هم اللي يعتمدوا المواضيع الفعلية لكل فئة." leadEn="A first-draft split of the curriculum from the project brief. The Scenarios team decides the actual topics for each band." />
        <div className="steps">
          {ages.map((a) => <article className="step reveal" key={a.n} style={{ borderColor: a.c + '66' }}>
            <div className="age-n" style={{ color: a.c }}>{a.n}</div><h3>{en ? a.te : a.t}</h3>
            <ul className="age-list">{(en ? a.ie : a.items).map((x) => <li key={x}>{x}</li>)}</ul>
          </article>)}
        </div>
      </div>
    </section>
  )
}

const priv = [
  { n: '01', c: '#34E0FF', t: 'من غير تحميل', te: 'No download', p: 'تطبيق ويب بيفتح من المتصفح، وبعد أول فتح بيشتغل من غير نت.', pe: 'A web app that opens in the browser and works offline after the first visit.' },
  { n: '02', c: '#4BE3A0', t: 'من غير حسابات', te: 'No accounts', p: 'اسم البطل وشكله بيتخزنوا على جهاز الطفل بس.', pe: 'The hero’s name and look are stored on the child’s device only.' },
  { n: '03', c: '#F5C24B', t: 'بيانات وهمية', te: 'Fictional data', p: 'كل أرقام وأسماء المواقف خيالية، ومفيهاش تعليمات هجومية.', pe: 'Every number and name in a scenario is made up, with no attack instructions.' },
]

export function Privacy({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section team privacy theme-light" id="privacy" data-theme="light" aria-label={en ? 'Technical decisions' : 'قرارات تقنية'}>
      <div className="wrap">
        <Head en={en} tag="قرارات تقنية" tagEn="Technical decisions" h={<>اللي هنلتزم بيه <span className="grad">كسوفت</span></>} hEn={<>What Software <span className="grad">commits to</span></>} lead="القرارات التقنية الأساسية للعبة حسب وصف المشروع." leadEn="The core technical decisions for the game, from the project brief." />
        <div className="problem-grid">
          {priv.map((i) => <article className="stat reveal" key={i.n} style={{ '--accent': i.c }}><div className="stat-num">{i.n}</div><h3>{en ? i.te : i.t}</h3><p>{en ? i.pe : i.p}</p></article>)}
        </div>
      </div>
    </section>
  )
}

const T = { soft: ['السوفت', 'Software'], scen: ['السيناريوهات', 'Scenarios'], des: ['الديزاين', 'Design'], hard: ['الهارد', 'Hardware'] }
