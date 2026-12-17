import { useState } from 'react'
import { stages } from '../data/stages.js'
import { Shield } from './Logo.jsx'

export default function Preview({ lang = 'ar' }) {
  const en = lang === 'en'
  const [pick, setPick] = useState(null)
  const stage = stages[1]
  const choices = en ? stage.choicesEn : stage.choices
  const chosen = pick === null ? null : choices[pick]
  return (
    <section className="section preview theme-light" id="preview" data-theme="light" aria-label={en ? 'Game preview' : 'شكل اللعبة'}>
      <div className="wrap preview-layout">
        <div>
          <span className="eyebrow reveal">{en ? 'Game preview' : 'شكل اللعبة'}</span>
          <h2 className="h2 reveal">{en ? <>One screen, <span className="grad">one decision</span></> : <>شاشة واحدة، <span className="grad">وقرار واحد</span></>}</h2>
          <p className="lead reveal">{en ? 'This is a concept preview of how a level could look on a phone. Try an answer.' : 'دي معاينة لشكل المرحلة على الموبايل. جرّبوا تختاروا.'}</p>
        </div>
        <div className="phone reveal">
          <div className="phone-notch" aria-hidden="true" />
          <div className="phone-screen">
            <div className="pv-head"><span>{en ? stage.worldEn : stage.world}</span><span>{stage.order}</span></div>
            <div className="pv-msg"><div className="pv-sender">{en ? stage.senderEn : stage.sender}</div>{en ? stage.situationEn : stage.situation}</div>
            <div className="pv-choices">
              {choices.map((c, i) => <button type="button" className="pv-choice" key={i} onClick={() => setPick(i)}><span className="k">{en ? 'ABC'[i] : stage.choices[i].key}</span>{c.text}</button>)}
            </div>
            {chosen && <div className="pv-reveal" role="status">
              <Shield className="shield" />
              <h4>{chosen.correct ? (en ? 'Safe choice!' : 'اختيار آمن!') : (en ? 'Think again' : 'فكّروا تاني')}</h4>
              <p>{chosen.why}</p>
              <div className="pv-ctrl"><button type="button" onClick={() => setPick(null)}>{en ? 'Try again' : 'جرّبوا تاني'}</button></div>
            </div>}
          </div>
        </div>
      </div>
    </section>
  )
}
