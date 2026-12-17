const steps = [
  { ico: '◎', t: 'عيشوا الموقف', te: 'Live the situation', p: 'موقف وهمي قريب من حياة الطفل: منشور، رسالة، أو مكالمة.', pe: 'A fictional situation close to a child’s life: a post, a message, or a call.' },
  { ico: '✓', t: 'اختاروا التصرف', te: 'Choose what to do', p: 'تلات اختيارات، والطفل هو اللي بيقرر من غير ما حد يختار بداله.', pe: 'Three options, and the child decides. Nobody chooses for them.' },
  { ico: '★', t: 'افهموا السبب', te: 'Understand why', p: 'بعد الاختيار يظهر السبب والعلامة والقاعدة: وقّف، فكّر، اسأل.', pe: 'After choosing, see the reason, the clue, and the rule: Pause, Think, Ask.' },
]

export default function Idea({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section idea theme-dark" id="idea" data-theme="dark" aria-label={en ? 'The idea' : 'الفكرة'}>
      <div className="wrap">
        <div className="section-head"><div>
          <span className="eyebrow reveal">{en ? 'The idea' : 'الفكرة'}</span>
          <h2 className="h2 reveal">{en ? <>Learn safety <span className="grad">by playing</span></> : <>الأمان بيتعلّم <span className="grad">باللعب</span></>}</h2>
        </div><p className="lead reveal">{en ? 'NEXO is an adventure game that teaches children cybersecurity through decisions, not lectures.' : 'نيكسو لعبة مغامرات بتعلّم الأطفال الأمن السيبراني من خلال قراراتهم، مش بالمحاضرات.'}</p></div>
        <div className="steps">
          {steps.map((s, i) => <article className="step reveal" key={s.t}>
            <div className="step-ico" aria-hidden="true">{s.ico}</div><div className="step-n">0{i + 1}</div><h3>{en ? s.te : s.t}</h3><p>{en ? s.pe : s.p}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}
