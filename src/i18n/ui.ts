export const LANGS = ['gu', 'hi', 'en'] as const;
export type Lang = (typeof LANGS)[number];

/** The language served at the site root (/). Others live under /<lang>/. */
export const DEFAULT_LANG: Lang = 'gu';

export const LANG_LABEL: Record<Lang, string> = { en: 'EN', hi: 'हिं', gu: 'ગુ' };
export const LANG_NAME: Record<Lang, string> = { en: 'English', hi: 'हिंदी', gu: 'ગુજરાતી' };

export const CONTACT = {
  phone: '+918153916802',
  phoneDisplay: '+91 81539 16802',
  whatsapp: '918153916802',
  instagram: 'https://www.instagram.com/dashstack_infotech/',
  instagramHandle: '@dashstack_infotech',
};

export function waLink(text: string) {
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Path for a page in a language. `p` starts with "/". */
export function localPath(lang: Lang, p = '/') {
  return lang === DEFAULT_LANG ? p : `/${lang}${p === '/' ? '/' : p}`;
}

/** Getstaticpaths helper for [...lang] routes. */
export function langPaths() {
  return LANGS.map((lang) => ({ params: { lang: lang === DEFAULT_LANG ? undefined : lang }, props: { lang } }));
}

/** Strip the language prefix from a pathname. */
export function stripLang(pathname: string) {
  const others = LANGS.filter((l) => l !== DEFAULT_LANG).join('|');
  const m = pathname.match(new RegExp(`^/(${others})(/.*)?$`));
  return m ? m[2] || '/' : pathname;
}

const en = {
  siteDesc: 'WhatsApp and AI automations for gyms, shops and small businesses in Gujarat. Set up in English, Hindi or Gujarati.',
  nav: { automations: 'Automations', how: 'How it works', contact: 'Contact', menu: 'Menu', close: 'Close' },
  skip: 'Skip to content',
  cta: { whatsapp: 'Chat on WhatsApp', see: 'See automations', call: 'Call', instagram: 'Instagram', all: 'All automations' },
  hero: {
    kicker: 'Automations for small businesses',
    pre: 'Your business replies, reminds and',
    mark: 'follows up',
    post: '. Even at 2 AM.',
    lead: 'We set up WhatsApp and AI automations for gyms, shops and clinics, so you stop typing the same message a hundred times a day.',
    note: 'set up in your language: English, हिंदी, ગુજરાતી',
    s1: '24×7 replies', s2: 'no staff needed', s3: 'ગુજરાતી ✓',
    chatName: 'Shree Sarees', chatStatus: 'AI agent on',
    chat: [
      { me: false, t: 'આ સાડી બ્લુ કલરમાં મળશે?', time: '11:47 PM', gu: true },
      { me: true, t: 'Yes! Blue is in stock, ₹1,450. Shall I book one for you?', time: '11:47 PM' },
      { me: false, t: 'હા, એક બુક કરો 🙏', time: '11:48 PM', gu: true },
      { me: true, t: 'Booked ✅ Order #2291. It ships tomorrow morning.', time: '11:48 PM' },
    ],
  },
  sample: 'Example chat for illustration.',
  autos: { label: 'Automations', title: 'Pick one. We set it up.', more: 'View details', customTitle: 'Need something else?', customText: 'Tell us what you type again and again. If it repeats, it can probably be automated.', customCta: 'Tell us on WhatsApp' },
  how: {
    label: 'How it works', title: 'Three steps. No tech headache.',
    steps: [
      { t: 'You tell us', d: 'Send a WhatsApp message: your business, and what eats your time.' },
      { t: 'We set it up', d: 'We connect your WhatsApp number, sheets and catalogue, and test it with you.' },
      { t: 'It runs itself', d: 'Replies, reminders and follow-ups go out on their own. You get the results.' },
    ],
  },
  who: { label: 'Who it’s for', title: 'Made for businesses like yours', list: ['Gyms and fitness studios', 'Saree and clothing shops', 'Clinics and salons', 'Coaching classes', 'Restaurants and cafés', 'Real estate agents'] },
  reels: { label: 'Watch first', title: 'See it in a 60-second reel', follow: 'Follow on Instagram' },
  band: { title: 'Got a repeating task?', text: 'Message us on WhatsApp. We reply in English, Hindi or Gujarati.' },
  list: { title: 'All automations', lead: 'Each one is set up for your business, on your own WhatsApp number.', all: 'All' },
  detail: {
    back: 'All automations', problem: 'The problem', how: 'How it works', features: 'What it does', for: 'Who it’s for',
    needs: 'What you need', faq: 'Questions', related: 'More automations', ask: 'Ask about this on WhatsApp',
    reel: 'Watch the reel on Instagram', note: 'Good to know',
  },
  contact: {
    title: 'Let’s talk', lead: 'The fastest way is WhatsApp. Call us if you prefer talking.',
    formTitle: 'Or write your message here', formNote: 'This opens WhatsApp with your message ready to send.',
    name: 'Your name', business: 'Business type', message: 'What do you want to automate?', send: 'Open in WhatsApp',
    required: 'Please write what you want to automate.',
  },
  footer: { made: 'Automations made in Gujarat, India.', rights: 'All rights reserved.', top: 'Back to top', language: 'Language' },
  wa: { general: 'Hi DashStack, I want to know about your automations.', about: (x: string) => `Hi DashStack, I want to know about ${x}.` },
  notFound: { title: 'Page not found', text: 'This page doesn’t exist. Let’s get you back.', home: 'Go home' },
  pause: 'Pause animation', play: 'Play animation',
  video: { play: 'Play video', pause: 'Pause video', mute: 'Mute', unmute: 'Turn sound on', tapSound: 'Tap for sound', insta: 'Open on Instagram' },
  extra: {
    label: 'Made for you',
    title: 'More features, as you need them',
    points: [
      'Want an automation or action that isn’t listed above? We’ll add that too.',
      'Message wording, follow-up days, price list or portfolio: everything can be customised your way.',
    ],
    examplesTitle: 'For example',
    examples: ['Payment reminder', 'Project update while work is in progress', 'Festival greetings', 'Follow-up with old customers', 'Lead alert to your staff'],
    noteLabel: 'Maintenance',
    note: 'Fixes and small changes are free during your plan’s free maintenance (Starter 15 days, Business 2 months, Pro 4 months). After that, ₹300–500 per change. For a big new feature, we tell you the charge upfront, based on the work.',
  },
};

type Dict = typeof en;

const hi: Dict = {
  siteDesc: 'जिम, दुकानों और छोटे बिज़नेस के लिए WhatsApp और AI ऑटोमेशन। सेटअप हिंदी, गुजराती या इंग्लिश में।',
  nav: { automations: 'ऑटोमेशन', how: 'कैसे काम करता है', contact: 'संपर्क', menu: 'मेन्यू', close: 'बंद करें' },
  skip: 'सीधे कंटेंट पर जाएँ',
  cta: { whatsapp: 'WhatsApp पर बात करें', see: 'ऑटोमेशन देखें', call: 'कॉल करें', instagram: 'Instagram', all: 'सभी ऑटोमेशन' },
  hero: {
    kicker: 'छोटे बिज़नेस के लिए ऑटोमेशन',
    pre: 'आपका बिज़नेस खुद जवाब देगा, याद दिलाएगा और',
    mark: 'फ़ॉलो-अप करेगा',
    post: '। रात 2 बजे भी।',
    lead: 'हम जिम, दुकानों और क्लिनिक के लिए WhatsApp और AI ऑटोमेशन सेट करते हैं, ताकि आपको एक ही मैसेज दिन में सौ बार टाइप न करना पड़े।',
    note: 'सेटअप आपकी भाषा में: English, हिंदी, ગુજરાતી',
    s1: '24×7 जवाब', s2: 'स्टाफ़ की ज़रूरत नहीं', s3: 'ગુજરાતી ✓',
    chatName: 'श्री साड़ीज़', chatStatus: 'AI एजेंट चालू',
    chat: [
      { me: false, t: 'ये साड़ी ब्लू कलर में मिलेगी?', time: '11:47 PM' },
      { me: true, t: 'जी हाँ! ब्लू स्टॉक में है, ₹1,450। आपके लिए एक बुक कर दूँ?', time: '11:47 PM' },
      { me: false, t: 'हाँ, एक बुक कर दो 🙏', time: '11:48 PM' },
      { me: true, t: 'बुक हो गई ✅ ऑर्डर #2291। कल सुबह डिस्पैच होगी।', time: '11:48 PM' },
    ],
  },
  sample: 'समझाने के लिए उदाहरण चैट।',
  autos: { label: 'ऑटोमेशन', title: 'एक चुनिए। सेटअप हम करेंगे।', more: 'पूरी जानकारी', customTitle: 'कुछ और चाहिए?', customText: 'बताइए कौन सा काम आप बार-बार करते हैं। जो दोहराया जाता है, वो अक्सर ऑटोमेट हो सकता है।', customCta: 'WhatsApp पर बताइए' },
  how: {
    label: 'कैसे काम करता है', title: 'तीन स्टेप। कोई टेक का झंझट नहीं।',
    steps: [
      { t: 'आप बताइए', d: 'WhatsApp पर मैसेज कीजिए: आपका बिज़नेस क्या है और किस काम में समय जाता है।' },
      { t: 'हम सेटअप करेंगे', d: 'हम आपका WhatsApp नंबर, शीट और कैटलॉग जोड़ते हैं और आपके साथ टेस्ट करते हैं।' },
      { t: 'बाकी अपने आप', d: 'जवाब, रिमाइंडर और फ़ॉलो-अप अपने आप जाते हैं। आपको बस नतीजे मिलते हैं।' },
    ],
  },
  who: { label: 'किसके लिए', title: 'आपके जैसे बिज़नेस के लिए बना', list: ['जिम और फ़िटनेस स्टूडियो', 'साड़ी और कपड़ों की दुकान', 'क्लिनिक और सैलून', 'कोचिंग क्लास', 'रेस्टोरेंट और कैफ़े', 'रियल एस्टेट एजेंट'] },
  reels: { label: 'पहले देखिए', title: '60 सेकंड की रील में देखिए', follow: 'Instagram पर फ़ॉलो करें' },
  band: { title: 'कोई काम बार-बार करते हैं?', text: 'WhatsApp पर मैसेज कीजिए। हम हिंदी, गुजराती या इंग्लिश में जवाब देते हैं।' },
  list: { title: 'सभी ऑटोमेशन', lead: 'हर ऑटोमेशन आपके बिज़नेस के हिसाब से, आपके अपने WhatsApp नंबर पर सेट होता है।', all: 'सभी' },
  detail: {
    back: 'सभी ऑटोमेशन', problem: 'परेशानी', how: 'कैसे काम करता है', features: 'क्या-क्या करता है', for: 'किसके लिए',
    needs: 'आपको क्या चाहिए', faq: 'सवाल-जवाब', related: 'और ऑटोमेशन', ask: 'इसके बारे में WhatsApp पर पूछें',
    reel: 'Instagram पर रील देखें', note: 'ध्यान दें',
  },
  contact: {
    title: 'बात करते हैं', lead: 'सबसे जल्दी WhatsApp पर। बात करना पसंद हो तो कॉल कीजिए।',
    formTitle: 'या अपना मैसेज यहाँ लिखिए', formNote: 'इससे WhatsApp खुलेगा, मैसेज भेजने के लिए तैयार।',
    name: 'आपका नाम', business: 'बिज़नेस का प्रकार', message: 'आप क्या ऑटोमेट करना चाहते हैं?', send: 'WhatsApp में खोलें',
    required: 'कृपया लिखिए कि आप क्या ऑटोमेट करना चाहते हैं।',
  },
  footer: { made: 'गुजरात, भारत में बने ऑटोमेशन।', rights: 'सर्वाधिकार सुरक्षित।', top: 'ऊपर जाएँ', language: 'भाषा' },
  wa: { general: 'नमस्ते DashStack, मुझे आपके ऑटोमेशन के बारे में जानना है।', about: (x: string) => `नमस्ते DashStack, मुझे ${x} के बारे में जानना है।` },
  notFound: { title: 'पेज नहीं मिला', text: 'यह पेज मौजूद नहीं है। चलिए वापस चलते हैं।', home: 'होम पर जाएँ' },
  pause: 'एनिमेशन रोकें', play: 'एनिमेशन चलाएँ',
  video: { play: 'वीडियो चलाएँ', pause: 'वीडियो रोकें', mute: 'आवाज़ बंद', unmute: 'आवाज़ चालू करें', tapSound: 'आवाज़ के लिए टैप करें', insta: 'Instagram पर खोलें' },
  extra: {
    label: 'आपके हिसाब से',
    title: 'आपकी ज़रूरत के हिसाब से और फ़ीचर',
    points: [
      'ऊपर दिए फ़ीचर के अलावा आपको कोई और Automation या Action चाहिए, तो वो भी जोड़ देंगे।',
      'मैसेज के शब्द, Follow-up के दिन, Price List या Portfolio, सब कुछ आपके हिसाब से Customize हो सकता है।',
    ],
    examplesTitle: 'उदाहरण',
    examples: ['Payment Reminder', 'काम चालू हो तब Project Update', 'त्योहार की शुभकामनाएँ', 'पुराने कस्टमर को Follow-up', 'Staff को Lead का Alert'],
    noteLabel: 'Maintenance',
    note: 'प्लान के फ़्री Maintenance में सुधार और छोटे बदलाव फ़्री (Starter 15 दिन, Business 2 महीने, Pro 4 महीने)। उसके बाद ₹300–500 प्रति बदलाव। बड़े नए फ़ीचर का चार्ज काम के हिसाब से पहले ही बता देंगे।',
  },
};

const gu: Dict = {
  siteDesc: 'જિમ, દુકાનો અને નાના બિઝનેસ માટે WhatsApp અને AI ઓટોમેશન. સેટઅપ ગુજરાતી, હિન્દી કે અંગ્રેજીમાં.',
  nav: { automations: 'ઓટોમેશન', how: 'કેવી રીતે કામ કરે છે', contact: 'સંપર્ક', menu: 'મેનુ', close: 'બંધ કરો' },
  skip: 'સીધા કન્ટેન્ટ પર જાઓ',
  cta: { whatsapp: 'WhatsApp પર વાત કરો', see: 'ઓટોમેશન જુઓ', call: 'કૉલ કરો', instagram: 'Instagram', all: 'બધા ઓટોમેશન' },
  hero: {
    kicker: 'નાના બિઝનેસ માટે ઓટોમેશન',
    pre: 'તમારો બિઝનેસ જાતે જવાબ આપશે, યાદ કરાવશે અને',
    mark: 'ફોલો-અપ કરશે',
    post: '. રાતે 2 વાગ્યે પણ.',
    lead: 'અમે જિમ, દુકાનો અને ક્લિનિક માટે WhatsApp અને AI ઓટોમેશન સેટ કરીએ છીએ, જેથી તમારે એક જ મેસેજ દિવસમાં સો વાર ટાઇપ ન કરવો પડે.',
    note: 'સેટઅપ તમારી ભાષામાં: English, हिंदी, ગુજરાતી',
    s1: '24×7 જવાબ', s2: 'સ્ટાફની જરૂર નહીં', s3: 'हिंदी ✓',
    chatName: 'શ્રી સાડીઝ', chatStatus: 'AI એજન્ટ ચાલુ',
    chat: [
      { me: false, t: 'આ સાડી બ્લુ કલરમાં મળશે?', time: '11:47 PM' },
      { me: true, t: 'હા જી! બ્લુ સ્ટોકમાં છે, ₹1,450. તમારા માટે એક બુક કરી દઉં?', time: '11:47 PM' },
      { me: false, t: 'હા, એક બુક કરો 🙏', time: '11:48 PM' },
      { me: true, t: 'બુક થઈ ગઈ ✅ ઓર્ડર #2291. કાલે સવારે મોકલીશું.', time: '11:48 PM' },
    ],
  },
  sample: 'સમજાવવા માટે ઉદાહરણ ચેટ.',
  autos: { label: 'ઓટોમેશન', title: 'એક પસંદ કરો. સેટઅપ અમે કરીશું.', more: 'વિગતો જુઓ', customTitle: 'બીજું કંઈ જોઈએ છે?', customText: 'કહો કે કયું કામ તમે વારંવાર કરો છો. જે વારંવાર થાય છે, તે મોટાભાગે ઓટોમેટ થઈ શકે છે.', customCta: 'WhatsApp પર કહો' },
  how: {
    label: 'કેવી રીતે કામ કરે છે', title: 'ત્રણ સ્ટેપ. ટેકનો કોઈ માથાકૂટ નહીં.',
    steps: [
      { t: 'તમે કહો', d: 'WhatsApp પર મેસેજ કરો: તમારો બિઝનેસ શું છે અને કયા કામમાં સમય જાય છે.' },
      { t: 'અમે સેટઅપ કરીશું', d: 'અમે તમારો WhatsApp નંબર, શીટ અને કેટલોગ જોડીએ છીએ અને તમારી સાથે ટેસ્ટ કરીએ છીએ.' },
      { t: 'બાકી જાતે ચાલે', d: 'જવાબ, રિમાઇન્ડર અને ફોલો-અપ જાતે જાય છે. તમને ફક્ત પરિણામ મળે છે.' },
    ],
  },
  who: { label: 'કોના માટે', title: 'તમારા જેવા બિઝનેસ માટે બનેલું', list: ['જિમ અને ફિટનેસ સ્ટુડિયો', 'સાડી અને કપડાંની દુકાન', 'ક્લિનિક અને સલૂન', 'કોચિંગ ક્લાસ', 'રેસ્ટોરન્ટ અને કૅફે', 'રિયલ એસ્ટેટ એજન્ટ'] },
  reels: { label: 'પહેલા જુઓ', title: '60 સેકન્ડની રીલમાં જુઓ', follow: 'Instagram પર ફોલો કરો' },
  band: { title: 'કોઈ કામ વારંવાર કરો છો?', text: 'WhatsApp પર મેસેજ કરો. અમે ગુજરાતી, હિન્દી કે અંગ્રેજીમાં જવાબ આપીએ છીએ.' },
  list: { title: 'બધા ઓટોમેશન', lead: 'દરેક ઓટોમેશન તમારા બિઝનેસ પ્રમાણે, તમારા પોતાના WhatsApp નંબર પર સેટ થાય છે.', all: 'બધા' },
  detail: {
    back: 'બધા ઓટોમેશન', problem: 'તકલીફ', how: 'કેવી રીતે કામ કરે છે', features: 'શું શું કરે છે', for: 'કોના માટે',
    needs: 'તમારે શું જોઈએ', faq: 'સવાલ-જવાબ', related: 'બીજા ઓટોમેશન', ask: 'આના વિશે WhatsApp પર પૂછો',
    reel: 'Instagram પર રીલ જુઓ', note: 'ધ્યાનમાં રાખો',
  },
  contact: {
    title: 'ચાલો વાત કરીએ', lead: 'સૌથી ઝડપી WhatsApp પર. વાત કરવી ગમે તો કૉલ કરો.',
    formTitle: 'અથવા તમારો મેસેજ અહીં લખો', formNote: 'આનાથી WhatsApp ખુલશે, મેસેજ મોકલવા તૈયાર.',
    name: 'તમારું નામ', business: 'બિઝનેસનો પ્રકાર', message: 'તમે શું ઓટોમેટ કરવા માંગો છો?', send: 'WhatsApp માં ખોલો',
    required: 'કૃપા કરીને લખો કે તમે શું ઓટોમેટ કરવા માંગો છો.',
  },
  footer: { made: 'ગુજરાત, ભારતમાં બનેલા ઓટોમેશન.', rights: 'બધા હક્ક સુરક્ષિત.', top: 'ઉપર જાઓ', language: 'ભાષા' },
  wa: { general: 'નમસ્તે DashStack, મારે તમારા ઓટોમેશન વિશે જાણવું છે.', about: (x: string) => `નમસ્તે DashStack, મારે ${x} વિશે જાણવું છે.` },
  notFound: { title: 'પેજ મળ્યું નથી', text: 'આ પેજ અસ્તિત્વમાં નથી. ચાલો પાછા જઈએ.', home: 'હોમ પર જાઓ' },
  pause: 'એનિમેશન રોકો', play: 'એનિમેશન ચલાવો',
  video: { play: 'વીડિયો ચલાવો', pause: 'વીડિયો રોકો', mute: 'અવાજ બંધ', unmute: 'અવાજ ચાલુ કરો', tapSound: 'અવાજ માટે ટેપ કરો', insta: 'Instagram પર ખોલો' },
  extra: {
    label: 'તમારી રીતે',
    title: 'તમારી જરૂર પ્રમાણે વધારે ફીચર',
    points: [
      'ઉપરના ફીચર સિવાય તમને બીજું કોઈ Automation કે Action જોઈતું હોય તો એ પણ ઉમેરી આપીશું.',
      'મેસેજના શબ્દો, Follow-up ના દિવસો, Price List કે Portfolio, બધું તમારી રીતે Customize થઈ શકશે.',
    ],
    examplesTitle: 'ઉદાહરણ',
    examples: ['Payment Reminder', 'કામ ચાલુ હોય ત્યારે Project Update', 'Festival ની શુભેચ્છા', 'જૂના કસ્ટમરને Follow-up', 'Staff ને Lead ની Alert'],
    noteLabel: 'Maintenance',
    note: 'પ્લાનના ફ્રી Maintenance માં સુધારા અને નાના ફેરફાર ફ્રી (Starter 15 દિવસ, Business 2 મહિના, Pro 4 મહિના). પછી ₹300–500 દીઠ ફેરફાર. મોટા નવા ફીચરનો ચાર્જ કામ પ્રમાણે પહેલેથી કહી દઈશું.',
  },
};

export const UI: Record<Lang, Dict> = { en, hi, gu };
export const t = (lang: Lang) => UI[lang];
