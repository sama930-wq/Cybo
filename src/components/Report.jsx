import avatar from '../assets/rafiq-avatar.webp'

const bars = [
  ['ملاحظة علامات الخطر', 'Spotting warning signs', 80, '#34E0FF'],
  ['التأكد من المصدر', 'Checking the source', 65, '#F5C24B'],
  ['حماية الأكواد وكلمات السر', 'Protecting codes and passwords', 90, '#4BE3A0'],
]

export default function Report({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section report theme-dark" id="report" data-theme="dark" aria-label={en ? 'For parents' : 'للأهل'}>
      <div className="wrap">
        <div className="section-head"><div>
          <span className="eyebrow reveal">{en ? 'For parents' : 'للأهل'}</span>
          <h2 className="h2 reveal">{en ? <>A simple <span className="grad">progress report</span></> : <>تقرير <span className="grad">بسيط وواضح</span></>}</h2>
        </div></div>
        <div className="report-card reveal">
          <div>
            <div className="report-head"><div className="report-avatar"><img src={avatar} alt="" /></div><div><b>{en ? 'Sample report' : 'تقرير تجريبي'}</b><span>{en ? 'Illustrative data only' : 'بيانات وهمية للتوضيح'}</span></div></div>
            <div className="bars">
              {bars.map(([ar, english, v, color]) => <div className="bar-row" key={ar}>
                <div className="bar-top"><span>{en ? english : ar}</span><b>{v}%</b></div>
                <div className="bar"><i style={{ width: `${v}%`, '--c': color }} /></div>
              </div>)}
            </div>
          </div>
          <div className="report-side">
            <div className="report-note"><b>{en ? 'Talk about it together' : 'اتكلموا سوا'}</b>{en ? 'Ask your child: what made that message look suspicious?' : 'اسألوا ولادكم: إيه اللي خلّى الرسالة دي تبان مريبة؟'}</div>
            <div className="report-note"><b>{en ? 'A family rule' : 'قاعدة للبيت'}</b>{en ? 'Pause, Think, Ask before sharing any code.' : 'وقّف، فكّر، اسأل قبل ما تشارك أي كود.'}</div>
          </div>
        </div>
      </div>
    </section>
  )
}
