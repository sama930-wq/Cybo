import sheetRafiq from '../assets/sheet-rafiq.webp'
import sheetAbla from '../assets/sheet-abla.webp'
import sheetAmr from '../assets/sheet-amr.webp'
import mockLight from '../assets/mock-light-hero.webp'
import mockWipe from '../assets/mock-theme-wipe.webp'
import mockStory from '../assets/mock-story.webp'

const sheets = [
  { src: sheetAmr, t: 'شيت عنتر', te: 'Antar sheet', p: 'الشخصية بزوايا مختلفة وتعبيرات الوش وألوانها.', pe: 'The character from several angles, with face expressions and colors.' },
  { src: sheetAbla, t: 'شيت عبلة', te: 'Abla sheet', p: 'الشخصية بزوايا مختلفة وتعبيرات الوش وألوانها.', pe: 'The character from several angles, with face expressions and colors.' },
  { src: sheetRafiq, t: 'شيت رفيق', te: 'Rafiq sheet', p: 'رفيق في حالاته وتعبيراته المختلفة.', pe: 'Rafiq in his different states and expressions.' },
]
const mocks = [
  { src: mockLight, t: 'الهيرو الفاتح', te: 'Light hero', p: 'الصفحة الرئيسية في الوضع الفاتح، مع عدّاد السلايدات وشريط الزخرفة.', pe: 'The home page in light mode, with the slide counter and ornament band.' },
  { src: mockWipe, t: 'خط التحويل بين الداكن والفاتح', te: 'The dark/light sweep line', p: 'ده الـ GSAP light wipe: خط نور بيعدّي على الشاشة ويكشف الوضع التاني في حوالي 700ms، وبيتوقف لو المستخدم مفعّل تقليل الحركة.', pe: 'The GSAP light wipe: a line of light sweeps across and reveals the other theme in about 700ms, and it stops when the user enables reduced motion.' },
  { src: mockStory, t: 'سلايد القصة', te: 'Story slide', p: 'سلايد المرحلة مع كارت الرسالة المشبوهة قبل الاختيارات.', pe: 'A level slide showing the suspicious message card before the choices.' },
]
function Head({ en, tag, tagEn, h, hEn, lead, leadEn }) {
  return (
    <div className="section-head"><div>
      <span className="eyebrow reveal">{en ? tagEn : tag}</span>
      <h2 className="h2 reveal">{en ? hEn : h}</h2>
    </div><p className="lead reveal">{en ? leadEn : lead}</p></div>
  )
}
const Card = ({ x, en }) => (
  <article className="step gal-card reveal">
    <div className="gal-img"><img src={x.src} alt={en ? x.te : x.t} loading="lazy" /></div>
    <h3>{en ? x.te : x.t}</h3><p>{en ? x.pe : x.p}</p>
  </article>
)

export function Sheets({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section idea gallery theme-dark" id="sheets" data-theme="dark" aria-label={en ? 'Character sheets' : 'شيتات الشخصيات'}>
      <div className="wrap">
        <Head en={en} tag="شيتات الشخصيات" tagEn="Character sheets" h={<>شيتات <span className="grad">الشخصيات</span></>} hEn={<>Character <span className="grad">sheets</span></>}
          lead="شيتات الشخصيات الأساسية للعبة." leadEn="The main character sheets for the game." />
        <div className="gal-grid">{sheets.map((x) => <Card key={x.t} x={x} en={en} />)}</div>
      </div>
    </section>
  )
}

export function Mockups({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section team gallery theme-light" id="mockups" data-theme="light" aria-label={en ? 'Look and motion mockups' : 'الشكل والحركة'}>
      <div className="wrap">
        <Head en={en} tag="الشكل والحركة" tagEn="Look and motion" h={<>الشكل <span className="grad">والحركة</span></>} hEn={<>Look <span className="grad">and motion</span></>}
          lead="ثلاث شاشات، واللي في الموقع ده مبني منها." leadEn="Three screens this site is built from." />
        <div className="gal-grid">{mocks.map((x) => <Card key={x.t} x={x} en={en} />)}</div>
      </div>
    </section>
  )
}
