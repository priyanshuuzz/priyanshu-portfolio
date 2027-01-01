import { profile, projects, projectPath, questions, skills } from "./portfolio";

export type Language = "en" | "hi";
export type Reply = {
  text: string;
  href?: string;
  label?: string;
  go?: boolean;
  gesture?: "dance" | "wave";
  action?: "passport" | "game" | "tour";
};
export const tour = [
  {
    id: "home",
    en: "Priyanshu’s desk",
    hi: "प्रियांशु की डेस्क",
    text: "Priyanshu Ojha builds web apps and machine learning tools. Open the green passport for a peek at his work, or try WordBlitz on the little computer.",
    hindi: "प्रियांशु ओझा वेब ऐप और मशीन लर्निंग टूल बनाते हैं। हरे पासपोर्ट में उनका काम देखें या छोटे कंप्यूटर पर वर्ड ब्लिट्ज़ खेलें।",
  },
  {
    id: "projects",
    en: "Projects",
    hi: "प्रोजेक्ट",
    text: "Each folder holds a project. Try changing the rainfall in AgriShield, or see how two players stay in sync in WordBlitz.",
    hindi:
      "हर फोल्डर में एक प्रोजेक्ट है। एग्रीशील्ड में बारिश बदलकर फसल पर असर देखें, या जानें कि वर्ड ब्लिट्ज़ में दो खिलाड़ी कैसे साथ खेलते हैं।",
  },
  {
    id: "about",
    en: "About Priyanshu",
    hi: "प्रियांशु के बारे में",
    text: "Priyanshu studies computer science engineering in Faridabad. He also builds prototypes at hackathons and led the student team for a college festival.",
    hindi:
      "प्रियांशु फरीदाबाद में कंप्यूटर साइंस इंजीनियरिंग पढ़ते हैं। वे हैकाथॉन में भी भाग लेते हैं और कॉलेज फेस्ट की छात्र टीम का नेतृत्व कर चुके हैं।",
  },
  {
    id: "expertise",
    en: "Toolkit",
    hi: "स्किल्स",
    text: "Here’s how Priyanshu uses his tools. In Image Captioning, one model picks out visual details and another turns them into a sentence.",
    hindi: "यहाँ प्रियांशु के टूल्स देखें। इमेज कैप्शनिंग में एक मॉडल तस्वीर की खास बातें पहचानता है और दूसरा उन्हें वाक्य में बदलता है।",
  },
  {
    id: "contact",
    en: "Get in touch",
    hi: "संपर्क",
    text: "Priyanshu is open to internships, hackathons and collaborations. You can email him here. Thanks for exploring with me!",
    hindi:
      "प्रियांशु इंटर्नशिप, हैकाथॉन और नए प्रोजेक्ट के लिए उपलब्ध हैं। यहाँ से उन्हें ईमेल कर सकते हैं। मेरे साथ घूमने के लिए शुक्रिया!",
  },
];

export function introduction(lang: Language) {
  return lang === "hi"
    ? "नमस्ते! मैं पिप हूँ। प्रियांशु ओझा फरीदाबाद में कंप्यूटर साइंस के छात्र हैं। वे वेब ऐप और मशीन लर्निंग टूल बनाते हैं। उनका काम देखना चाहेंगे?"
    : "Hi, I’m Pip! Meet Priyanshu Ojha, a computer science student in Faridabad who builds web apps and machine learning tools. Want a tour?";
}

const projectWords: Record<string, [RegExp, string]> = {
  agrishield: [
    /(agr[iey]+|agree)sh[iye]+ld|agrish|एग्रीशील्ड|एग्रिशील्ड|अग्रीशील्ड|कृषि|फसल|crop|monsoon|farm/,
    "एग्रीशील्ड में बारिश, तापमान और मानसून की देरी बदलकर अलग-अलग फसलों पर असर देख सकते हैं।",
  ],
  wordblitz: [
    /wordbl|worldbl|वर्डब्ल|वर्डब्|wordgame|शब्दोंका|मल्टीप्लेयर/,
    "वर्ड ब्लिट्ज़ दो लोगों का शब्दों का खेल है। एक खिलाड़ी जिस अक्षर पर शब्द खत्म करता है, दूसरा उसी से नया शब्द शुरू करता है।",
  ],
  synapse: [
    /synap|sinap|सिनेप|सिनैप|साइनेप|सिनाप|सिनैब|codingagent|कोडिंगएजेंट/,
    "सिनैप्स में कोडिंग एजेंट एक प्रोजेक्ट के फैसले साझा कर सकते हैं। डेवलपर पुराने फैसले खोजकर देख सकते हैं।",
  ],
  "netra-platform": [
    /netra|nethra|नेत्र|नेट्रा|investigation|जाँच|जांच/,
    "नेत्र में काल्पनिक केस की घटनाएँ, जगहें और लोगों के बीच के रिश्ते नक्शे और टाइमलाइन पर देख सकते हैं।",
  ],
  "image-captioning": [
    /imagecap|caption|इमेज|कैप्शन|फोटो|तस्वीर/,
    "इमेज कैप्शनिंग में फोटो अपलोड करने पर मशीन लर्निंग मॉडल उसका छोटा सा विवरण लिखता है।",
  ],
  civicconnect: [
    /civic|सिविक|सिवीक|neighbou?rhood/,
    "सिविक कनेक्ट में लोग नक्शे पर अपने इलाके की समस्या दर्ज करके देख सकते हैं कि उसका समाधान कहाँ तक पहुँचा है।",
  ],
};
export function respond(input: string, lang: Language): Reply {
  const hi = lang === "hi";
  const q = input
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\p{L}\p{M}\p{N}]/gu, "");
  const go = /\b(open|show|take me|navigate|go to|visit|go home)\b|खोल|दिखा|ले चल|चलो|dikha|kholo|ओपन/i.test(
    input,
  );
  if (/dance|नाच|डांस/.test(q))
    return { gesture: "dance", text: hi ? "एक, दो, तीन… और एक चक्कर!" : "One, two, three… and a twirl!" };
  if (/wave|हाथहिला/.test(q))
    return { gesture: "wave", text: hi ? "नमस्ते! मैं पिप हूँ।" : "Hello from Priyanshu’s desk!" };
  if (/tour|showmearound|घुमाओ|टूर|सैर/.test(q))
    return { action: "tour", text: hi ? tour[0].hindi : tour[0].text };
  if (/passport|पासपोर्ट/.test(q)) return { action: "passport", text: hi ? "पासपोर्ट" : "Passport" };
  if (/playword|playthegame|startgame|playgame|letsplay|खेलो|खेलना|गेमखोल|खिलाओ/.test(q))
    return { action: "game", text: "WordBlitz" };
  if (/introduceme|introducetheportfolio|introducepriyanshu|introduceyourself|introduction|परिचय|इंट्रो|^hello$|^hi$|नमस्ते/.test(q))
    return { text: introduction(lang) };
  const match = projects.find((p) => projectWords[p.slug]?.[0].test(q));
  if (match) {
    const stack = /stack|tech|built|used|tool|तकनीक|टेक|बनाया|इस्तेमाल/.test(q);
    const text = stack
      ? (hi ? "इस प्रोजेक्ट में ये टूल इस्तेमाल हुए हैं। " : "Built with ") + match.stack.join(", ") + "."
      : hi
        ? projectWords[match.slug][1]
        : /\bhow\b|works/i.test(input)
          ? match.solution
          : match.summary;
    return { text, go, href: projectPath(match), label: match.title };
  }
  if (/resume|cv$|[र][िे]ज[़]?[्]?य?[ूु]|सीवी/.test(q))
    return {
      text: hi ? "यह प्रियांशु का रिज़्यूमे है।" : "Here’s Priyanshu’s résumé.",
      href: "/resume/",
      label: "Résumé",
      go: true,
    };
  if (/contact|email|hire|संपर्क|ईमेल|कॉन्टैक्ट|मेल|सम्पर्क|कांटेक्ट/.test(q))
    return {
      text: (hi ? "आप ईमेल कर सकते हैं। " : "You can email Priyanshu at ") + profile.email,
      href: "/#contact",
      label: "Contact",
      go,
    };
  if (/skill|toolkit|expertise|स्किल|टूल|तकनीक|stack/.test(q))
    return {
      text: hi
        ? "प्रियांशु मशीन लर्निंग, वेब डेवलपमेंट और डेटा ऑटोमेशन पर काम करते हैं।"
        : "Priyanshu works in " + skills.map(([title]) => title).join(", ") + ".",
      href: "/#expertise",
      label: "Toolkit",
      go,
    };
  if (/project|portfolio|^work$|yourwork|mywork|showwork|प्रोजेक्ट|प्रॉजेक्ट|परियोजना|काम/.test(q))
    return {
      text:
        (hi ? "ये छह प्रोजेक्ट हैं। " : "The six featured projects are ") +
        projects.map((p) => p.title).join(", ") +
        ".",
      href: "/#projects",
      label: "Projects",
      go: go || /^(projects?|प्रोजेक्ट|प्रोजेक्ट्स|work)$/.test(q),
    };
  if (/intern|available|इंटर्न|नौकरी/.test(q))
    return {
      text: hi ? "प्रियांशु मशीन लर्निंग और फुल स्टैक डेवलपमेंट में इंटर्नशिप ढूँढ रहे हैं।" : questions[0][1],
      href: "/#contact",
      label: "Contact",
    };
  if (/home|होम/.test(q)) return { text: hi ? "होम पेज" : "Home", href: "/#home", label: "Home", go: true };
  if (/about|who|priyanshu|प्रियांशु|प्रियांशू|बारे|कौन|अबाउट/.test(q))
    return {
      text: hi
        ? "प्रियांशु ओझा फरीदाबाद में कंप्यूटर साइंस इंजीनियरिंग के छात्र हैं। वे वेब ऐप और मशीन लर्निंग टूल बनाते हैं।"
        : profile.bio.replace("I’m", "Priyanshu Ojha is").replace("I build", "He builds"),
      href: "/#about",
      label: "About",
      go,
    };
  return {
    text: hi
      ? "किसी प्रोजेक्ट का नाम बोलें, या कहें, प्रोजेक्ट दिखाओ।"
      : "Try “Show projects”, “Open résumé” or “What is AgriShield?”",
  };
}
