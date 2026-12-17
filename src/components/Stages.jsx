import { useCallback, useEffect, useRef, useState } from 'react'
import { stages } from '../data/stages.js'

const channelIcon = { 'منشور على السوشيال': '◎', 'فلاشة': '⛁', 'كلمة سر': '✱', 'إيميل': '✉', 'طلب صلاحية': '⚿', 'مكالمة': '☎', 'إشعار': '✉', 'صفحة ويب': '⌘' }
const channelsEn = { 'منشور على السوشيال': 'Social post', 'فلاشة': 'Flash drive', 'كلمة سر': 'Password', 'إيميل': 'Email', 'طلب صلاحية': 'Permission request', 'مكالمة': 'Phone call', 'إشعار': 'Notification', 'صفحة ويب': 'Web page' }

function Modal({ stage, onClose, onNavigate, lang }) {
  const ref = useRef(null)
  const closeRef = useRef(null)
  const [selectedIndex, setSelectedIndex] = useState(null)
  const en = lang === 'en'
  const choices = en ? stage.choicesEn : stage.choices
  const selectedChoice = selectedIndex === null ? null : choices[selectedIndex]
  const stageIndex = stages.findIndex((item) => item.id === stage.id)

  useEffect(() => setSelectedIndex(null), [stage.id])

  const choose = (index, choice) => {
    setSelectedIndex(index)
    window.dispatchEvent(new CustomEvent('nexo:answer', { detail: { correct: choice.correct } }))
  }
  useEffect(() => {
    const lenis = window.__lenis
    lenis?.stop()
    document.body.classList.add('modal-open')
    closeRef.current?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab') {
        const nodes = ref.current?.querySelectorAll('button, [href], input, [tabindex]:not([tabindex="-1"])')
        if (!nodes?.length) return
        const first = nodes[0], last = nodes[nodes.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    document.addEventListener('keydown', onKey)
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('modal-open'); lenis?.start() }
  }, [onClose, en])

  return (
    <div className="modal-backdrop" onClick={(e) => e.target === e.currentTarget && onClose()} role="presentation">
      <div className="modal" ref={ref} role="dialog" aria-modal="true" aria-labelledby="stage-title" style={{ '--accent': stage.accent, '--soft': stage.soft }}>
        <button className="modal-close" onClick={onClose} ref={closeRef} aria-label={en ? 'Close' : 'إغلاق'}>✕</button>
        <div className="stage-badge" style={{ direction: 'ltr', display: 'inline-block', marginBottom: 12 }}>{stage.trick}</div>
        <h3 id="stage-title">{stage.order} · {en ? stage.worldEn : stage.world}</h3>
        <p className="stage-sub">{en ? stage.trickArEn : stage.trickAr}</p>
        <div className="bubble"><b>{en ? stage.channelEn : stage.channel} — {en ? stage.senderEn : stage.sender}</b>{en ? stage.situationEn : stage.situation}</div>
        <p className="answer-prompt">{en ? 'Choose a response. You can change your answer at any time.' : 'اختاروا تصرّف آمن، وتقدروا تغيّروا إجابتكم في أي وقت.'}</p>
        <div className="choices" role="group" aria-label={en ? 'Choose your response' : 'اختاروا تصرّفكم'}>
          {choices.map((choice, i) => {
            const chosen = selectedIndex === i
            return <button type="button" className={`choice ${chosen ? `is-selected ${choice.correct ? 'is-correct' : 'is-wrong'}` : ''}`} key={i} onClick={() => choose(i, choice)} aria-pressed={chosen}>
              <span className="k">{en ? String.fromCharCode(65 + i) : choice.key}</span>
              <span className="choice-label">{choice.text}</span>
            </button>
          })}
        </div>
        {selectedChoice && <div className={`answer-feedback ${selectedChoice.correct ? 'is-correct' : 'is-wrong'}`} role="status" aria-live="polite">
          <b>{selectedChoice.correct ? (en ? 'That’s a safe choice.' : 'اختيار آمن!') : (en ? 'Not the safest response yet.' : 'ده مش الاختيار الأكثر أمانًا لسه.')}</b>
          <p>{selectedChoice.why}</p>
          {!selectedChoice.correct && <small>{en ? 'Read the clue, then try another answer.' : 'اقروا السبب، وبعدها جرّبوا إجابة تانية.'}</small>}
        </div>}
        {selectedChoice && <>
          <div className="lesson">
            <div className="lesson-row"><span aria-hidden="true">🧠</span><span><b>{en ? 'Why' : 'السبب'}</b>{en ? stage.reasonEn : stage.reason}</span></div>
            <div className="lesson-row"><span aria-hidden="true">🔎</span><span><b>{en ? 'Clue' : 'العلامة'}</b>{en ? stage.signEn : stage.sign}</span></div>
          </div>
          <div className="rule-chip">🛡 {en ? stage.ruleEn : stage.rule}</div>
        </>}
          <div className="stage-nav">
            <button type="button" className="btn btn-ghost" onClick={() => onNavigate(stages[stageIndex - 1])} disabled={stageIndex <= 0}>{en ? 'Previous' : 'اللي قبلها'}</button>
            <span aria-label={en ? `Scenario ${stageIndex + 1} of ${stages.length}` : `الموقف ${stageIndex + 1} من ${stages.length}`}>{String(stageIndex + 1).padStart(2, '0')} / {String(stages.length).padStart(2, '0')}</span>
            <button type="button" className="btn btn-primary" onClick={() => onNavigate(stages[stageIndex + 1])} disabled={stageIndex >= stages.length - 1}>{en ? 'Next scenario' : 'الموقف التالي'}</button>
          </div>
      </div>
    </div>
  )
}

export default function Stages({ lang = 'ar' }) {
  const [active, setActive] = useState(null)
  const en = lang === 'en'

  const close = useCallback(() => setActive(null), [])
  return (
    <section className="section stages theme-light" id="stages" data-theme="light" aria-label={en ? 'Learning levels' : 'المراحل'}>
      <div className="stages-pin">
        <div className="wrap" style={{ marginBottom: 'clamp(24px,4vw,48px)' }}>
          <div className="section-head" style={{ marginBottom: 0 }}><div>
            <span className="eyebrow reveal">{en ? 'Learning levels' : 'المراحل'}</span>
            <h2 className="h2 reveal">{en ? <>Eight situations, <span className="grad">one choice at a time</span></> : <>تمن مواقف، <span className="grad">قرار واحد في كل واحد</span></>}</h2>
          </div><p className="lead reveal" style={{ maxWidth: '36ch', fontSize: 15 }}>{en
            ? 'Open a level to see its situation, choices, and lesson. Scenarios use fictional details and are shown here as a preview.'
            : 'دوسوا على أي مرحلة عشان تشوفوا الموقف والاختيارات والسبب. المحتوى هنا معاينة، وكل البيانات في المواقف خيالية.'}</p></div>
        </div>
        <div className="stages-viewport"><div className="stages-track">
          {stages.map((s) => <article className="stage-card reveal" key={s.id} style={{ '--accent': s.accent, '--soft': s.soft }} onClick={() => setActive(s)} onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && (e.preventDefault(), setActive(s))} tabIndex={0} role="button" aria-label={`${en ? s.worldEn : s.world} — ${en ? s.trickArEn : s.trickAr}`}>
            <div className="stage-top"><span className="stage-n">{s.order}</span><span className="stage-badge">{s.trick}</span></div>
            <div><h3>{en ? s.worldEn : s.world}</h3><p className="stage-sub">{en ? s.trickArEn : s.trickAr}</p></div>
            <div className="stage-snippet"><i aria-hidden="true">{channelIcon[s.channel] || '•'}</i><span><b>{en ? channelsEn[s.channel] : s.channel}</b>{' '}{en ? s.situationEn : s.situation}</span></div>
            <div className="stage-foot"><span>{en ? '3 choices · Preview' : '3 اختيارات · معاينة'}</span><span className="open">{en ? 'See the scenario' : 'شوفوا الموقف'} <span aria-hidden="true">{en ? '→' : '←'}</span></span></div>
          </article>)}
        </div></div>
        <div className="wrap"><div className="stages-progress" aria-hidden="true"><i /></div></div>
      </div>
      {active && <Modal key={active.id} stage={active} onClose={close} onNavigate={setActive} lang={lang} />}
    </section>
  )
}
