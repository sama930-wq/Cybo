import sheetRafiq from '../assets/sheet-rafiq.webp'
import sheetAbla from '../assets/sheet-abla.webp'
import sheetAmr from '../assets/sheet-amr.webp'
import mockLight from '../assets/mock-light-hero.webp'
import mockWipe from '../assets/mock-theme-wipe.webp'
import mockStory from '../assets/mock-story.webp'

const sheets = [
  { src: sheetAmr, t: 'شيت عنتر', te: 'Antar sheet', p: 'الشيت فيه أكتر من تعبير وزاوية. اقتراح: نحوّلها لمكتبة تعبيرات للأنيميشن (فرحان، متردد، مركّز) بتتبدل حسب اختيار الطفل.', pe: 'The sheet has several expressions and angles. Suggestion: turn them into an animation expression library (happy, unsure, focused) that switches with the child’s choice.', tm: ['des', 'soft'] },
  { src: sheetAbla, t: 'شيت عبلة', te: 'Abla sheet', p: 'اقتراح: نحدد ألوان الشخصية كـ tokens ثابتة (لون الهودي والإيشارب) ونستخدمها في الموقع واللعبة عشان الهوية تفضل واحدة.', pe: 'Suggestion: lock the character colors as fixed tokens (hoodie, scarf) and reuse them in the site and the game so the identity stays one.', tm: ['des', 'soft'] },
  { src: sheetRafiq, t: 'شيت رفيق', te: 'Rafiq sheet', p: 'اقتراح: رفيق يتطور مع المستوى، على الكتف في أول مستويات وبعدين يطير. كل حالة لها تعبيرات جاهزة للأنيميشن.', pe: 'Suggestion: Rafiq evolves with level, on the shoulder early on and flying later. Each state gets ready expressions for animation.', tm: ['des', 'scen', 'soft'] },
]
const mocks = [
  { src: mockLight, t: 'الهيرو الفاتح وعدّاد السلايدات', te: 'Light hero and slide counter', p: 'اقتراح: عدّاد 01/06 على الهيرو وشريط زخرفة هندسية مصرية بيدّي هوية محلية. التيم يقرر نعمله بالـ GSAP ولا CSS بس.', pe: 'Suggestion: a 01/06 counter on the hero and an Egyptian geometric ornament band for local identity. Team decides GSAP or CSS only.', tm: ['des', 'soft'] },
  { src: mockWipe, t: 'خط التحويل بين الداكن والفاتح', te: 'The dark/light sweep line', p: 'ده الـ GSAP light wipe: خط نور بيعدّي على الشاشة ويكشف الوضع التاني في حوالي 700ms. اتطبق في الموقع ده وبيتوقف لو المستخدم مفعّل تقليل الحركة.', pe: 'This is the GSAP light wipe: a line of light sweeps across and reveals the other theme in about 700ms. It is built into this site and disabled under reduced motion.', tm: ['soft', 'des'] },
  { src: mockStory, t: 'سلايد القصة وكارت الرسالة', te: 'Story slide and message card', p: 'اقتراح: كل مرحلة تبدأ بسلايد قصة فيه كارت الرسالة المشبوهة الأول، وبعدين الاختيارات. الطفل يقرا قبل ما يختار.', pe: 'Suggestion: every level opens with a story slide showing the suspicious message card first, then the choices. The child reads before choosing.', tm: ['scen', 'des', 'soft'] },
]
const T = { soft: ['سوفتوير', 'Software'], scen: ['سيناريوهات', 'Scenarios'], des: ['تصميم', 'Design'] }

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
    <div className="idea-teams">{x.tm.map((k) => <span key={k}>{T[k][en ? 1 : 0]}</span>)}</div>
  </article>
)

export function Sheets({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section idea gallery theme-dark" id="sheets" data-theme="dark" aria-label={en ? 'Character sheets' : 'شيتات الشخصيات'}>
      <div className="wrap">
        <Head en={en} tag="شيتات الشخصيات" tagEn="Character sheets" h={<>الشيتات <span className="grad">وإزاي نستفيد منها</span></>} hEn={<>The sheets <span className="grad">and how to use them</span></>}
          lead="الشيتات اللي اتبعتت، وتحت كل واحد اقتراح للتيم." leadEn="The sheets we received, each with a suggestion for the team." />
        <div className="gal-grid">{sheets.map((x) => <Card key={x.t} x={x} en={en} />)}</div>
      </div>
    </section>
  )
}

export function Mockups({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section team gallery theme-light" id="mockups" data-theme="light" aria-label={en ? 'Look and motion mockups' : 'مقترحات الشكل والحركة'}>
      <div className="wrap">
        <Head en={en} tag="مقترحات الشكل" tagEn="Look and motion" h={<>مقترحات <span className="grad">الشكل والحركة</span></>} hEn={<>Look and motion <span className="grad">proposals</span></>}
          lead="ثلاث شاشات مقترحة، واللي في الموقع ده مبني منها. نحتاج رأي التيم قبل ما نعتمدها للعبة." leadEn="Three proposed screens, and this site is built from them. We need the team’s opinion before adopting them for the game." />
        <div className="gal-grid">{mocks.map((x) => <Card key={x.t} x={x} en={en} />)}</div>
      </div>
    </section>
  )
}
