export const stages = [
  {
    id: 'stage_01', order: '01', world: 'برج الأجهزة', worldEn: 'Device Tower', trick: 'QR Hijack', trickAr: 'كود QR بيخطف جلسة', trickArEn: 'A QR code steals a login session', accent: '#34E0FF', soft: 'rgba(52,224,255,.14)',
    channel: 'منشور على السوشيال', channelEn: 'Social post', sender: 'حساب «عروض الموبايل»', senderEn: '“Mobile Deals” account',
    situation: 'منشور بيقول: «مبروك! إنت من أول 10 كسبتوا موبايل. اعمل مسح للكود ده وسجّل دخول بحسابك عشان تستلم الجايزة.»',
    situationEn: 'A post says: “Congratulations! You’re one of the first 10 winners of a phone. Scan this code and sign in to claim your prize.”',
    choices: [
      { key: 'أ', text: 'أمسح الكود وأسجّل بحسابي', correct: false, why: 'الكود بيفتح صفحة دخول مزيفة بتاخد اسم المستخدم والباسورد.' },
      { key: 'ب', text: 'أمسح الكود بس ما أسجّلش دخول', correct: false, why: 'المسح نفسه ممكن يفتح رابط ضار أو يطلب صلاحيات من المتصفح.' },
      { key: 'ج', text: 'أتجاهل المنشور وأبلّغ عنه', correct: true, why: 'مفيش جايزة حقيقية بتطلب منك تسجّل دخول من كود في منشور.' },
    ],
    choicesEn: [
      { text: 'Scan the code and sign in', correct: false, why: 'The code opens a fake sign-in page designed to take a username and password.' },
      { text: 'Scan it, but do not sign in', correct: false, why: 'Scanning can still open a harmful link or ask the browser for risky permissions.' },
      { text: 'Ignore and report the post', correct: true, why: 'A real prize should not ask you to sign in through a code in a social post.' },
    ],
    reason: 'الكود مش هو الخدعة لوحده؛ الفخ في صفحة الدخول المزيفة اللي ممكن تسرق بياناتك. ما تكتبش كلمة السر في صفحة فتحتها من كود جاي من منشور.', reasonEn: 'The code is not the whole trick — the fake sign-in page is. A password prompt reached through a prize post can steal your account.',
    sign: 'جايزة من غير مشاركة، وطلب تسجيل دخول من رابط خارجي.', signEn: 'A surprise prize plus a sign-in request from an outside link.', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
  {
    id: 'stage_02', order: '02', world: 'مدينة الصلاحيات', worldEn: 'Permissions City', trick: 'OAuth Consent', trickAr: 'تطبيق بيطلب صلاحية زيادة', trickArEn: 'An app asks for too much access', accent: '#B07BFF', soft: 'rgba(176,123,255,.14)',
    channel: 'طلب صلاحية', channelEn: 'Permission request', sender: 'تطبيق «فلاتر صور»', senderEn: '“Photo Filters” app',
    situation: 'تطبيق فلاتر بيقول: «عشان نشتغل صح، لازم ناخد إذن نقرأ رسايلك وكل صورك وجهات اتصالك.»',
    situationEn: 'A filter app says: “To work properly, we need permission to read your messages, photos, and contacts.”',
    choices: [
      { key: 'أ', text: 'أوافق بسرعة، التطبيق شكله حلو', correct: false, why: 'تطبيق الفلاتر مش محتاج رسايلك ولا جهات اتصالك. الصلاحية الزيادة ممكن تكشف بيانات مش لازمة لشغله.' },
      { key: 'ب', text: 'أرفض وأشوف تطبيق بيطلب أقل', correct: true, why: 'كل تطبيق ياخد الصلاحية اللي محتاجها بس. الطلب الزيادة علامة خطر.' },
      { key: 'ج', text: 'أوافق وبعدين أمسح التطبيق', correct: false, why: 'مسح التطبيق مش بيرجّع البيانات اللي اتاخدت وهو مفعّل.' },
    ],
    choicesEn: [
      { text: 'Allow it quickly — the app looks fun', correct: false, why: 'A filter does not need your messages or contacts. Approval gives it access to private data.' },
      { text: 'Decline and find an app that asks for less', correct: true, why: 'Apps should get only the access they need. Extra permissions are a warning sign.' },
      { text: 'Allow it, then uninstall it', correct: false, why: 'Uninstalling cannot take back data the app already accessed.' },
    ],
    reason: 'صفحة الصلاحيات ساعات بتعدّي بسرعة. وافق بس على اللي التطبيق محتاجه فعلاً، ولو الطلب مش واضح اسأل شخص كبير تثق فيه.', reasonEn: 'Permission screens can be easy to rush through. Unneeded access can expose private data while the app is in use.',
    sign: 'تطبيق بسيط بيطلب صلاحية كبيرة مالوش علاقة بشغله.', signEn: 'A simple app asks for powerful access unrelated to its job.', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
  {
    id: 'stage_03', order: '03', world: 'سوق المحافظ', worldEn: 'Wallet Market', trick: 'Fake Credit', trickAr: 'مكالمة بنك وهمية', trickArEn: 'A fake bank call', accent: '#F5C24B', soft: 'rgba(245,194,75,.14)',
    channel: 'مكالمة', channelEn: 'Phone call', sender: '«خدمة عملاء البنك»', senderEn: '“Bank customer support”',
    situation: 'مكالمة: «فيه عملية شراء غريبة على كارتك بـ 4,500 جنيه. عشان نوقفها محتاج آخر 4 أرقام من الكارت والكود اللي هيوصلك رسالة دلوقتي.»',
    situationEn: 'A caller says: “There’s a suspicious 4,500 EGP purchase on your card. To stop it, tell me the last four digits and the code we are sending you now.”',
    choices: [
      { key: 'أ', text: 'أقول الأرقام والكود عشان أوقف العملية', correct: false, why: 'الكود اللي وصل رسالة هو مفتاح العملية نفسها. اللي بيطلبه بيتمّم السحب مش بيوقفه.' },
      { key: 'ب', text: 'أقفل وأتصل بالبنك من رقمه الرسمي', correct: true, why: 'البنك مش هيطلب منك كود التحقق أو الرقم السري. اتصل بنفسك برقم موثوق عشان تتأكد.' },
      { key: 'ج', text: 'أكمل المكالمة وأسأل أسئلة أكتر', correct: false, why: 'المحتال مجهّز إجابات. طول المكالمة بيديه وقت يضغط عليك.' },
    ],
    choicesEn: [
      { text: 'Share the digits and code to stop the payment', correct: false, why: 'A one-time code can approve the transaction. The caller may be trying to complete it, not stop it.' },
      { text: 'Hang up and call the bank using the number on the card', correct: true, why: 'A real bank should not ask you to share a one-time code. Use a trusted number to check.' },
      { text: 'Keep talking and ask more questions', correct: false, why: 'A scammer may have prepared answers and can use the call to keep pressuring you.' },
    ],
    reason: 'الاستعجال جزء من الخدعة: المتصل بيحاول يخليك تتصرف قبل ما تفكر. ما تشاركش كود التحقق أو الرقم السري، واتصل بالبنك من رقمه الرسمي.', reasonEn: 'Urgency is the tool: the caller invents an immediate loss so you act before thinking. The requested code could be the final step in a payment.',
    sign: 'طلب بيانات كارت أو كود من رسالة، وإحساس بالاستعجال.', signEn: 'A request for card details or a texted code, paired with pressure to act now.', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
  {
    id: 'stage_04', order: '04', world: 'ملعب الشطرنج', worldEn: 'Chess Field', trick: 'A Safe Message', trickAr: 'رسالة حقيقية آمنة', trickArEn: 'A normal, safe message', accent: '#4BE3A0', soft: 'rgba(75,227,160,.14)',
    channel: 'إشعار', channelEn: 'Notification', sender: 'تطبيق المدرسة', senderEn: 'School app',
    situation: 'إشعار: «اجتماع أولياء الأمور الخميس الساعة 10 صباحاً في قاعة المدرسة. التفاصيل على موقع المدرسة الرسمي.»',
    situationEn: 'A notice says: “The parent meeting is Thursday at 10 a.m. in the school hall. Details are on the official school website.”',
    choices: [
      { key: 'أ', text: 'أراجع موقع المدرسة الرسمي وأسأل ولي أمري', correct: true, why: 'التحقق من مصدر الرسالة خطوة كويسة، حتى لو شكلها طبيعي ومفيهاش طلب بيانات.' },
      { key: 'ب', text: 'أفتح أي رابط في الرسالة من غير ما أبص', correct: false, why: 'المحتالين بيستغلوا المواضيع العادية. حتى الرسالة المعقولة محتاج تتأكد من مصدرها.' },
      { key: 'ج', text: 'أفترض إن كل رسالة نصب وأطنّش', correct: false, why: 'الخوف الزايد بيمنعك من المعلومات المفيدة. المطلوب فحص، مش رفض كل حاجة.' },
    ],
    choicesEn: [
      { text: 'Check the school’s official site and ask a parent', correct: true, why: 'The notice is clear and makes sense, with no request for private data. Checking the official source is still a good habit.' },
      { text: 'Open any link in the message without checking', correct: false, why: 'Scams can copy ordinary topics. Check that a link really belongs to the school.' },
      { text: 'Assume every message is a scam and ignore it', correct: false, why: 'Too much fear can hide useful information. The goal is to check, not to reject everything.' },
    ],
    reason: 'مش كل رسالة فخ. الحذر معناه تتأكد من المصدر والطلب، مش إنك تخاف من كل رسالة أو تفتح أي رابط من غير مراجعة.', reasonEn: 'Not every message is a trap. Good caution means checking the sender and the request — not being afraid of everything.',
    sign: 'لوجو المدرسة صحيح، وطلب واضح، ورابط لموقع رسمي.', signEn: 'A familiar school sender, a clear request, and a route to the official website.', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
  {
    id: 'stage_05', order: '05', world: 'مصنع الكيبورد', worldEn: 'Keyboard Factory', trick: 'ClickFix', trickAr: 'كابتشا مزيفة بتطلب تنفيذ أمر', trickArEn: 'A fake CAPTCHA asks you to run a command', accent: '#FF5F7E', soft: 'rgba(255,95,126,.14)',
    channel: 'صفحة ويب', channelEn: 'Web page', sender: 'موقع تحميل ألعاب', senderEn: 'Game download site',
    situation: 'قبل التحميل: «تأكد إنك مش روبوت: افتح نافذة التشغيل على جهازك، الصق الكود اللي نسخناه لك، واضغط Enter.»',
    situationEn: 'Before a download: “Prove you’re not a robot: open the Run window on your device, paste the code we copied, and press Enter.”',
    choices: [
      { key: 'أ', text: 'أنفّذ الخطوات زي ما مكتوب', correct: false, why: 'إنت اللي بتشغّل البرنامج بإيدك. الموقع بيخلي الجهاز يفتح الباب لوحده.' },
      { key: 'ب', text: 'أقفل الموقع فوراً', correct: true, why: 'كابتشا حقيقية بتختار صور أو تكتب حروف، عمرها ما بتطلب كود في نافذة التشغيل.' },
      { key: 'ج', text: 'أخلي صاحبي يجرّب الأول', correct: false, why: 'كده إنت بتنقل نفس الخطر لصاحبك، والفخ لسه موجود.' },
    ],
    choicesEn: [
      { text: 'Follow the steps exactly as shown', correct: false, why: 'You would be running the program yourself. The page is tricking you into opening the door.' },
      { text: 'Close the page right away', correct: true, why: 'A real CAPTCHA asks you to select pictures or type characters — never paste a command into a system prompt.' },
      { text: 'Ask a friend to try it first', correct: false, why: 'That passes the same risk to someone else without removing the trap.' },
    ],
    reason: 'النوع ده اسمه ClickFix: الموقع بيستخدم فضولك أو استعجالك عشان إنت اللي تنفّذ الأمر، بدل ما يهجم عليك بنفسه.', reasonEn: 'This pattern is called ClickFix. A page uses curiosity or urgency to make you run the command yourself instead of attacking directly.',
    sign: 'طلب منك تفتح نافذة على جهازك أو تلصق كود عشان «تثبت إنك مش روبوت».', signEn: 'A page tells you to open a system window or paste code to “prove you are not a robot.”', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
  {
    id: 'stage_06', order: '06', world: 'محطة الفلاشات', worldEn: 'Flash Station', trick: 'Unknown USB', trickAr: 'فلاشة لقيتها في الشارع', trickArEn: 'A flash drive you found', accent: '#FF9F4A', soft: 'rgba(255,159,74,.14)',
    channel: 'فلاشة', channelEn: 'Flash drive', sender: 'فلاشة مكتوب عليها «امتحانات»', senderEn: 'A drive labeled “Exams”',
    situation: 'لقيت فلاشة في ساحة المدرسة مكتوب عليها «امتحانات النص». فضولك بيقولك توصّلها بجهازك تشوف فيها إيه.',
    situationEn: 'You find a flash drive in the schoolyard labeled “Midterm exams”. Curiosity says to plug it in and look.',
    choices: [
      { key: 'أ', text: 'أوصّلها بجهازي أشوف فيها إيه', correct: false, why: 'ملف واحد على فلاشة غريبة ممكن يشغّل برنامج ضار أول ما تفتحه.' },
      { key: 'ب', text: 'أسلّمها لمدرّس أو مسؤول من غير ما أوصّلها', correct: true, why: 'فلاشة مجهولة ممكن تتعمل عشان تخدعك. التسليم للكبار أأمن حل.' },
      { key: 'ج', text: 'أوصّلها بجهاز المدرسة بدل جهازي', correct: false, why: 'كده بتنقل الخطر لجهاز أكبر، ومعاه أجهزة ناس تانية.' },
    ],
    choicesEn: [
      { text: 'Plug it into my computer to look', correct: false, why: 'One file on an unknown drive can start a harmful program when opened.' },
      { text: 'Hand it to a teacher without plugging it in', correct: true, why: 'An unknown drive can be left on purpose to trick you. Passing it to adults is safest.' },
      { text: 'Plug it into a school computer instead', correct: false, why: 'That moves the risk to a bigger machine that other people use.' },
    ],
    reason: 'الفضول هو الطُّعم. الفلاشة اللي مش بتاعتك ما تتوصلش بأي جهاز.', reasonEn: 'Curiosity is the bait. A drive that is not yours should not go into any device.',
    sign: 'جهاز تخزين غريب باسم يشدّ فضولك.', signEn: 'An unknown storage device with a tempting label.', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
  {
    id: 'stage_07', order: '07', world: 'برج كلمات السر', worldEn: 'Password Tower', trick: 'Weak Password', trickAr: 'كلمة سر سهلة التخمين', trickArEn: 'A password that is easy to guess', accent: '#8E7BFF', soft: 'rgba(142,123,255,.14)',
    channel: 'كلمة سر', channelEn: 'Password', sender: 'حساب لعبة جديد', senderEn: 'A new game account',
    situation: 'بتعمل حساب جديد في لعبة، والصفحة بتطلب كلمة سر. إنت متعجّل عايز تدخل اللعب.',
    situationEn: 'You are creating a new game account and the page asks for a password. You are in a hurry to start playing.',
    choices: [
      { key: 'أ', text: 'اسمي وسنة ميلادي', correct: false, why: 'الاسم والسنة بيتخمّنوا بسرعة، ومعلومات زي دي ناس كتير تعرفها.' },
      { key: 'ب', text: 'جملة طويلة أنا بس فاكرها، فيها أرقام ورموز', correct: true, why: 'الطول بيصعّب التخمين، والجملة اللي ليك معنى بتتحفظ أسهل.' },
      { key: 'ج', text: 'نفس كلمة سر إيميلي', correct: false, why: 'لو الموقع اتسرب، كل حساباتك اللي ليها نفس الكلمة هتتفتح.' },
    ],
    choicesEn: [
      { text: 'My name and birth year', correct: false, why: 'Names and years are guessed quickly, and many people know them.' },
      { text: 'A long phrase only I remember, with numbers and symbols', correct: true, why: 'Length makes guessing harder, and a phrase with meaning is easier to remember.' },
      { text: 'The same password as my email', correct: false, why: 'If one site leaks it, every account sharing that password can be opened.' },
    ],
    reason: 'كلمة السر الجيدة طويلة ومش مكررة. ولا تشاركها مع حد غير ولي أمرك.', reasonEn: 'A good password is long and never reused. Share it only with a parent.',
    sign: 'كلمة سر قصيرة أو متكررة أو مبنية على معلومات شخصية.', signEn: 'A short, reused, or personal-information password.', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
  {
    id: 'stage_08', order: '08', world: 'بوابة الإيميل', worldEn: 'Email Gate', trick: 'Phishing Email', trickAr: 'إيميل بيخوّفك على حسابك', trickArEn: 'An email that scares you about your account', accent: '#34E0A0', soft: 'rgba(52,224,160,.14)',
    channel: 'إيميل', channelEn: 'Email', sender: '«فريق دعم اللعبة»', senderEn: '“Game support team”',
    situation: 'إيميل: «حسابك هيتقفل خلال ساعة! اضغط هنا وأكّد بياناتك دلوقتي.»',
    situationEn: 'An email says: “Your account will close in one hour! Click here and confirm your details now.”',
    choices: [
      { key: 'أ', text: 'أضغط على الرابط وأكتب بياناتي بسرعة', correct: false, why: 'الرابط ممكن يوديك لصفحة مزيفة بتسرق بيانات حسابك.' },
      { key: 'ب', text: 'أفتح موقع اللعبة بنفسي من غير الرابط وأشوف', correct: true, why: 'لو فيه مشكلة حقيقية هتلاقيها جوه حسابك. والرابط ممكن يكون مزيف.' },
      { key: 'ج', text: 'أرد على الإيميل وأسأل', correct: false, why: 'الرد بيأكّد للمحتال إن إيميلك شغال، وبيفتح باب لرسايل أكتر.' },
    ],
    choicesEn: [
      { text: 'Click the link and type my details fast', correct: false, why: 'The link may open a fake page that steals your account details.' },
      { text: 'Open the game site myself, without the link, and check', correct: true, why: 'A real problem would show inside your account. The link might be fake.' },
      { text: 'Reply to the email and ask', correct: false, why: 'Replying tells a scammer that your address works, and invites more messages.' },
    ],
    reason: 'التخويف والاستعجال علامات الخدعة. افتح الموقع بنفسك واسأل ولي أمرك.', reasonEn: 'Fear and urgency are the tricks. Open the site yourself and ask a parent.',
    sign: 'تهديد بغلق الحساب، ومهلة قصيرة، ورابط يطلب بيانات.', signEn: 'A threat to close your account, a short deadline, and a link asking for details.', rule: 'وقّف، فكّر، اسأل', ruleEn: 'Pause, Think, Ask',
  },
]

export const characters = [
  { id: 'amr', name: 'عنتر', nameEn: 'Antar', role: 'البطل', roleEn: 'The hero', age: 'حوالي 11 سنة', ageEn: 'About 11 years old', quote: 'كل لغز أعدّيه بيعلّمني أفكر قبل ما أضغط.', quoteEn: 'Every level reminds me to think before I tap.', desc: 'البطل اللي الطفل بيخوض بيه المراحل، وبيختار التصرف في كل موقف، وبيتعلم من نتيجة اختياره.', descEn: 'The child-controlled hero who faces each scenario, makes choices, and learns from the outcome.', accent: '#1E6F8C' },
  { id: 'abla', name: 'عبلة', nameEn: 'Abla', role: 'البطلة', roleEn: 'The heroine', age: 'حوالي 11 سنة', ageEn: 'About 11 years old', quote: 'لما أراجع التفاصيل قبل ما أوافق، بلاقي الخدعة أسرع.', quoteEn: 'When I check the details before agreeing, I spot the trick sooner.', desc: 'شريكة البطل في المواقف؛ بتساعد الطفل يراجع التفاصيل ويسأل قبل ما يوافق أو يضغط.', descEn: 'The hero’s partner in each scenario, helping kids check the details and ask before they agree or tap.', accent: '#6B3FA0' },
  { id: 'rafiq', name: 'رفيق', nameEn: 'Rafiq', role: 'المرشد', roleEn: 'The guide', age: 'مرافق الرحلة', ageEn: 'The adventure companion', quote: 'أنا معاك في كل مرحلة… والقرار قرارك.', quoteEn: 'I’m with you through every level — but the choice is yours.', desc: 'البومة المرشدة اللي بتدي تلميح وقت الحاجة، وتوضح سبب الاختيار من غير ما تختار بدل الطفل.', descEn: 'The owl guide who offers a clue when needed and explains the choice without choosing for the child.', accent: '#2E9CA6' },
  { id: 'hako', name: 'هاكو', nameEn: 'Hako', role: 'الخصم', roleEn: 'The trickster', age: 'بيظهر بأشكال مختلفة', ageEn: 'Appears in different disguises', quote: 'مش محتاج أخترق جهازك… كفاية أقنعك تعمل اللي أنا عايزه.', quoteEn: 'I don’t need to hack your device… just convince you to do what I want.', desc: 'المخادع اللي بيظهر في صورة حساب أو رسالة أو تطبيق، وبيختبر قدرة الطفل على اكتشاف علامات الخطر.', descEn: 'The trickster who appears as an account, message, or app and tests whether kids can spot the warning signs.', accent: '#6D45B8' },
]

export const teams = [
  { name: 'السوفتوير', nameShortAr: 'Software', nameEn: 'Software', lead: 'معتز محمد', count: 7, role: 'بيبنوا اللعبة نفسها', roleEn: 'Build the game and bring every part into one working experience.' },
  { name: 'صنّاع السيناريوهات', nameShortAr: 'Scenarios', nameEn: 'Scenarios', lead: 'سما ياسر', count: 5, role: 'بيكتبوا القصة والمواقف', roleEn: 'Write the story, learning goals, and fictional safety scenarios.' },
  { name: 'الديزاين', nameShortAr: 'UI/UX', nameEn: 'UI/UX', lead: 'مريم الشربيني', count: 5, role: 'الشخصيات وشكل الشاشات', roleEn: 'Shape the characters, visual system, and screen experience.' },
  { name: 'الهارد', nameShortAr: 'Hardware', nameEn: 'Hardware', lead: 'عبدالله قطب', count: 4, role: 'الجانب الفيزيائي للتجربة', roleEn: 'Explore optional physical interactions for a later phase.' },
]
