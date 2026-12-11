import type { Lang } from '../i18n/ui';

/**
 * Pricing shown on every automation page and on the automations list.
 * One set of plans for all automations. No monthly maintenance: the client
 * pays us once for setup, and pays the services (server, AI, Meta) directly.
 * Change prices here only.
 */

export interface Plan {
  id: 'starter' | 'business' | 'pro';
  setup: string;   // one-time, paid to us
  running: string; // client's own monthly service cost (not ours)
  free: 'd15' | 'm2' | 'm4'; // free maintenance after going live
  popular?: boolean;
}

export const PLANS: Plan[] = [
  { id: 'starter', setup: '₹4,999', running: '₹500–1,300', free: 'd15' },
  { id: 'business', setup: '₹7,999', running: '₹500–1,300', free: 'm2', popular: true },
  { id: 'pro', setup: '₹11,999', running: '₹650–2,200', free: 'm4' },
];

interface PricingText {
  label: string;
  title: string;
  lead: string;
  setup: string;
  free: Record<Plan['free'], string>;
  running: string;
  perMonth: string;
  popular: string;
  plans: Record<Plan['id'], { name: string; for: string; points: string[] }>;
  terms: string[];
  costsTitle: string;
  costsLead: string;
  costs: { t: string; v: string; d: string }[];
  examplesTitle: string;
  examples: { t: string; lines: { k: string; v: string }[]; total: { k: string; v: string } }[];
  fine: string;
  wa: (plan: string) => string;
}

const en: PricingText = {
  label: 'Price',
  title: 'Pay once. No monthly fee to us.',
  lead: 'You pay us one time to set it up, and the automation is yours. After that you only pay the services it runs on, straight from your own account.',
  setup: 'one-time setup',
  free: { d15: '15 days free maintenance', m2: '2 months free maintenance', m4: '4 months free maintenance' },
  running: 'Your service cost: about',
  perMonth: '/month',
  popular: 'Most chosen',
  plans: {
    starter: { name: 'Starter', for: 'Just start replying on time', points: ['Instant replies 24×7 from your own prices, products and FAQ', 'Replies in Gujarati, Hindi and English', 'Set up on your own WhatsApp number'] },
    business: { name: 'Business', for: 'Never lose a customer', points: ['Everything in Starter', 'You get an alert and can take over any chat', 'Every customer saved in a Google Sheet, with a one-tap WhatsApp link'] },
    pro: { name: 'Pro', for: 'Bring back people who went quiet', points: ['Everything in Business', 'Automatic follow-ups on Day 1, 3 and 7', 'Follow-ups stop on their own once you mark the customer “done”'] },
  },
  terms: ['50% advance, rest when it goes live', 'Live in 3–5 days', 'Free maintenance after going live: 15 days, 2 months or 4 months, by plan', 'After that, changes or fixes: ₹300–500 each', 'GST extra'],
  costsTitle: 'Monthly service costs (you pay directly)',
  costsLead: 'This money does not come to us. It goes from your own account to each service, so everything stays in your name.',
  costs: [
    { t: 'Server (Hostinger VPS)', v: '₹400–800', d: 'The computer your automation runs on, 24×7. No domain needed.' },
    { t: 'AI (Google Gemini)', v: '₹100–500', d: 'More messages, a little more cost.' },
    { t: 'WhatsApp replies (Meta)', v: 'Free', d: 'Replying to a customer who messaged you is free.' },
    { t: 'WhatsApp follow-ups (Pro only)', v: '≈ ₹3 per customer', d: 'Meta charges about ₹1 for each message you start, incl. GST. 3 follow-ups ≈ ₹3.' },
    { t: 'n8n, Google Sheet, Drive', v: 'Free', d: 'Open-source and free Google tools.' },
    { t: 'New SIM (optional)', v: '₹0–150', d: 'You can keep your current number (₹0). A separate number is ≈ ₹150 once, only if you want one. When you reply to a customer yourself, the AI stays quiet in that chat for 24 hours, so you and the bot never talk over each other.' },
  ],
  examplesTitle: 'Examples: what you will actually pay',
  examples: [
    {
      t: 'Small shop, Starter, 20–30 messages a day',
      lines: [{ k: 'Setup (once, to us)', v: '₹4,999' }, { k: 'Server', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹150' }],
      total: { k: 'Every month', v: '≈ ₹650' },
    },
    {
      t: 'Saree shop, Business, 80–100 messages a day',
      lines: [{ k: 'Setup (once, to us)', v: '₹7,999' }, { k: 'Server', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹300' }],
      total: { k: 'Every month', v: '≈ ₹800' },
    },
    {
      t: 'Gym, Pro, 100 new enquiries a month',
      lines: [{ k: 'Setup (once, to us)', v: '₹11,999' }, { k: 'Server', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹300' }, { k: 'Follow-ups: 100 × 3 × ₹1', v: '≈ ₹300' }],
      total: { k: 'Every month', v: '≈ ₹1,100' },
    },
  ],
  fine: 'Server, AI and Meta amounts are estimates and depend on your usage. Meta sets its own rates.',
  wa: (p) => `Hi DashStack, I want a quote for the ${p} plan.`,
};

const hi: PricingText = {
  label: 'कीमत',
  title: 'एक बार भरिए। हमें कोई मंथली फ़ीस नहीं।',
  lead: 'सेटअप के पैसे हमें सिर्फ़ एक बार, और ऑटोमेशन आपका। उसके बाद सिर्फ़ जिन सर्विस पर ये चलता है उनका खर्च, सीधे आपके अपने अकाउंट से।',
  setup: 'सेटअप (एक बार)',
  free: { d15: '15 दिन फ़्री Maintenance', m2: '2 महीने फ़्री Maintenance', m4: '4 महीने फ़्री Maintenance' },
  running: 'आपका सर्विस खर्च: लगभग',
  perMonth: '/महीना',
  popular: 'सबसे ज़्यादा चुना गया',
  plans: {
    starter: { name: 'Starter', for: 'बस समय पर जवाब शुरू करें', points: ['आपकी कीमत, प्रोडक्ट और FAQ से 24×7 तुरंत जवाब', 'गुजराती, हिंदी और इंग्लिश में जवाब', 'आपके अपने WhatsApp नंबर पर सेटअप'] },
    business: { name: 'Business', for: 'कोई कस्टमर हाथ से न जाए', points: ['Starter का सब कुछ', 'आपको Alert मिलता है और आप कोई भी चैट खुद संभाल सकते हैं', 'हर कस्टमर Google Sheet में सेव, एक टैप WhatsApp लिंक के साथ'] },
    pro: { name: 'Pro', for: 'चुप हो गए लोगों को वापस लाएँ', points: ['Business का सब कुछ', 'Day 1, 3 और 7 को अपने आप Follow-up', 'कस्टमर को “done” करते ही Follow-up अपने आप बंद'] },
  },
  terms: ['50% एडवांस, बाकी चालू होने पर', '3–5 दिन में चालू', 'चालू होने के बाद फ़्री Maintenance: प्लान के हिसाब से 15 दिन, 2 महीने या 4 महीने', 'उसके बाद बदलाव या सुधार: ₹300–500 प्रति बार', 'GST अलग'],
  costsTitle: 'मंथली सर्विस खर्च (आप सीधे भरते हैं)',
  costsLead: 'ये पैसे हमारे पास नहीं आते। ये आपके अपने अकाउंट से सीधे हर सर्विस को जाते हैं, इसलिए सब कुछ आपके नाम पर रहता है।',
  costs: [
    { t: 'सर्वर (Hostinger VPS)', v: '₹400–800', d: 'वो कंप्यूटर जिस पर आपका ऑटोमेशन 24×7 चलता है। डोमेन की ज़रूरत नहीं।' },
    { t: 'AI (Google Gemini)', v: '₹100–500', d: 'ज़्यादा मैसेज, थोड़ा ज़्यादा खर्च।' },
    { t: 'WhatsApp जवाब (Meta)', v: 'फ़्री', d: 'जिस कस्टमर ने आपको मैसेज किया, उसे जवाब देना फ़्री है।' },
    { t: 'WhatsApp Follow-up (सिर्फ़ Pro)', v: '≈ ₹3 प्रति कस्टमर', d: 'आप जो मैसेज पहले भेजते हैं, उसका Meta लगभग ₹1 लेता है, GST सहित। 3 Follow-up ≈ ₹3।' },
    { t: 'n8n, Google Sheet, Drive', v: 'फ़्री', d: 'ओपन-सोर्स और फ़्री Google टूल।' },
    { t: 'नया SIM (ज़रूरी नहीं)', v: '₹0–150', d: 'आप अपना मौजूदा नंबर रख सकते हैं (₹0)। अलग नंबर चाहिए तो ≈ ₹150 एक बार। जब आप खुद किसी कस्टमर को जवाब देते हैं, तो उस चैट में AI 24 घंटे चुप रहता है, ताकि आप और बॉट एक साथ जवाब न दें।' },
  ],
  examplesTitle: 'उदाहरण: असल में आप कितना भरेंगे',
  examples: [
    {
      t: 'छोटी दुकान, Starter, दिन के 20–30 मैसेज',
      lines: [{ k: 'सेटअप (एक बार, हमें)', v: '₹4,999' }, { k: 'सर्वर', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹150' }],
      total: { k: 'हर महीने', v: '≈ ₹650' },
    },
    {
      t: 'साड़ी की दुकान, Business, दिन के 80–100 मैसेज',
      lines: [{ k: 'सेटअप (एक बार, हमें)', v: '₹7,999' }, { k: 'सर्वर', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹300' }],
      total: { k: 'हर महीने', v: '≈ ₹800' },
    },
    {
      t: 'जिम, Pro, हर महीने 100 नई पूछताछ',
      lines: [{ k: 'सेटअप (एक बार, हमें)', v: '₹11,999' }, { k: 'सर्वर', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹300' }, { k: 'Follow-up: 100 × 3 × ₹1', v: '≈ ₹300' }],
      total: { k: 'हर महीने', v: '≈ ₹1,100' },
    },
  ],
  fine: 'सर्वर, AI और Meta की रकम अंदाज़ा है और आपके इस्तेमाल पर निर्भर है। Meta अपने रेट खुद तय करता है।',
  wa: (p) => `नमस्ते DashStack, मुझे ${p} प्लान का कोटेशन चाहिए।`,
};

const gu: PricingText = {
  label: 'કિંમત',
  title: 'એક જ વાર ભરો. અમને કોઈ મહિનાની ફી નહીં.',
  lead: 'સેટઅપના પૈસા અમને ફક્ત એક જ વાર, અને ઓટોમેશન તમારું. પછી ફક્ત જે સર્વિસ પર એ ચાલે છે તેનો ખર્ચ, સીધો તમારા પોતાના એકાઉન્ટમાંથી.',
  setup: 'સેટઅપ (એક જ વાર)',
  free: { d15: '15 દિવસ ફ્રી Maintenance', m2: '2 મહિના ફ્રી Maintenance', m4: '4 મહિના ફ્રી Maintenance' },
  running: 'તમારો સર્વિસ ખર્ચ: આશરે',
  perMonth: '/મહિને',
  popular: 'સૌથી વધુ પસંદ',
  plans: {
    starter: { name: 'Starter', for: 'બસ સમયસર જવાબ શરૂ કરો', points: ['તમારા ભાવ, પ્રોડક્ટ અને FAQ પરથી 24×7 તરત જવાબ', 'ગુજરાતી, હિન્દી અને અંગ્રેજીમાં જવાબ', 'તમારા પોતાના WhatsApp નંબર પર સેટઅપ'] },
    business: { name: 'Business', for: 'એક પણ ગ્રાહક હાથમાંથી ન જાય', points: ['Starter નું બધું', 'તમને Alert મળે અને કોઈ પણ ચેટ તમે જાતે સંભાળી શકો', 'દરેક ગ્રાહક Google Sheet માં સેવ, એક ટેપ WhatsApp લિંક સાથે'] },
    pro: { name: 'Pro', for: 'ચૂપ થઈ ગયેલા લોકોને પાછા લાવો', points: ['Business નું બધું', 'Day 1, 3 અને 7 એ જાતે Follow-up', 'ગ્રાહકને “done” કરો એટલે Follow-up જાતે બંધ'] },
  },
  terms: ['50% એડવાન્સ, બાકી ચાલુ થાય ત્યારે', '3–5 દિવસમાં ચાલુ', 'ચાલુ થયા પછી ફ્રી Maintenance: પ્લાન પ્રમાણે 15 દિવસ, 2 મહિના કે 4 મહિના', 'પછી ફેરફાર કે સુધારો: ₹300–500 દીઠ વખત', 'GST અલગ'],
  costsTitle: 'મહિનાનો સર્વિસ ખર્ચ (તમે સીધો ભરો)',
  costsLead: 'આ પૈસા અમારી પાસે નથી આવતા. આ તમારા પોતાના એકાઉન્ટમાંથી સીધા દરેક સર્વિસને જાય છે, એટલે બધું તમારા નામે રહે છે.',
  costs: [
    { t: 'સર્વર (Hostinger VPS)', v: '₹400–800', d: 'જે કમ્પ્યુટર પર તમારું ઓટોમેશન 24×7 ચાલે છે. ડોમેનની જરૂર નથી.' },
    { t: 'AI (Google Gemini)', v: '₹100–500', d: 'મેસેજ વધારે, તો ખર્ચ થોડો વધારે.' },
    { t: 'WhatsApp જવાબ (Meta)', v: 'ફ્રી', d: 'જે ગ્રાહકે તમને મેસેજ કર્યો, તેને જવાબ આપવો ફ્રી છે.' },
    { t: 'WhatsApp Follow-up (ફક્ત Pro)', v: '≈ ₹3 દીઠ ગ્રાહક', d: 'તમે પહેલા મોકલો તે દરેક મેસેજના Meta આશરે ₹1 લે છે, GST સાથે. 3 Follow-up ≈ ₹3.' },
    { t: 'n8n, Google Sheet, Drive', v: 'ફ્રી', d: 'ઓપન-સોર્સ અને ફ્રી Google ટૂલ.' },
    { t: 'નવું SIM (જરૂરી નથી)', v: '₹0–150', d: 'તમે તમારો હાલનો નંબર રાખી શકો છો (₹0). અલગ નંબર જોઈએ તો ≈ ₹150 એક જ વાર. તમે જાતે કોઈ ગ્રાહકને જવાબ આપો, તો એ ચેટમાં AI 24 કલાક ચૂપ રહે છે, જેથી તમે અને બોટ એકસાથે જવાબ ન આપો.' },
  ],
  examplesTitle: 'ઉદાહરણ: ખરેખર તમે કેટલું ભરશો',
  examples: [
    {
      t: 'નાની દુકાન, Starter, દિવસના 20–30 મેસેજ',
      lines: [{ k: 'સેટઅપ (એક જ વાર, અમને)', v: '₹4,999' }, { k: 'સર્વર', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹150' }],
      total: { k: 'દર મહિને', v: '≈ ₹650' },
    },
    {
      t: 'સાડીની દુકાન, Business, દિવસના 80–100 મેસેજ',
      lines: [{ k: 'સેટઅપ (એક જ વાર, અમને)', v: '₹7,999' }, { k: 'સર્વર', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹300' }],
      total: { k: 'દર મહિને', v: '≈ ₹800' },
    },
    {
      t: 'જિમ, Pro, દર મહિને 100 નવી પૂછપરછ',
      lines: [{ k: 'સેટઅપ (એક જ વાર, અમને)', v: '₹11,999' }, { k: 'સર્વર', v: '≈ ₹500' }, { k: 'AI', v: '≈ ₹300' }, { k: 'Follow-up: 100 × 3 × ₹1', v: '≈ ₹300' }],
      total: { k: 'દર મહિને', v: '≈ ₹1,100' },
    },
  ],
  fine: 'સર્વર, AI અને Meta ની રકમ અંદાજિત છે અને તમારા વપરાશ પર આધાર રાખે છે. Meta પોતાના રેટ જાતે નક્કી કરે છે.',
  wa: (p) => `નમસ્તે DashStack, મારે ${p} પ્લાનનું ક્વોટેશન જોઈએ છે.`,
};

export const PRICING: Record<Lang, PricingText> = { en, hi, gu };
