// Website (home page) texts in Telugu / English / Hindi
const te = {
  brandSub: "వేదాంగ జ్యోతిష్యం • పంచాంగం • వాస్తు",
  nav: { home: "హోమ్", about: "మా గురించి", services: "సేవలు", horoscope: "జాతకం", match: "వివాహ పొంతన", rashi: "రాశిఫలాలు", reviews: "అభిప్రాయాలు", contact: "సంప్రదించండి" },
  bottom: { home: "హోమ్", about: "గురించి", services: "సేవలు", horoscope: "జాతకం", match: "పొంతన", rashi: "రాశిఫలాలు", contact: "సంప్రదించండి" },
  hero: {
    h1a: "మీ జాతకంలో", h1b: "దాగిన", h1c: "సమాధానాలు",
    p: "15+ సంవత్సరాల అనుభవంతో, వేదాంగ జ్యోతిష్య శాస్త్ర ప్రకారం ఖచ్చితమైన జాతక విశ్లేషణ, వివాహ పొంతన, వాస్తు సలహాలు — మీ జీవితంలోని ప్రతి ప్రశ్నకు నమ్మకమైన మార్గదర్శకత్వం.",
    wa: "WhatsApp లో సంప్రదించండి", free: "ఉచిత జాతకం పొందండి",
    stats: [["15+", "సంవత్సరాల అనుభవం"], ["8000+", "సంతృప్త క్లయింట్లు"], ["12", "రాశి విశ్లేషణలు"]],
  },
  about: {
    label: "మా గురించి", h2a: "గ్రహాల భాష తెలిసిన", h2b: "గురువు",
    p: "VSP జ్యోతిష్యం 2009 నుండి వేలాది కుటుంబాలకు జాతక విశ్లేషణ, వివాహ పొంతన, వాస్తు సలహాలు అందిస్తూ వస్తోంది. సాంప్రదాయ వేదాంగ జ్యోతిష్య సూత్రాలను ఆధునిక జీవన శైలికి తగినట్టుగా వివరించడం మా ప్రత్యేకత. ప్రతి జాతకాన్ని వ్యక్తిగత శ్రద్ధతో, ఓపికగా విశ్లేషించి, అర్థమయ్యే భాషలో సలహా ఇవ్వడమే మా లక్ష్యం.",
    points: [
      { title: "వేదాంగ శాస్త్ర పరిజ్ఞానం", desc: "పరాశర హోర, జాతక పారిజాతం వంటి ప్రామాణిక గ్రంథాల ఆధారంగా విశ్లేషణ." },
      { title: "ఖచ్చితమైన అంచనాలు", desc: "గ్రహ స్థితులు, దశలు, గోచారం కలిపి పరిశీలించి స్పష్టమైన సలహా." },
      { title: "నమ్మకమైన మార్గదర్శకత్వం", desc: "భయపెట్టే జోస్యం కాదు — ఆచరణ సాధ్యమైన, హితమైన పరిష్కారాలు." },
    ],
  },
  services: {
    label: "మా సేవలు", h2a: "జీవితంలోని", h2b: "12 ఇళ్ళు", h2c: ", ప్రతి దానికీ మార్గదర్శకత్వం",
    p: "ప్రతి సేవ జాతక చక్రంలోని సంబంధిత ఇంటి (భావం) ఆధారంగా రూపొందించబడింది.", badge: "{n}వ", house: "భావం {n}",
    items: [
      { n: 1, title: "జాతక చక్రం విశ్లేషణ", desc: "పుట్టిన తేదీ, సమయం, స్థలం ఆధారంగా సంపూర్ణ జాతక చక్ర పరిశీలన మరియు జీవిత మార్గదర్శకత్వం." },
      { n: 7, title: "వివాహ పొంతన", desc: "గుణ మిలన్, దోష పరిష్కారం సహా వధూవరుల జాతకాల పూర్తి పొంతన విశ్లేషణ." },
      { n: 10, title: "కెరీర్ & వృత్తి జ్యోతిష్యం", desc: "సరైన వృత్తి మార్గం, ఉద్యోగ మార్పులకు అనువైన సమయం గురించి స్పష్టమైన సలహా." },
      { n: 2, title: "ధన జ్యోతిష్యం", desc: "ఆర్థిక స్థిరత్వం, పెట్టుబడులు, రుణ విముక్తికి గ్రహ దశల ఆధారంగా పరిష్కారాలు." },
      { n: 4, title: "వాస్తు సలహా", desc: "గృహ, వ్యాపార స్థలాల వాస్తు దోష నివారణకు ఆచరణ సాధ్యమైన సూచనలు." },
      { n: 12, title: "ఆధ్యాత్మిక పరిష్కారాలు", desc: "పూజలు, పరిహారాలు, ధ్యాన మార్గదర్శకత్వం ద్వారా మానసిక ప్రశాంతత." },
    ],
  },
  plansLabel: "జాతక నివేదిక",
  tools: {
    label: "ఆన్‌లైన్ సేవలు", h2a: "మీ కోసం", h2b: "ఉచిత & సులభ సేవలు",
    items: [
      { href: "/horoscope", title: "ఉచిత జాతకం", desc: "జన్మ వివరాలతో 50+ పేజీల వరకు సమగ్ర జాతక నివేదిక — తెలుగు, English, हिन्दी.", cta: "జాతకం చూడండి" },
      { href: "/matching", title: "వివాహ పొంతన", desc: "అష్టకూట 36 గుణాలు + 10 పొంతనలు. జన్మ వివరాలు, పేరు, లేదా నక్షత్రం-పాదంతో. పూర్తి నివేదిక ₹{n} మాత్రమే.", cta: "పొంతన చూడండి" },
      { href: "/rashi-phalalu", title: "వార & మాస రాశిఫలాలు", desc: "12 రాశులకు గ్రహ గోచారం ఆధారంగా ఈ వారం, ఈ నెల ఫలితాలు.", cta: "రాశిఫలాలు చూడండి" },
    ],
  },
  bio: {
    label: "జ్యోతిష్యులు", name: "శ్రీ VSP గారు", role: "వేదాంగ జ్యోతిష్యులు • వాస్తు సలహాదారు",
    text: "చిన్న వయసు నుండే జ్యోతిష్య శాస్త్రాన్ని అభ్యసించి, 15 సంవత్సరాలకు పైగా వేలాది కుటుంబాలకు జాతక విశ్లేషణ, వివాహ పొంతన, వాస్తు సలహాలు అందిస్తున్నారు. సాంప్రదాయ శాస్త్రాన్ని సులభమైన భాషలో వివరించి, ఆచరణ సాధ్యమైన పరిష్కారాలు సూచించడం వీరి ప్రత్యేకత.",
    tags: ["జాతకం", "వివాహ పొంతన", "వాస్తు", "పంచాంగం", "ముహూర్తం"], stats: [["15+", "సం. అనుభవం"], ["8000+", "క్లయింట్లు"]], wa: "WhatsApp లో మాట్లాడండి", call: "కాల్ చేయండి", waMsg: "నమస్కారం గురూజీ, మిమ్మల్ని సంప్రదించాలనుకుంటున్నాను.",
  },
  reviews: {
    label: "క్లయింట్ అభిప్రాయాలు", h2a: "వేలాది మంది", h2b: "నమ్మకం",
    items: [
      { name: "రమేష్ కుమార్", place: "హైదరాబాద్", rating: 5, text: "నా వివాహ పొంతన గురించి చాలా స్పష్టంగా వివరించారు. దోష పరిష్కారం కూడా సూచించారు. చాలా సంతృప్తిగా అనిపించింది." },
      { name: "లక్ష్మి ప్రసన్న", place: "విజయవాడ", rating: 5, text: "కెరీర్ మార్పు గురించి సందిగ్ధంలో ఉన్నప్పుడు సరైన సమయం, దిశ చెప్పారు. ఇప్పుడు కొత్త ఉద్యోగంలో బాగా స్థిరపడ్డాను." },
      { name: "సురేష్ రెడ్డి", place: "వరంగల్", rating: 5, text: "వాస్తు సలహా తీసుకున్న తర్వాత ఇంట్లో వాతావరణం చాలా మారింది. వివరణ చాలా ఓపికగా, అర్థమయ్యేలా ఇచ్చారు." },
      { name: "అనూరాధ", place: "గుంటూరు", rating: 4, text: "జాతక చక్రం విశ్లేషణ చాలా వివరంగా జరిగింది. WhatsApp లో వెంటనే స్పందించడం నచ్చింది." },
    ],
  },
  footer: {
    desc: "వేదాంగ జ్యోతిష్య శాస్త్ర ప్రకారం జాతక విశ్లేషణ, వివాహ పొంతన, వాస్తు సలహాలు — నమ్మకమైన మార్గదర్శకత్వం కోసం మమ్మల్ని సంప్రదించండి.",
    quick: "త్వరిత లింకులు", contact: "సంప్రదించండి", address: "హైదరాబాద్, తెలంగాణ, భారతదేశం", rights: "అన్ని హక్కులు ప్రత్యేకించబడ్డాయి.",
  },
  waDefault: "నమస్కారం VSP జ్యోతిష్యం, నాకు జాతక చక్రం గురించి వివరాలు కావాలి.", waAria: "WhatsApp లో సంప్రదించండి",
};
const en = {
  brandSub: "Vedic Astrology • Panchangam • Vastu",
  nav: { home: "Home", about: "About", services: "Services", horoscope: "Horoscope", match: "Matching", rashi: "Rashi Phalalu", reviews: "Reviews", contact: "Contact" },
  bottom: { home: "Home", about: "About", services: "Services", horoscope: "Horoscope", match: "Matching", rashi: "Rashi", contact: "Contact" },
  hero: {
    h1a: "The answers", h1b: "hidden in", h1c: "your horoscope",
    p: "With 15+ years of experience, get accurate Vedic horoscope analysis, marriage matching and Vastu advice: trusted guidance for every question in your life.",
    wa: "Contact on WhatsApp", free: "Get free horoscope",
    stats: [["15+", "Years of experience"], ["8000+", "Happy clients"], ["12", "House analyses"]],
  },
  about: {
    label: "About us", h2a: "A guru who speaks the", h2b: "language of planets",
    p: "Since 2009, VSP Astrology has been serving thousands of families with horoscope analysis, marriage matching and Vastu advice. Our speciality is explaining classical Vedic principles in a way that fits modern life. Every horoscope is studied patiently, with personal attention, and explained in simple words.",
    points: [
      { title: "Vedic scriptural knowledge", desc: "Analysis based on standard texts like Parashara Hora and Jataka Parijata." },
      { title: "Accurate predictions", desc: "Planetary positions, dashas and transits studied together for clear advice." },
      { title: "Trustworthy guidance", desc: "No fear-based predictions: practical, positive solutions." },
    ],
  },
  services: {
    label: "Our services", h2a: "The", h2b: "12 houses", h2c: " of life, guidance for each",
    p: "Every service is built around the relevant house (bhava) of your birth chart.", badge: "H{n}", house: "House {n}",
    items: [
      { n: 1, title: "Birth chart analysis", desc: "Complete horoscope study from date, time and place of birth, with life guidance." },
      { n: 7, title: "Marriage matching", desc: "Full compatibility analysis of bride and groom, including Guna Milan and dosha remedies." },
      { n: 10, title: "Career astrology", desc: "Clear advice on the right career path and the best timing for job changes." },
      { n: 2, title: "Wealth astrology", desc: "Solutions for financial stability, investments and debt relief based on planetary periods." },
      { n: 4, title: "Vastu consultation", desc: "Practical suggestions to correct Vastu defects in homes and workplaces." },
      { n: 12, title: "Spiritual remedies", desc: "Pujas, remedies and meditation guidance for peace of mind." },
    ],
  },
  plansLabel: "Horoscope report",
  tools: {
    label: "Online services", h2a: "Free & easy", h2b: "tools for you",
    items: [
      { href: "/horoscope", title: "Free Horoscope", desc: "A complete horoscope report of up to 50+ pages from your birth details, in Telugu, English or Hindi.", cta: "Get horoscope" },
      { href: "/matching", title: "Marriage Matching", desc: "Ashtakoota 36 Gunas + 10 Poruthams, by birth details, names or nakshatra-pada. Full report only ₹{n}.", cta: "Check matching" },
      { href: "/rashi-phalalu", title: "Weekly & Monthly Rashi Phalalu", desc: "This week's and this month's predictions for all 12 signs, based on planetary transits.", cta: "See rashi phalalu" },
    ],
  },
  bio: {
    label: "Your astrologer", name: "Sri VSP", role: "Vedic astrologer • Vastu consultant",
    text: "Studying astrology since a young age, he has guided thousands of families for over 15 years with horoscope analysis, marriage matching and Vastu advice. His speciality is explaining the classical science in simple language and suggesting practical solutions.",
    tags: ["Horoscope", "Marriage matching", "Vastu", "Panchangam", "Muhurta"], stats: [["15+", "Years of experience"], ["8000+", "Clients"]], wa: "Chat on WhatsApp", call: "Call now", waMsg: "Hello Guruji, I would like to consult you.",
  },
  reviews: {
    label: "Client reviews", h2a: "Trusted by", h2b: "thousands",
    items: [
      { name: "Ramesh Kumar", place: "Hyderabad", rating: 5, text: "My marriage matching was explained very clearly, with remedies for the doshas. I felt fully satisfied." },
      { name: "Lakshmi Prasanna", place: "Vijayawada", rating: 5, text: "When I was confused about a career change, I was told the right time and direction. I am well settled in my new job now." },
      { name: "Suresh Reddy", place: "Warangal", rating: 5, text: "After following the Vastu advice, the atmosphere at home changed a lot. It was explained patiently and simply." },
      { name: "Anuradha", place: "Guntur", rating: 4, text: "The birth chart analysis was very detailed. I liked the quick response on WhatsApp." },
    ],
  },
  footer: {
    desc: "Contact us for horoscope analysis, marriage matching and Vastu advice based on Vedic astrology: trustworthy guidance.",
    quick: "Quick links", contact: "Contact", address: "Hyderabad, Telangana, India", rights: "All rights reserved.",
  },
  waDefault: "Hello VSP Astrology, I would like details about my horoscope.", waAria: "Contact on WhatsApp",
};
const hi = {
  brandSub: "वैदिक ज्योतिष • पंचांग • वास्तु",
  nav: { home: "होम", about: "हमारे बारे में", services: "सेवाएँ", horoscope: "जन्मपत्रिका", match: "विवाह मिलान", rashi: "राशिफल", reviews: "समीक्षाएँ", contact: "संपर्क" },
  bottom: { home: "होम", about: "परिचय", services: "सेवाएँ", horoscope: "कुंडली", match: "मिलान", rashi: "राशिफल", contact: "संपर्क" },
  hero: {
    h1a: "आपकी कुंडली में", h1b: "छिपे", h1c: "उत्तर",
    p: "15+ वर्षों के अनुभव के साथ, वैदिक ज्योतिष के अनुसार सटीक कुंडली विश्लेषण, विवाह मिलान और वास्तु सलाह — आपके जीवन के हर प्रश्न का विश्वसनीय मार्गदर्शन।",
    wa: "WhatsApp पर संपर्क करें", free: "निःशुल्क जन्मपत्रिका पाएँ",
    stats: [["15+", "वर्षों का अनुभव"], ["8000+", "संतुष्ट ग्राहक"], ["12", "भाव विश्लेषण"]],
  },
  about: {
    label: "हमारे बारे में", h2a: "ग्रहों की भाषा जानने वाले", h2b: "गुरु",
    p: "VSP ज्योतिष 2009 से हजारों परिवारों को कुंडली विश्लेषण, विवाह मिलान और वास्तु सलाह दे रहा है। हमारी विशेषता है पारंपरिक वैदिक सिद्धांतों को आधुनिक जीवन के अनुरूप समझाना। हर कुंडली को व्यक्तिगत ध्यान और धैर्य से देखकर सरल भाषा में सलाह देना हमारा लक्ष्य है।",
    points: [
      { title: "वैदिक शास्त्रों का ज्ञान", desc: "पराशर होरा, जातक पारिजात जैसे प्रामाणिक ग्रंथों पर आधारित विश्लेषण।" },
      { title: "सटीक अनुमान", desc: "ग्रह स्थिति, दशा और गोचर को मिलाकर स्पष्ट सलाह।" },
      { title: "विश्वसनीय मार्गदर्शन", desc: "डराने वाली भविष्यवाणी नहीं — व्यावहारिक और हितकारी उपाय।" },
    ],
  },
  services: {
    label: "हमारी सेवाएँ", h2a: "जीवन के", h2b: "12 भाव", h2c: ", हर एक का मार्गदर्शन",
    p: "हर सेवा जन्मकुंडली के संबंधित भाव पर आधारित है।", badge: "भा{n}", house: "भाव {n}",
    items: [
      { n: 1, title: "जन्म कुंडली विश्लेषण", desc: "जन्म तिथि, समय और स्थान के आधार पर संपूर्ण कुंडली अध्ययन और जीवन मार्गदर्शन।" },
      { n: 7, title: "विवाह मिलान", desc: "गुण मिलान और दोष उपाय सहित वर-वधू की कुंडलियों का पूर्ण मिलान।" },
      { n: 10, title: "करियर ज्योतिष", desc: "सही करियर मार्ग और नौकरी बदलने के उचित समय पर स्पष्ट सलाह।" },
      { n: 2, title: "धन ज्योतिष", desc: "आर्थिक स्थिरता, निवेश और ऋण मुक्ति के लिए ग्रह दशा आधारित समाधान।" },
      { n: 4, title: "वास्तु सलाह", desc: "घर और व्यवसाय स्थल के वास्तु दोष सुधारने के व्यावहारिक सुझाव।" },
      { n: 12, title: "आध्यात्मिक उपाय", desc: "पूजा, उपाय और ध्यान मार्गदर्शन द्वारा मानसिक शांति।" },
    ],
  },
  plansLabel: "जन्मपत्रिका रिपोर्ट",
  tools: {
    label: "ऑनलाइन सेवाएँ", h2a: "आपके लिए", h2b: "निःशुल्क और आसान सेवाएँ",
    items: [
      { href: "/horoscope", title: "निःशुल्क जन्मपत्रिका", desc: "जन्म विवरण से 50+ पृष्ठों तक की संपूर्ण जन्मपत्रिका — तेलुगु, English, हिन्दी में।", cta: "जन्मपत्रिका देखें" },
      { href: "/matching", title: "विवाह मिलान", desc: "अष्टकूट 36 गुण + 10 पोरुथम। जन्म विवरण, नाम या नक्षत्र-चरण से। पूरी रिपोर्ट केवल ₹{n}।", cta: "मिलान देखें" },
      { href: "/rashi-phalalu", title: "साप्ताहिक और मासिक राशिफल", desc: "12 राशियों के लिए इस सप्ताह और इस माह का ग्रह गोचर आधारित फल।", cta: "राशिफल देखें" },
    ],
  },
  bio: {
    label: "आपके ज्योतिषी", name: "श्री VSP जी", role: "वैदिक ज्योतिषी • वास्तु सलाहकार",
    text: "बचपन से ज्योतिष का अध्ययन करके उन्होंने 15 वर्षों से अधिक समय में हजारों परिवारों को कुंडली विश्लेषण, विवाह मिलान और वास्तु सलाह दी है। उनकी विशेषता है शास्त्र को सरल भाषा में समझाना और व्यावहारिक उपाय बताना।",
    tags: ["कुंडली", "विवाह मिलान", "वास्तु", "पंचांग", "मुहूर्त"], stats: [["15+", "वर्षों का अनुभव"], ["8000+", "ग्राहक"]], wa: "WhatsApp पर बात करें", call: "कॉल करें", waMsg: "नमस्कार गुरुजी, मैं आपसे परामर्श लेना चाहता/चाहती हूँ।",
  },
  reviews: {
    label: "ग्राहक समीक्षाएँ", h2a: "हजारों का", h2b: "विश्वास",
    items: [
      { name: "रमेश कुमार", place: "हैदराबाद", rating: 5, text: "मेरे विवाह मिलान को बहुत स्पष्ट समझाया गया और दोष उपाय भी बताए। मैं पूरी तरह संतुष्ट हूँ।" },
      { name: "लक्ष्मी प्रसन्ना", place: "विजयवाड़ा", rating: 5, text: "करियर बदलने की दुविधा में सही समय और दिशा बताई गई। अब नई नौकरी में अच्छी तरह स्थापित हूँ।" },
      { name: "सुरेश रेड्डी", place: "वारंगल", rating: 5, text: "वास्तु सलाह लेने के बाद घर का वातावरण काफी बदल गया। बहुत धैर्य और सरलता से समझाया गया।" },
      { name: "अनुराधा", place: "गुंटूर", rating: 4, text: "कुंडली विश्लेषण बहुत विस्तृत था। WhatsApp पर तुरंत जवाब मिलना अच्छा लगा।" },
    ],
  },
  footer: {
    desc: "वैदिक ज्योतिष के अनुसार कुंडली विश्लेषण, विवाह मिलान और वास्तु सलाह — विश्वसनीय मार्गदर्शन के लिए हमसे संपर्क करें।",
    quick: "त्वरित लिंक", contact: "संपर्क", address: "हैदराबाद, तेलंगाना, भारत", rights: "सर्वाधिकार सुरक्षित।",
  },
  waDefault: "नमस्कार VSP ज्योतिष, मुझे अपनी कुंडली के बारे में जानकारी चाहिए।", waAria: "WhatsApp पर संपर्क करें",
};
export const SITE = { te, en, hi };
