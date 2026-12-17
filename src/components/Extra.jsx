import { useEffect, useState } from 'react'
import amr from '../assets/amr.webp'
import abla from '../assets/abla.webp'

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
          lead="في اللعبة الطفل بيختار اسم بطله وشكله ولبسه. جرّبوا نسخة مبسّطة من الفكرة هنا. الاسم بيتحفظ على جهازكم بس." leadEn="In the game, children pick their hero’s name, look, and outfit. Try a simple version here. The name stays on your own device." />
        <div className="builder-grid reveal" style={{ '--hero': color }}>
          <div className="builder-stage"><img src={who === 'amr' ? amr : abla} alt={who === 'amr' ? (en ? 'Antar' : 'عنتر') : (en ? 'Abla' : 'عبلة')} /></div>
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
          lead="كل مستوى بيرجع لنفس المفاهيم بعمق أكبر، فيتكوّن منهج من الأساسيات لحد المتقدم. التقسيم ده مبدئي." leadEn="Each level revisits the same ideas in more depth, building a path from basics to advanced. This split is a first draft." />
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
    <section className="section team privacy theme-light" id="privacy" data-theme="light" aria-label={en ? 'Private by design' : 'الخصوصية'}>
      <div className="wrap">
        <Head en={en} tag="الخصوصية" tagEn="Private by design" h={<>آمنة <span className="grad">من أول يوم</span></>} hEn={<>Safe <span className="grad">from day one</span></>} />
        <div className="problem-grid">
          {priv.map((i) => <article className="stat reveal" key={i.n} style={{ '--accent': i.c }}><div className="stat-num">{i.n}</div><h3>{en ? i.te : i.t}</h3><p>{en ? i.pe : i.p}</p></article>)}
        </div>
      </div>
    </section>
  )
}

const ideas = [
  { i: '👨‍👩‍👧', t: 'العب مع عيلتك', te: 'Play with family', p: 'مواقف بيحلها الطفل مع ولي أمره، عشان الحوار يكمّل برّه اللعبة.', pe: 'Situations a child solves with a parent, so the conversation continues beyond the game.' },
  { i: '🔎', t: 'اكتشف العلامة', te: 'Spot the clue', p: 'صورة رسالة والطفل يضغط على علامات الخطر فيها قبل ما يختار.', pe: 'An image of a message where the child taps the warning signs before choosing.' },
  { i: '🏅', t: 'شارات لكل قاعدة', te: 'A badge per rule', p: 'شارة لكل مفهوم اتقنه، وتظهر في تقرير الأهل.', pe: 'A badge for each concept mastered, shown in the parent report.' },
  { i: '🏫', t: 'وضع الفصل', te: 'Classroom mode', p: 'المدرّس بيشوف تقدّم الفصل بدون بيانات شخصية للأطفال.', pe: 'Teachers see class progress without any personal data about children.' },
  { i: '⏱', t: 'مراجعة دقيقتين', te: 'Two-minute review', p: 'تمرين قصير بيرجّع المفاهيم اللي الطفل ضعيف فيها.', pe: 'A short drill that revisits the concepts a child finds hard.' },
  { i: '💡', t: 'تلميحات من رفيق', te: 'Hints from Rafiq', p: 'تلميح بيتفتح على مراحل من غير ما رفيق يختار بدل الطفل.', pe: 'Step-by-step hints that never choose for the child.' },
  { i: '🔊', t: 'قراءة بصوت رفيق', te: 'Read aloud', p: 'قراءة المواقف بصوت للأصغر، مع خيارات لحجم الخط والألوان.', pe: 'Scenarios read aloud for younger kids, with font size and color options.' },
  { i: '🌙', t: 'مواسم وأعياد', te: 'Seasonal levels', p: 'مواقف بتتغير مع المواسم، زي جوايز العيد الوهمية.', pe: 'Scenarios that follow the season, like made-up holiday prizes.' },
]

export function Ideas({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section idea ideas theme-dark" id="ideas" data-theme="dark" aria-label={en ? 'Ideas for the game' : 'أفكار للتطوير'}>
      <div className="wrap">
        <Head en={en} tag="أفكار للتطوير" tagEn="Ideas for the game" h={<>أفكار <span className="grad">بنفكر فيها</span></>} hEn={<>Ideas <span className="grad">we’re exploring</span></>}
          lead="دي أفكار مقترحة لتطوير اللعبة، لسه مش مؤكدة. وده ممكن يتغيّر بعد التجربة على الأطفال." leadEn="These are proposed ideas for the game and none are confirmed. They may change after testing with children." />
        <div className="ideas-grid">
          {ideas.map((x) => <article className="step reveal" key={x.t}><div className="idea-ico" aria-hidden="true">{x.i}</div><h3>{en ? x.te : x.t}</h3><p>{en ? x.pe : x.p}</p></article>)}
        </div>
      </div>
    </section>
  )
}
