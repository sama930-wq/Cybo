const items = [
  { n: '01', c: '#2E9CA6', t: 'رسالة بتستعجلك', te: 'A message that rushes you', p: 'جايزة هتضيع أو حساب هيتقفل «حالًا»، عشان الطفل يضغط قبل ما يفكر.', pe: 'A prize about to vanish or an account about to close “right now”, so a child taps before thinking.' },
  { n: '02', c: '#8E55C9', t: 'تطبيق بيطلب زيادة', te: 'An app that asks for too much', p: 'لعبة أو فلتر بيطلب صلاحيات مالهاش علاقة بشغله.', pe: 'A game or filter requests access that has nothing to do with what it does.' },
  { n: '03', c: '#C9623F', t: 'حد بيمثّل إنه موثوق', te: 'Someone posing as trusted', p: 'حساب أو مكالمة باسم جهة معروفة، وبيطلب كود أو كلمة سر.', pe: 'An account or call using a familiar name, asking for a code or a password.' },
]

export default function Problem({ lang = 'ar' }) {
  const en = lang === 'en'
  return (
    <section className="section problem theme-light" id="problem" data-theme="light" aria-label={en ? 'The challenge' : 'المشكلة'}>
      <div className="wrap">
        <div className="section-head"><div>
          <span className="eyebrow reveal">{en ? 'The challenge' : 'المشكلة'}</span>
          <h2 className="h2 reveal">{en ? <>Tricks look <span className="grad">ordinary</span></> : <>الخدعة شكلها <span className="grad">عادي جدًا</span></>}</h2>
        </div><p className="lead reveal">{en ? 'Kids meet digital tricks inside the apps and games they already use.' : 'الأطفال بيقابلوا الخدع الرقمية جوه التطبيقات والألعاب اللي بيستخدموها كل يوم.'}</p></div>
        <div className="problem-grid">
          {items.map((i) => <article className="stat reveal" key={i.n} style={{ '--accent': i.c }}>
            <div className="stat-num">{i.n}</div><h3>{en ? i.te : i.t}</h3><p>{en ? i.pe : i.p}</p>
          </article>)}
        </div>
      </div>
    </section>
  )
}
