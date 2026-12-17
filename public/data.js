/*
  LIYA TAGER - portfolio content
  ------------------------------------------------------------
  Every work on the site lives in the WORKS list below.
  The order of the list is the order on the home page.

  To add a work: copy one block { ... }, give it a new "id",
  put its images in /img and fill in the texts (en + he).

  Block types inside "blocks":
    { type: "image", src: "img/x.jpg", width: "full" | "content" }
    { type: "pair",  items: ["img/a.jpg", "img/b.jpg"], width: "content" }
    { type: "text",  label: {en,he}, text: {en,he} }
    { type: "link",  url: "...", text: {en,he} }
    { type: "videos", items: ["video/a.mp4", ...] }        (silent, looping)
    { type: "film",  src: "video/x.mp4", poster: "img/x.jpg", label:{en,he} } (sound, opens full screen)
    { type: "loop",  src: "video/x.mp4" }   (silent looping video, portrait size)
    { type: "swatches", colors: ["#hex", ...] }
    { type: "deck", decks: [{ color, name:{en,he}, desc:{en,he}, cards:["001", ...] }] }  (img/deck/c###f.jpg / c###b.jpg, flip cards)
    { type: "book", pages: ["img/a.jpg", ...], label: {en,he} }  (page-by-page flipbook)
    { type: "row", items: [["img/a.jpg", ratio], ...] }  (side by side, same height on desktop; a column on phones)
*/

const SITE = {
  name: { en: "LIYA TAGER", he: "לייה תגר" },
  email: "liyatager1@gmail.com",
  web3formsKey: "", // access key from web3forms.com (sends form inquiries to the email above)
  whatsapp: "972546500170",
  instagram: "visualiya_",
  linkedin: "liyatager",
  // "Work with me" page: questions build a ready message for WhatsApp / email
  brief: {
    title: { en: "Let's work together", he: "בואו נעבוד יחד" },
    intro: { en: "A few quick questions, and I'll get back to you soon.", he: "כמה שאלות קצרות, ואחזור אליכם בהקדם." },
    questions: [
      { key: "what", multi: true, label: { en: "What do you need?", he: "מה צריך?" },
        line: { en: "I need help with", he: "אשמח לעזרה עם" },
        options: [ { en: "Website", he: "אתר" }, { en: "Landing page", he: "דף נחיתה" }, { en: "App (UX/UI)", he: "אפליקציה (UX/UI)" }, { en: "Branding & logo", he: "מיתוג ולוגו" }, { en: "Print & packaging", he: "דפוס ואריזה" }, { en: "Something else", he: "משהו אחר" } ] },
      { key: "for", label: { en: "What's it for?", he: "בשביל מה?" },
        line: { en: "It's for", he: "זה בשביל" },
        options: [ { en: "a small business", he: "עסק קטן" }, { en: "a startup", he: "סטארטאפ" }, { en: "an event", he: "אירוע" }, { en: "a personal project", he: "פרויקט אישי" } ] },
      { key: "when", label: { en: "When?", he: "מתי?" },
        line: { en: "Timing", he: "זמנים" },
        options: [ { en: "as soon as possible", he: "כמה שיותר מהר" }, { en: "within a month", he: "בחודש הקרוב" }, { en: "flexible", he: "גמיש" } ] }
    ],
    pick: { en: "Choose", he: "בחירה" },
    pickMany: { en: "Choose one or more", he: "אפשר לבחור כמה" },
    details: { en: "How can I reach you?", he: "איך אפשר לחזור אליך?" },
    name: { en: "Your name", he: "השם שלך" },
    about: { en: "A few words about the project", he: "כמה מילים על הפרויקט" },
    contact: { en: "Phone or email", he: "טלפון או מייל" },
    submit: { en: "Send", he: "שליחה" },
    sending: { en: "Sending…", he: "שולח…" },
    required: { en: "Please add your name and a phone or email.", he: "צריך למלא שם וטלפון או מייל." },
    error: { en: "Something went wrong. Please try again, or email me directly.", he: "משהו השתבש. אפשר לנסות שוב, או לשלוח לי מייל ישירות." },
    fallback: { en: "Sending didn't go through right now. You can send the same message:", he: "השליחה לא עברה כרגע. אפשר לשלוח את אותה הודעה:" },
    viaMail: { en: "by email", he: "במייל" },
    viaWa: { en: "on WhatsApp", he: "בוואטסאפ" },
    thanks: { en: "Thank you for reaching out!", he: "תודה על הפנייה!" },
    thanks2: { en: "Liya will get back to you soon.", he: "לייה תחזור אליך בקרוב." },
    subject: { en: "New project inquiry", he: "פנייה חדשה מתיק העבודות" }
  },
  cv: "cv.pdf",
  about: {
    portrait: "img/portrait.jpg",
    words: { en: ["UX/UI", "DESIGNER"], he: ["מעצבת", "UX/UI"] },
    text: {
      en: "UX/UI designer, 3rd-year visual communication student at Shenkar. Open to junior / internship roles.",
      he: "מעצבת UX/UI, סטודנטית שנה ג׳ לתקשורת חזותית בשנקר. פתוחה למשרות ג׳וניור / התמחות."
    },
    education: {
      en: "B.Des Visual Communication, Shenkar\nTrack: Digital Products UX/UI",
      he: "B.Des תקשורת חזותית, שנקר\nמסלול: מוצרים דיגיטליים UX/UI"
    },
    skills: {
      en: "UX research · UI design · Prototyping · Design systems · Branding · Typography\nFigma · Adobe CC",
      he: "מחקר UX · עיצוב UI · פרוטוטייפים · מערכות עיצוב · מיתוג · טיפוגרפיה\nFigma · Adobe CC"
    }
  }
};

const CATS = [
  { id: "apps", en: "Apps", he: "אפליקציות" },
  { id: "web", en: "Websites", he: "אתרים" },
  { id: "brand", en: "Branding", he: "מיתוג" },
  { id: "type", en: "Posters & Type", he: "פוסטרים וטיפוגרפיה" },
  { id: "illu", en: "Illustration", he: "איור" }
];

const WORKS = [
  {
    id: "echo", cat: "apps",
    cover: "img/cover_echo.jpg",
    card: "img/cover_echo.jpg",
    title: { en: "ECHO", he: "ECHO" },
    short: { en: "ECHO", he: "אקו" },
    subtitle: { en: "A tracking app for a cut or bulk phase - iOS", he: "אפליקציית מעקב לתקופת חיטוב או מסה - iOS" },
    meta: [
      { k: { en: "TYPE", he: "סוג" }, v: { en: "Personal project, iOS app", he: "פרויקט אישי, אפליקציית iOS" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "Product, UX/UI, direction", he: "מוצר, UX/UI, הכוונה" } },
      { k: { en: "STATUS", he: "סטטוס" }, v: { en: "Live on the App Store", he: "זמינה ב־App Store" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Claude, Xcode, Supabase", he: "Claude, Xcode, Supabase" } }
    ],
    hero: "img/echo_hero.jpg",
    overview: {
      en: "It started with a real problem of mine: I couldn't see my cut visually, or tell if I was really moving toward my goal. Echo keeps everything I log - food, workouts and steps - and connects it all into one process.",
      he: "התחלתי מבעיה אמיתית שלי: לא הצלחתי לראות את תהליך החיטוב שלי בצורה ויזואלית, ולדעת שאני באמת מתקדמת למטרה. Echo שומרת את כל מה שאני מזינה - אוכל, אימונים וצעדים - ומחברת הכול לתהליך אחד."
    },
    overviewLink: { color: "#5D6CB4", url: "https://apps.apple.com/app/id6838868578", text: { en: "DOWNLOAD ON THE APP STORE ↗", he: "להורדה ב־App Store ↗" } },
    blocks: [
      { type: "text", label: { en: "(02) THE RINGS", he: "(02) הטבעות" },
        text: { en: "Every daily goal is a ring, with a timeline to the finish line. Log a meal in one tap, or with a photo.", he: "כל יעד יומי הוא טבעת, עם ציר זמן עד קו הסיום. תיעוד ארוחה בלחיצה אחת, או בצילום." } },
      { type: "image", src: "img/echo_icon.jpg", width: "content" },
      { type: "text", label: { en: "(03) BRAND", he: "(03) מיתוג" },
        text: { en: "A brand reel: the Echo mark, kept still in one place, across photos and colors. Original score.", he: "סרטון מיתוג: הלוגו של Echo נשאר קבוע במקום אחד, על פני תמונות וצבעים. מוזיקה מקורית." } },
      { type: "text", label: { en: "(04) USER RESEARCH", he: "(04) מחקר משתמשים" },
        text: { en: "I checked how the first 54 users really used Echo. 44% never entered any data, so the problem wasn't the rings - it was the first day. That led to a first-run tour with a demo day that fills up.", he: "בדקתי איך 54 המשתמשים הראשונים השתמשו ב־Echo בפועל. 44% לא הזינו נתונים בכלל, כלומר הבעיה לא הייתה הטבעות אלא היום הראשון. בעקבות זה בניתי הדרכה בכניסה הראשונה, עם יום לדוגמה שמתמלא." } },
      { type: "research", t: {
        eye: { en: "Echo Rings · User research", he: "מחקר משתמשים · Echo Rings" },
        title: { en: "The first day is the problem", he: "הבעיה היא היום הראשון" },
        probH: { en: "A cut is not a lifestyle", he: "חיטוב הוא לא אורח חיים" },
        probP: { en: "Health apps never end. A cut has an end date.", he: "אפליקציות בריאות לא נגמרות. לחיטוב יש תאריך סיום." },
        nums: [
          { v: "54", c: "#EAE7A5", l: { en: "signed-in users, week 1", he: "משתמשים בשבוע הראשון" } },
          { v: "44%", c: "#E8907A", l: { en: "never entered any data", he: "לא הזינו נתונים" } },
          { v: "68%", c: "#C9DBBA", l: { en: "entered data across the day", he: "הזינו נתונים לאורך היום" } },
          { v: "151:85", c: "#B3CACE", l: { en: "AI estimates, text vs photo", he: "הערכות AI, טקסט מול תמונה" } } ],
        funH: { en: "Where people drop off", he: "איפה אנשים פורשים" },
        fun: [
          { v: 54, c: "#EAE7A5", l: { en: "Signed up", he: "נרשמו" } },
          { v: 30, c: "#C9DBBA", l: { en: "Entered data", he: "הזינו נתונים" } },
          { v: 16, c: "#B3CACE", l: { en: "2+ days", he: "יומיים ומעלה" } },
          { v: 9, c: "#7E96D1", l: { en: "4+ days", he: "4 ימים ומעלה" } } ],
        decH: { en: "Design decisions", he: "החלטות עיצוב" },
        dec: [
          { c: "#EAE7A5", h: { en: "Rings, not numbers", he: "טבעות במקום מספרים" }, s: { en: "Progress shows even when the scale doesn't move", he: "רואים התקדמות גם כשהמשקל לא זז" } },
          { c: "#C9DBBA", h: { en: "Calm colours", he: "צבעים רגועים" }, s: { en: "An off day doesn't look like failure", he: "יום פחות טוב לא נראה כמו כישלון" } },
          { c: "#B3CACE", h: { en: "One-tap logging", he: "רישום בלחיצה אחת" }, s: { en: "Logging a meal takes seconds", he: "רישום ארוחה לוקח שניות" } } ],
        chgH: { en: "What I changed", he: "מה שיניתי" },
        chgP: { en: "A first-run tour with a demo day that fills from 9:00 to 21:00.", he: "הדרכה בכניסה הראשונה, עם יום לדוגמה שמתמלא מ־9:00 עד 21:00." },
        next: { en: "Next: measure the same funnel after v1.0.6", he: "הצעד הבא: למדוד שוב אחרי גרסה 1.0.6" } } },
      { type: "image", src: "img/echo_tour.jpg", width: "content" },
      { type: "text", label: { en: "(05) PROCESS", he: "(05) התהליך" },
        text: { en: "I designed and built the app myself, together with Claude (AI).", he: "עיצבתי ובניתי את האפליקציה בעצמי, יחד עם Claude (AI)." } },
      { type: "films", items: [
  { type: "film", src: "video/echo_brand.mp4", poster: "img/echo_brand_poster.jpg", label: { en: "WATCH THE BRAND REEL (SOUND ON)", he: "צפייה בסרטון המיתוג (עם סאונד)" } },
  { type: "film", src: "video/echo_final.mp4", poster: "img/echo_hero.jpg", label: { en: "WATCH THE VIDEO (SOUND ON)", he: "צפייה בסרטון (עם סאונד)" } } ] }
    ]
  },
  {
    id: "keren", cat: "web",
    cover: "img/cover_keren.jpg",
    card: "img/keren_hero.jpg",
    title: { en: "KEREN OR STUDIO", he: "סטודיו קרן אור" },
    short: { en: "KEREN OR STUDIO", he: "סטודיו קרן אור" },
    subtitle: { en: "A live website for a dance studio - desktop and mobile", he: "אתר פעיל לסטודיו למחול - מחשב ומובייל" },
    meta: [
      { k: { en: "CLIENT", he: "לקוחה" }, v: { en: "Keren Or dance studio, Hod HaSharon", he: "סטודיו קרן אור, הוד השרון" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "UX/UI, design, build", he: "UX/UI, עיצוב, בנייה" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Responsive website", he: "אתר רספונסיבי" } },
      { k: { en: "STATUS", he: "סטטוס" }, v: { en: "Live", he: "באוויר" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Claude (AI)", he: "Claude (AI)" } }
    ],
    hero: "img/keren_hero.jpg",
    overview: {
      en: "A new website for a dance studio in its 22nd year: all the tracks, a schedule by hall and track, a registration form and a page for the Speak Through Body kit - built for parents on their phones.",
      he: "אתר חדש לסטודיו למחול בשנת הפעילות ה-22: כל המסלולים, מערכת שעות לפי אולם ומסלול, טופס הרשמה ועמוד לערכת שפת הגוף - בנוי להורים שגולשים מהטלפון."
    },
    overviewLink: { color: "#6E2C39", url: "https://kerenorstudio.co.il", text: { en: "VISIT THE WEBSITE ↗", he: "לאתר ↗" } },
    blocks: [
      { type: "loop", src: "video/keren_reel.mp4", srcWide: "video/keren_reel_wide.mp4", width: "full" },
      { type: "image", src: "img/keren_desktop2.jpg", width: "full" },
      { type: "image", src: "img/keren_phones3.jpg", width: "full" }
    ]
  },
  {
    id: "sonar", cat: "web",
    cover: "img/cover_sonar4.jpg",
    card: "img/sonar_hero2.jpg",
    title: { en: "SONAR BAR", he: "סונאר בר" },
    short: { en: "SONAR BAR", he: "סונאר בר" },
    subtitle: { en: "A landing page for an event cocktail bar - desktop and mobile", he: "דף נחיתה לבר קוקטיילים לאירועים - מחשב ומובייל" },
    meta: [
      { k: { en: "CLIENT", he: "לקוח" }, v: { en: "Sonar Bar, a traveling event cocktail bar", he: "סונאר בר, בר קוקטיילים נייד" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "UX/UI, design, build", he: "UX/UI, עיצוב, בנייה" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Responsive landing page", he: "דף נחיתה רספונסיבי" } },
      { k: { en: "STATUS", he: "סטטוס" }, v: { en: "Live", he: "באוויר" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Claude (AI), Cloudflare", he: "Claude (AI), Cloudflare" } }
    ],
    hero: "img/sonar_hero2.jpg",
    overview: {
      en: "One page for a traveling cocktail bar that comes to your event, started by two childhood friends: who they are, what the bar looks like at an event, and a single WhatsApp button that opens a ready-made message. Mobile first, one screen per idea, a light palette that lets the event photos lead.",
      he: "עמוד אחד לבר קוקטיילים נייד של שני חברי ילדות: מי הם, איך הבר נראה באירוע, וכפתור וואטסאפ אחד שפותח הודעה מנוסחת מראש. מובייל תחילה, מסך לכל רעיון, ופלטה בהירה שמשאירה את הבמה לצילומים מהאירועים."
    },
    overviewLink: { color: "#5A3520", url: "https://sonarbar.pages.dev", text: { en: "VISIT THE WEBSITE ↗", he: "לאתר ↗" } },
    blocks: [
      { type: "loop", src: "video/sonar_reel.mp4", srcWide: "video/sonar_reel_wide.mp4", width: "full" }
    ]
  },
  {
    id: "barre", cat: "web",
    cover: "img/cover_barre.jpg",
    card: "img/cover_barre.jpg",
    title: { en: "BARRE DANCE RETREAT", he: "Barre Dance - ריטריט ערב" },
    short: { en: "BARRE DANCE", he: "בר דאנס" },
    subtitle: { en: "Landing page (desktop) + mobile site", he: "דף נחיתה (דסקטופ) + אתר מובייל" },
    meta: [
      { k: { en: "COURSE", he: "קורס" }, v: { en: "Interactive 2, 2nd year - Shenkar", he: "אינטראקטיב 2, שנה ב׳ - שנקר" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "UX/UI design", he: "עיצוב UX/UI" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Landing page, mobile site", he: "דף נחיתה, אתר מובייל" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Figma", he: "Figma" } }
    ],
    heroVideos: ["video/barre_1.mp4", "video/barre_2.mp4", "video/barre_3.mp4"],
    overview: {
      en: "A barre pilates evening retreat. A landing page for sign-ups, and a mobile site for after the event.",
      he: "ריטריט ערב של פילאטיס בר. דף נחיתה להרשמה, ואתר מובייל להמשך אחרי האירוע."
    },
    blocks: []
  },
  {
    id: "body", cat: "brand",
    cover: "img/body_stack.jpg",
    card: "img/body_stack.jpg",
    cardFit: "contain",
    title: { en: "SPEAK THROUGH BODY", he: "שפת הגוף" },
    short: { en: "SPEAK THROUGH BODY", he: "שפת הגוף" },
    subtitle: { en: "A kit for creating movement and dance", he: "ערכה ליצירת תנועה וריקוד" },
    meta: [
      { k: { en: "CLIENT", he: "לקוחה" }, v: { en: "Keren Or dance studio", he: "הסטודיו למחול קרן אור" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "Concept, design, production", he: "קונספט, עיצוב, הפקה" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Box, 4 card decks, booklet", he: "קופסה, 4 חפיסות, חוברת" } },
      { k: { en: "FOR", he: "למי" }, v: { en: "Dancers of all ages", he: "רקדניות בכל הגילאים" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Illustrator, InDesign, Photoshop", he: "Illustrator, InDesign, Photoshop" } }
    ],
    hero: "img/body_hero.jpg",
    overview: {
      en: "A card kit for creating dance, made with the Keren Or dance studio. Four color-coded decks and a workbook.",
      he: "ערכת קלפים ליצירת ריקוד, עבור הסטודיו למחול ״קרן אור״. ארבע חפיסות בצבעים וחוברת עבודה."
    },
    blocks: [
      { type: "loop", src: "video/body_box.mp4", wide: true, width: "content" },
      { type: "deck", hint: { en: "TAP A CARD TO FLIP IT", he: "לחצו על קלף כדי להפוך אותו" }, decks: [
        { color: "#DAC7C1", name: { en: "Movement - the body as a tool", he: "תנועה - הגוף ככלי" }, desc: { en: "The basic layer: everyday actions like walking, pushing, opening.", he: "שכבת התנועה הבסיסית: פעולות יומיומיות כמו הליכה, דחיפה ופתיחה." }, cards: ["001", "007", "021"] },
        { color: "#DEF3E4", name: { en: "Meaning - intention and quality", he: "משמעות - כוונה ואיכות" }, desc: { en: "The \u201chow\u201d of movement: softness, weight, flow, resistance.", he: "ה״איך״ של התנועה: רכות, כובד, זרימה, התנגדות." }, cards: ["039", "041", "047"] },
        { color: "#ECD7A2", name: { en: "Structure - tools and space", he: "מבנה - כלים ומרחב" }, desc: { en: "Directions, levels, sequences and shape - where movement becomes dance.", he: "כיוונים, גבהים, רצפים וצורה - כאן תנועה הופכת לריקוד." }, cards: ["079", "085", "093"] },
        { color: "#C7B390", name: { en: "Inspiration - image and expression", he: "השראה - דימוי וביטוי" }, desc: { en: "The imagination deck: a branch in the wind, raindrops, fire, waves.", he: "ערימת הדמיון: ענף ברוח, טיפות גשם, אש, גלים." }, cards: ["061", "065", "073"] },
        { color: "#CFCCAB", name: { en: "Personal moment - inner connection", he: "רגע אישי - חיבור פנימי" }, desc: { en: "A special fifth deck for an emotional, personal connection.", he: "חפיסה חמישית מיוחדת לחיבור רגשי ואישי." }, cards: ["099", "113"] }
      ] },
      { type: "row", items: [["img/body_stack.jpg", 0.75], ["img/body_booklet1.jpg", 1.333], ["img/body_booklet2.jpg", 1.333]], width: "full" }
    ]
  },
  {
    id: "blond", cat: "brand",
    cover: "img/cover_blond.jpg",
    card: "img/cover_blond.jpg",
    title: { en: "BLOND - FRANK OCEAN", he: "בלונד - פרנק אושן" },
    short: { en: "BLOND", he: "בלונד" },
    subtitle: { en: "Vinyl cover, record label & lyrics booklet", he: "עטיפת תקליט, מדבקת תקליט וחוברת מילים" },
    meta: [
      { k: { en: "COURSE", he: "קורס" }, v: { en: "Typography, 1st year - Shenkar", he: "טיפוגרפיה, שנה א׳ - שנקר" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "Typography, layout", he: "טיפוגרפיה ועימוד" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "12\" sleeve, label, booklet", he: "עטיפה, מדבקה, חוברת" } },
      { k: { en: "TYPE", he: "סוג" }, v: { en: "Print", he: "דפוס" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Illustrator, InDesign, Photoshop", he: "Illustrator, InDesign, Photoshop" } }
    ],
    hero: "img/blond_hero.jpg",
    overview: {
      en: "A Hebrew edition of Frank Ocean's Blond. The sky splits into columns, like lines of type, with birds flying across.",
      he: "מהדורה עברית ל-Blond של פרנק אושן. השמיים מתחלקים לטורים, כמו שורות טקסט, וציפורים עפות ביניהם."
    },
    blocks: [
      { type: "image", src: "img/blond_record.jpg", width: "content" },
      { type: "image", src: "img/blond_booklet.jpg", width: "content" },
      { type: "pair", items: ["img/blond_b6.jpg", "img/blond_b7.jpg"], width: "content" }
    ]
  },
  {
    id: "cinema", cat: "apps",
    cover: "img/cover_cinema.jpg",
    card: "img/cover_cinema.jpg",
    cardPos: "50% 2%",
    title: { en: "CINEMA BOOKING", he: "הזמנת סרט בקולנוע" },
    short: { en: "CINEMA BOOKING", he: "קולנוע" },
    subtitle: { en: "Redesigning the movie ticket booking flow", he: "עיצוב מחדש לתהליך הזמנת סרט" },
    meta: [
      { k: { en: "TYPE", he: "סוג" }, v: { en: "Course project - Emotional Design, 3rd year", he: "פרויקט בקורס עיצוב רגשי, שנה ג׳" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "Research, UX/UI", he: "מחקר, UX/UI" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Mobile app - warm-up exercise", he: "אפליקציית מובייל - תרגיל חימום" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Figma", he: "Figma" } }
    ],
    hero: "img/cinema_hero.jpg",
    overview: {
      en: "A redesign of the movie ticket booking flow, based on research into existing websites. My research shows that users don't get a full picture of the films playing, which makes discovering and choosing a film harder. I designed a wide view of every screening, organized by location and time.",
      he: "עיצוב מחדש של תהליך הזמנת כרטיסים לקולנוע, על בסיס מחקר של האתרים הקיימים. המחקר שלי מראה שהמשתמש לא מקבל תמונה מלאה של הסרטים המוקרנים, ולכן מתקשה לגלות סרטים ולבחור. עיצבתי תצוגה רחבה של כל ההקרנות, מסודרת לפי מיקום ושעה."
    },
    blocks: [
      { type: "text", label: { en: "(02) EVERY CHAIN", he: "(02) כל הרשתות" },
        text: { en: "I also made a mock-up, applying my design and concept to Israel's leading cinema chains.", he: "עשיתי גם הדמיה, והלבשתי את העיצוב והקונספט שלי על רשתות הקולנוע המובילות בישראל." } },
      { type: "image", src: "img/cinema_chains.jpg", width: "content" }
    ]
  },
  {
    id: "shabbat", cat: "web",
    cover: "img/cover_shabbat2.jpg",
    card: "img/shabbat_laptop.jpg",
    cardPos: "50% 55%",
    title: { en: "LE SHABBAT", he: "LE SHABBAT" },
    short: { en: "LE SHABBAT", he: "ל-שבת" },
    subtitle: { en: "Responsive flower shop - mobile to desktop", he: "חנות פרחים רספונסיבית - ממובייל ועד דסקטופ" },
    meta: [
      { k: { en: "TYPE", he: "סוג" }, v: { en: "Brand + website", he: "מיתוג + אתר" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "Branding, UX/UI", he: "מיתוג, UX/UI" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Responsive web, 360-1920", he: "אתר רספונסיבי, 360-1920" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Figma", he: "Figma" } }
    ],
    hero: "img/shabbat_hero.jpg",
    overview: {
      en: "A flower shop for the Shabbat table - name, logo and a responsive site, from 360px to 1920px.",
      he: "חנות פרחים לשולחן השבת - שם, לוגו ואתר רספונסיבי, מ-360 ועד 1920 פיקסל."
    },
    blocks: [
      { type: "image", src: "img/shabbat_laptop.jpg", width: "content" },
      { type: "image", src: "img/shabbat_phones.jpg", width: "content" }
    ]
  },
  {
    id: "sticker", cat: "brand",
    cover: "img/cover_sticker.jpg",
    card: "img/sticker_angle.jpg",
    title: { en: "BRANDING STICKER MAKER", he: "Branding Sticker Maker" },
    short: { en: "STICKER MAKER", he: "אסט סטיקרים" },
    subtitle: { en: "A Figma Community asset", he: "אסט לקהילה של Figma" },
    meta: [
      { k: { en: "TYPE", he: "סוג" }, v: { en: "Figma Community asset", he: "אסט ל-Figma Community" } },
      { k: { en: "ROLE", he: "תפקיד" }, v: { en: "Concept, UX, components", he: "קונספט, UX, קומפוננטות" } },
      { k: { en: "FOR", he: "למי" }, v: { en: "Brands & small shops", he: "מותגים וחנויות קטנות" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Figma", he: "Figma" } }
    ],
    heroPair: ["img/sticker_front.jpg", "img/sticker_angle.jpg"],
    overview: {
      en: "A Figma file that turns any logo into print-ready branded stickers - no design skills needed.",
      he: "קובץ פיגמה שהופך כל לוגו למדבקות ממותגות מוכנות להדפסה - בלי ידע בעיצוב."
    },
    overviewLink: { color: "#5E6470", url: "https://www.figma.com/community/file/1655371542657209922/branding-stickers-asset", text: { en: "VIEW ON FIGMA COMMUNITY ↗", he: "לקובץ ב-Figma Community ↗" } },
    blocks: [
      { type: "image", src: "img/sticker_community.jpg", width: "content", link: "https://www.figma.com/community/file/1655371542657209922/branding-stickers-asset", framed: true, tight: true },
      { type: "image", src: "img/sticker_steps.jpg", width: "content", tight: true }
    ]
  },
  {
    id: "window", cat: "illu",
    cover: "img/window_hero.jpg",
    card: "img/window_hero.jpg",
    title: { en: "THE VIEW FROM MY WINDOW", he: "הנוף מהחלון שלי" },
    short: { en: "WINDOW VIEW", he: "הנוף מהחלון" },
    subtitle: { en: "An acrylic painting in five colors taken from Van Gogh", he: "ציור אקריליק בחמישה גוונים מתוך ואן גוך" },
    meta: [
      { k: { en: "COURSE", he: "קורס" }, v: { en: "Illustration, 1st year, sem. B - Shenkar", he: "איור, שנה א׳, סמסטר ב׳ - שנקר" } },
      { k: { en: "MEDIUM", he: "טכניקה" }, v: { en: "Acrylic", he: "אקריליק" } },
      { k: { en: "PALETTE", he: "פלטה" }, v: { en: "5 colors from Van Gogh", he: "5 גוונים מתוך ואן גוך" } },
      { k: { en: "SUBJECT", he: "נושא" }, v: { en: "The view from my window", he: "הנוף מהחלון שלי" } }
    ],
    hero: "img/window_hero.jpg",
    overview: {
      en: "A palette from Van Gogh's Wheat Field with Cypresses - then the view from my window in just five of its colors.",
      he: "פלטה מתוך ״שדה חיטה עם ברושים״ של ואן גוך - ואז הנוף מהחלון שלי בחמישה צבעים בלבד."
    },
    blocks: [
      { type: "text", label: null, text: { en: "Hand-mixed swatches; the five chosen are circled.", he: "דוגמיות שערבבתי ביד; החמש שנבחרו מוקפות." } },
      { type: "pair", items: ["img/window_vg.jpg", "img/window_swatches.jpg"], width: "content" },
      { type: "swatches", colors: ["#868a9b", "#46536e", "#889bb0", "#728970", "#b39d5f"] }
    ]
  },
  {
    id: "dad", cat: "illu",
    cover: "img/cover_aba4.jpg",
    card: "img/card_aba4.jpg",
    title: { en: "DAD AND ME", he: "אבא ואני" },
    short: { en: "DAD AND ME", he: "אבא ואני" },
    subtitle: { en: "On our shared drives every morning, we get to spend time together", he: "בנסיעות המשותפות כל בוקר, אנו זוכים להעביר זמן ביחד" },
    meta: [
      { k: { en: "CONTEXT", he: "הקשר" }, v: { en: "Shenkar admission portfolio", he: "תיק עבודות לקבלה לשנקר" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "A5 booklet", he: "ספרון A5" } },
      { k: { en: "TECHNIQUE", he: "טכניקה" }, v: { en: "Printed and bound by hand", he: "הדפסה ותפירה כספרון" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "PowerPoint", he: "PowerPoint" } }
    ],
    heroVideos: ["video/aba.mp4"],
    overview: {
      en: "A small book about the drives with my dad every morning - each page a simple composition of shapes and one short line.",
      he: "ספרון קטן על הנסיעות עם אבא שלי בכל בוקר - בכל עמוד קומפוזיציה פשוטה של צורות ושורה אחת קצרה."
    },
    overviewLink: { color: "#7F8A7E", url: "https://youtu.be/MHhSXckNgbc", text: { en: "WATCH THE VIDEO ↗", he: "לצפייה בסרטון ↗" } },
    blocks: [
      { type: "book", pages: ["img/aba/p01.jpg", "img/aba/p02.jpg", "img/aba/p03.jpg", "img/aba/p04.jpg", "img/aba/p05.jpg", "img/aba/p06.jpg", "img/aba/p07.jpg", "img/aba/p08.jpg", "img/aba/p09.jpg", "img/aba/p10.jpg", "img/aba/p11.jpg"], label: { en: "FLIP THROUGH THE BOOK", he: "דפדפו בספרון" } },
      { type: "pair", width: "full", items: ["img/aba_mock1.jpg", "img/aba_mock2.jpg"] }
    ]
  },
  {
    id: "sixzeros", cat: "type",
    cover: "img/cover_sixzeros.jpg",
    card: "img/cover_sixzeros.jpg",
    title: { en: "SIX ZEROS - TYPE HIERARCHY", he: "שישה אפסים - היררכיה טיפוגרפית" },
    short: { en: "SIX ZEROS", he: "שישה אפסים" },
    subtitle: { en: "Typographic composition", he: "קומפוזיציה טיפוגרפית" },
    meta: [
      { k: { en: "COURSE", he: "קורס" }, v: { en: "Typography, 1st year, sem. B - Shenkar", he: "טיפוגרפיה, שנה א׳, סמסטר ב׳ - שנקר" } },
      { k: { en: "TYPE", he: "סוג" }, v: { en: "Typographic hierarchy", he: "היררכיה טיפוגרפית" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "A3 poster", he: "פוסטר A3" } },
      { k: { en: "SERIES", he: "סדרה" }, v: { en: "\"Six Zeros\", dir. Nir Bergman", he: "״שישה אפסים״, בבימוי ניר ברגמן" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Illustrator", he: "Illustrator" } }
    ],
    hero: "img/sixzeros_hero.jpg",
    overview: {
      en: "One text, one hierarchy - built only with size, weight, direction and spacing.",
      he: "טקסט אחד בהיררכיה טיפוגרפית - רק גודל, משקל, כיוון ומרווח."
    },
    blocks: []
  },
  {
    id: "salon", cat: "type",
    cover: "img/cover_salon.jpg",
    card: "img/cover_salon.jpg",
    title: { en: "SALON TOOLS - BAUHAUS", he: "כלי ספרית - באוהאוס" },
    short: { en: "SALON TOOLS", he: "ספרית באוהאוס" },
    subtitle: { en: "A series of objects in the spirit of an art movement", he: "סדרת אובייקטים בהשראת זרם אומנותי" },
    meta: [
      { k: { en: "COURSE", he: "קורס" }, v: { en: "Graphic Design, 1st year, sem. B - Shenkar", he: "עיצוב גרפי, שנה א׳, סמסטר ב׳ - שנקר" } },
      { k: { en: "TYPE", he: "סוג" }, v: { en: "Final project - object series", he: "הגשה סופית - סדרת אובייקטים" } },
      { k: { en: "MOVEMENT", he: "זרם" }, v: { en: "Bauhaus", he: "באוהאוס" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Poster, 9 objects", he: "פוסטר, 9 אובייקטים" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Illustrator", he: "Illustrator" } }
    ],
    hero: "img/salon_hero.jpg",
    overview: {
      en: "Nine hair salon tools, redrawn in the language of the Bauhaus.",
      he: "תשעה כלים של ספרית, מעוצבים מחדש בשפת הבאוהאוס."
    },
    blocks: []
  },
  {
    id: "poster3d", cat: "type",
    cover: "img/cover_poster3d.jpg",
    card: "img/cover_poster3d.jpg",
    title: { en: "3D POSTER - MÜLLER-BROCKMANN", he: "פוסטר תלת-ממדי - מילר-ברוקמן" },
    short: { en: "3D POSTER", he: "פוסטר תלת-ממדי" },
    subtitle: { en: "A three-dimensional interpretation of a two-dimensional poster", he: "פרשנות תלת-ממדית לפוסטר דו-ממדי" },
    meta: [
      { k: { en: "COURSE", he: "קורס" }, v: { en: "Graphic Design, 1st year - Shenkar", he: "עיצוב גרפי, שנה א׳ - שנקר" } },
      { k: { en: "TYPE", he: "סוג" }, v: { en: "3D interpretation", he: "פרשנות תלת-ממדית" } },
      { k: { en: "SOURCE", he: "מקור" }, v: { en: "Josef Müller-Brockmann, musica viva", he: "יוזף מילר-ברוקמן, musica viva" } },
      { k: { en: "FORMAT", he: "פורמט" }, v: { en: "Poster, 3D model, video", he: "פוסטר, מודל, וידאו" } },
      { k: { en: "TOOLS", he: "כלים" }, v: { en: "Illustrator, CapCut, physical materials", he: "Illustrator, CapCut, חומרים פיזיים" } }
    ],
    hero: "img/poster3d_hero.jpg",
    overview: {
      en: "A Müller-Brockmann musica viva poster, rebuilt as a physical model with real depth and shadow.",
      he: "פוסטר musica viva של מילר-ברוקמן, שנבנה מחדש כמודל פיזי עם עומק וצל אמיתיים."
    },
    overviewLink: { color: "#7D675A", url: "https://youtu.be/aLfJ-9IhDkM", text: { en: "WATCH THE VIDEO ↗", he: "לצפייה בסרטון ↗" } },
    blocks: [
      { type: "image", src: "img/poster3d_process.jpg", width: "content" }
    ]
  }
];
