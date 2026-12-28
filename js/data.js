/* All site content that changes often lives here. */

const SITE = {
  /* true: animations play for everyone, for the demo.
     Set to false at launch, so visitors who turned animations off on their device get a still site. */
  alwaysAnimate: true,
  /* true: the site opens in dark mode. false: it opens in white. The sun and moon button switches it for each visitor */
  startsDark: true,
  /* how the logo at the top appears: "draw" (a line of light draws it), "glass" (clear glass with the wave inside) or "both" */
  logo: "3d",
  /* Address that receives application forms. Empty: the form is a preview and sends nothing.
     Add it at hosting, once the academy's email and document storage are connected. */
  applyUrl: "",
  /* what the site says about how the academy's own courses are taught. Change it here only */
  ownCourses: "At our academy in Sri Lanka, we offer University Bridge courses, Hybrid programs in partnership with universities, as well as Certificate, Diploma, and Mini Master's programs.",
  phone: "071 8830 555",
  phoneLink: "tel:+94718830555",
  whatsapp: "94718830555",
  hours: "Monday to Friday, 9:00 am to 5:00 pm"
};

/* Questions on the home page (chat) and the contact page */
const QUESTIONS = [
  { q: "What do I need for a degree abroad?", a: "GCE A/L with 3 passes. No A/L? You can do a bridge course first and then start your degree." },
  { q: "Which level should I start at?", a: "It depends on what you have finished. Tell us your last exam and what you want to study, and a counsellor will suggest a level." },
  { q: "Can I get a scholarship?", a: "Yes, up to 100% tuition fee scholarship. Ask us about conditions." },
  { q: "What do I need to apply?", a: "Your passport or National Identity Card, and your A/L results sheet." }
];

/* The floating icons, in order. Pages with `inside` belong to the Study Abroad icon. A page with `quiet` has no icon, only its name in the footer.
   The message bubble beside an icon shows a picture of its page from assets/pages. Make them again with: node .claude/previews.cjs */
const PAGES = [
  { name: "Home", page: "index.html" },
  { name: "TPK Physical Academy", page: "tpk-academy.html" },
  { name: "Courses", page: "courses.html" },
  { name: "Study Abroad", page: "study-abroad.html" },
  { name: "Country", page: "country.html", inside: true },
  { name: "India", page: "study-in-india.html", inside: true },
  { name: "Dubai", page: "study-in-dubai.html", inside: true },
  { name: "USA", page: "study-in-usa.html", inside: true },
  { name: "Canada", page: "study-in-canada.html", inside: true },
  { name: "Malaysia", page: "study-in-malaysia.html", inside: true },
  { name: "Global Medical Education", page: "global-medical-education.html", quiet: true },
  { name: "IELTS Training", page: "ielts.html", quiet: true },
  { name: "About", page: "about.html" },
  { name: "Staff", page: "staff.html" },
  { name: "Contact", page: "contact.html" },
  { name: "Apply", page: "apply.html" }
];

/* The staircase on the home page, from the bottom step to the top one. */
const STEPS = [
  { short: "Certificate", name: "Certificate", time: "1 to 3 months", focus: "Basic skills to start working or to go on studying." },
  { short: "Diploma", name: "Diploma", time: "6 to 12 months", focus: "Practical training for skilled jobs, and a way into a degree." },
  { short: "B.Sc.", name: "Bachelor's degree", time: "2 to 4 years", focus: "Full university study in one field, from nursing to computing and business." },
  { short: "M.Sc.", name: "Master's degree", time: "1 to 2 years", focus: "Go deeper into one part of your field. You usually need a bachelor's degree first." },
  { short: "Ph.D.", name: "Doctorate", time: "2 to 3 years", focus: "Your own research, for a career in universities, industry or policy." }
];

/* Study Abroad. `at` is where the globe points (longitude, latitude). A country page lists its courses by itself as soon as COURSES has some with that place. */
const COUNTRIES = [
  { name: "India", page: "study-in-india.html" },
  { name: "Dubai", page: "study-in-dubai.html" },
  { name: "USA", page: "study-in-usa.html" },
  { name: "Canada", page: "study-in-canada.html" },
  { name: "Malaysia", page: "study-in-malaysia.html" }
];

/* Every country a student can ask about: the list beside the globe, the world map and the course finder.
   `at` is [longitude, latitude]. A country with `page` has its own page. The others share country.html. Each page shows `zone` (its time, in `city` where a
   country has several), `speak` and `money`. `intake` is the month its main intake usually starts (1 is January), then a second one. `place` is its name in COURSES where that is different. `also` holds other words people type for it in the chat. */
const LANDS = [
  { name: "India", at: [77, 13], intake: [8], page: "study-in-india.html", zone: "Asia/Kolkata", speak: "Hindi, English and many others", money: "Indian rupee" },
  { name: "United Kingdom", at: [-1.5, 52.5], intake: [9, 1], zone: "Europe/London", speak: "English", money: "Pound sterling", also: "uk|britain|england|scotland|wales" },
  { name: "Australia", at: [145, -37.8], intake: [2, 7], zone: "Australia/Melbourne", city: "Melbourne", speak: "English", money: "Australian dollar" },
  { name: "Canada", at: [-79.4, 43.7], intake: [9, 1], page: "study-in-canada.html", zone: "America/Toronto", city: "Toronto", speak: "English and French", money: "Canadian dollar" },
  { name: "United States", place: "USA", at: [-117.8, 33.9], intake: [8, 1], page: "study-in-usa.html", zone: "America/Los_Angeles", city: "California", speak: "English", money: "US dollar" },
  { name: "New Zealand", at: [174.8, -36.9], intake: [2, 7], zone: "Pacific/Auckland", speak: "English and Māori", money: "New Zealand dollar" },
  { name: "Germany", at: [13.4, 52.5], intake: [10, 4], zone: "Europe/Berlin", speak: "German", money: "Euro" },
  { name: "Ireland", at: [-6.3, 53.3], intake: [9, 1], zone: "Europe/Dublin", speak: "English and Irish", money: "Euro" },
  { name: "Finland", at: [24.9, 60.2], intake: [8], zone: "Europe/Helsinki", speak: "Finnish and Swedish", money: "Euro" },
  { name: "Sweden", at: [18.1, 59.3], intake: [9, 1], zone: "Europe/Stockholm", speak: "Swedish", money: "Swedish krona" },
  { name: "Netherlands", at: [4.9, 52.4], intake: [9, 2], zone: "Europe/Amsterdam", speak: "Dutch", money: "Euro", also: "holland" },
  { name: "France", at: [2.4, 48.9], intake: [9], zone: "Europe/Paris", speak: "French", money: "Euro" },
  { name: "Italy", at: [12.5, 41.9], intake: [10], zone: "Europe/Rome", speak: "Italian", money: "Euro" },
  { name: "Austria", at: [16.4, 48.2], intake: [10], zone: "Europe/Vienna", speak: "German", money: "Euro" },
  { name: "Switzerland", at: [8.5, 47.4], intake: [9, 2], zone: "Europe/Zurich", speak: "German, French, Italian and Romansh", money: "Swiss franc" },
  { name: "Cyprus", at: [33.4, 35.2], intake: [9, 1], zone: "Asia/Nicosia", speak: "Greek and Turkish", money: "Euro" },
  { name: "Malaysia", at: [101.7, 3.1], intake: [9, 2], page: "study-in-malaysia.html", zone: "Asia/Kuala_Lumpur", speak: "Malay", money: "Ringgit" },
  { name: "Singapore", at: [103.8, 1.35], intake: [8, 1], zone: "Asia/Singapore", speak: "English, Malay, Mandarin and Tamil", money: "Singapore dollar" },
  { name: "United Arab Emirates (Dubai)", place: "Dubai", at: [55.3, 25.2], intake: [9], page: "study-in-dubai.html", zone: "Asia/Dubai", speak: "Arabic", money: "UAE dirham" },
  { name: "Japan", at: [139.7, 35.7], intake: [4, 10], zone: "Asia/Tokyo", speak: "Japanese", money: "Yen" },
  { name: "South Korea", at: [127, 37.6], intake: [3, 9], zone: "Asia/Seoul", speak: "Korean", money: "Won", also: "korea" }
];

/* The numbers that roll into place on the home page and the Study Abroad page. They count what exists worldwide */
const TOTALS = [
  { number: "150+", what: "countries" },
  { number: "30,000+", what: "universities" },
  { number: "1,24,000+", what: "bachelor's degrees" },
  { number: "1,30,000+", what: "programs in total", note: "Bachelor's, master's, PhD and diplomas" }
];

/* IELTS Training: the points on its page, which also drift behind its panel on the home page. The programs and prices are in ielts.html */
const IELTS = ["In-house IELTS training programs", "Dedicated expert counsellor guidance", "Mock tests and study materials", "Integrated IELTS preparation with admission counselling", "Helps students meet international admission requirements"];

/* Global Medical Education: its page and its panel on the home page. MEDICINE_AT is where each country is on the map (longitude, latitude) */
const MEDICINE = [
  { title: "Medicine Programs", lands: ["Russia", "China", "Philippines", "Georgia", "Ukraine", "Latvia", "Lithuania", "Poland", "Bangladesh"] },
  { title: "Lesser-known destinations", lands: ["Portugal", "Slovenia", "Slovakia", "Estonia", "Bosnia & Herzegovina", "Japan", "Hong Kong", "Malaysia", "Belgium", "Austria"], more: true }
];

const MEDICINE_AT = {
  Russia: [37.6, 55.8], China: [116.4, 39.9], Philippines: [121, 14.6], Georgia: [44.8, 41.7], Ukraine: [30.5, 50.5], Latvia: [24.1, 56.9], Lithuania: [25.3, 54.7], Poland: [21, 52.2], Bangladesh: [90.4, 23.8],
  Portugal: [-9.1, 38.7], Slovenia: [14.5, 46.1], Slovakia: [17.1, 48.1], Estonia: [24.7, 59.4], "Bosnia & Herzegovina": [18.4, 43.9], Japan: [139.7, 35.7], "Hong Kong": [114.2, 22.3], Malaysia: [101.7, 3.1], Belgium: [4.4, 50.8], Austria: [16.4, 48.2]
};

/* The moving rows of university logos on the home page. To take one out, delete its line. A press on a logo opens the university's own website, the third part of the line. A new logo goes in assets/unis: one colour on a transparent background */
const UNIS = [
  ["harvard", "Harvard University", "https://www.harvard.edu/"],
  ["mit", "Massachusetts Institute of Technology", "https://www.mit.edu/"],
  ["stanford", "Stanford University", "https://www.stanford.edu/"],
  ["oxford", "University of Oxford", "https://www.ox.ac.uk/"],
  ["imperial", "Imperial College London", "https://www.imperial.ac.uk/"],
  ["ucl", "University College London", "https://www.ucl.ac.uk/"],
  ["eth", "ETH Zurich", "https://ethz.ch/en.html"],
  ["melbourne", "The University of Melbourne", "https://www.unimelb.edu.au/"],
  ["sydney", "The University of Sydney", "https://www.sydney.edu.au/"],
  ["monash", "Monash University", "https://www.monash.edu/"],
  ["toronto", "University of Toronto", "https://www.utoronto.ca/"],
  ["mcgill", "McGill University", "https://www.mcgill.ca/"],
  ["ubc", "The University of British Columbia", "https://www.ubc.ca/"],
  ["tum", "Technical University of Munich", "https://www.tum.de/en/"],
  ["heidelberg", "Heidelberg University", "https://www.uni-heidelberg.de/en"],
  ["trinity", "Trinity College Dublin", "https://www.tcd.ie/"],
  ["ucd", "University College Dublin", "https://www.ucd.ie/"],
  ["aalto", "Aalto University", "https://www.aalto.fi/en"],
  ["kth", "KTH Royal Institute of Technology", "https://www.kth.se/en"],
  ["delft", "Delft University of Technology", "https://www.tudelft.nl/en/"],
  ["amsterdam", "University of Amsterdam", "https://www.uva.nl/en"],
  ["sorbonne", "Sorbonne University", "https://www.sorbonne-universite.fr/en"],
  ["bologna", "University of Bologna", "https://www.unibo.it/en"],
  ["polimi", "Politecnico di Milano", "https://www.polimi.it/en"],
  ["vienna", "University of Vienna", "https://www.univie.ac.at/en/"],
  ["tokyo", "The University of Tokyo", "https://www.u-tokyo.ac.jp/en/"],
  ["kyoto", "Kyoto University", "https://www.kyoto-u.ac.jp/en"],
  ["seoul", "Seoul National University", "https://en.snu.ac.kr/"],
  ["kaist", "KAIST", "https://www.kaist.ac.kr/en/"],
  ["auckland", "University of Auckland", "https://www.auckland.ac.nz/en.html"],
  ["otago", "University of Otago", "https://www.otago.ac.nz/"],
  ["bristol", "University of Bristol", "https://www.bristol.ac.uk/"],
  ["liverpool", "University of Liverpool", "https://www.liverpool.ac.uk/"],
  ["york", "University of York", "https://www.york.ac.uk/"],
  ["aberdeen", "University of Aberdeen", "https://www.abdn.ac.uk/"],
  ["illinois", "Illinois Tech", "https://www.iit.edu/"]
];

/* Subject areas: the boarding pass on the home page (`job` is the word in its headline), the Courses page and the finder. `match` finds their courses in COURSES by name, `also` holds words people type in the chat */
const AREAS = [
  { name: "Computer Science & Information Technology", job: "developer", inside: "IT, AI, Cybersecurity, Data Science", match: /\bIT\b|Comput|\bAI\b|Artificial|Cyber|Data (Sci|Ana)|Information (Tech|Sci|and Comm)|CSE/ },
  { name: "Business Management & Administration", job: "manager", inside: "BBA, MBA, Commerce", match: /Business|Management|MBA|BBA|Marketing|Commerce|B\.Com|Human Resource/ },
  { name: "Engineering", job: "engineer", inside: "Civil, Mechanical, Electrical and Biomedical Engineering", match: /^B\.E\.|^M\.Tech|Engineering/, also: "electrical|electronic|biomedical" },
  { name: "Nursing, Healthcare & Allied Health", job: "nurse", inside: "Physiotherapy, Medical Science, Public Health", match: /Nurs|Midwif|Pharm|Health|Physio|Medical|Optom|Dialysis|Cardi|Anaesth|Trauma|Biomedical|Clinical|Nutrition/, also: "allied health" },
  { name: "Accounting, Finance & Banking", job: "accountant", match: /Account|Financ/, also: "banking|bank" },
  { name: "Medicine & Dentistry", job: "doctor", inside: "MBBS, BDS", match: /^MBBS|^MD$|^MS$/, also: "bds|dentist|dentistry|dental" },
  { name: "Law", job: "lawyer", inside: "LLB, International Law", match: /\bLaw\b|LLB/, also: "law|llb|lawyer|legal" },
  { name: "Hospitality, Tourism & Event Management", job: "hotelier", match: /Hospitality|Tourism|Hotel/, also: "events?|event management|hospitality" },
  { name: "Education & Early Childhood Teaching", job: "teacher", match: /Educat|B\.Ed|Teacher|Childhood/ },
  { name: "Architecture, Design, Media & Communication", job: "designer", match: /Architect|Design|Media|Professional Communication|Creative|User Experience/, also: "architecture|architect|design|designer|media|journalism|communications?" }
];

/* A book with `brochure: [folder, pages]` opens the real brochure: the pictures 01.webp, 02.webp ... in assets/brochures/<folder>.
   `start` is the page it opens at. A book without a brochure shows its text and its courses. */
/* The bookshelves. One line is one book: `place` says which page's shelf it stands on, and the courses inside are the ones
   whose `university` or `level` has the same name (for "TPK", the subject with that name). */
const BOOKS = [
  { place: "India", name: "Adichunchanagiri University", short: "Adichunchanagiri", brochure: ["adichunchanagiri", 4], where: "B.G. Nagara, Karnataka", about: "A 67-acre campus with eight colleges, from medicine and nursing to engineering. It holds an A+ grade from India's NAAC." },
  { place: "India", name: "University of Bristol, Mumbai", short: "Bristol", brochure: ["bristol", 18], where: "Powai, Mumbai", about: "A British university founded in 1876. You earn a UK degree at its Mumbai Enterprise Campus." },
  { place: "India", name: "University of Liverpool, Bengaluru", short: "Liverpool", brochure: ["liverpool", 16], where: "Whitefield, Bengaluru", about: "A British university founded in 1881, with a campus in India's technology capital." },
  { place: "India", name: "University of York, Mumbai", short: "York", brochure: ["york", 12], where: "Mumbai", about: "A UK degree with links to the York campus and to employers in Mumbai." },
  { place: "India", name: "University of Aberdeen, Mumbai", short: "Aberdeen", brochure: ["aberdeen", 17], where: "Andheri East, Mumbai", about: "A Scottish university. The four-year honours degrees follow the same structure as in the UK." },
  { place: "India", name: "Illinois Tech, Mumbai", short: "Illinois Tech", brochure: ["illinois-tech", 28], where: "Vikhroli, Mumbai", about: "An American university founded in Chicago in 1890. You can apply to spend a term or two on the Chicago campus." },
  { place: "India", name: "Victoria University, Delhi", short: "Victoria", brochure: ["victoria", 15], where: "Sector 21, Gurugram, near Delhi", about: "An Australian university from Melbourne. Its campus near Delhi opened in 2026." },
  { place: "Dubai", name: "Vibe Education", short: "Vibe Education", where: "Dubai", about: "UK Level 4 and Level 5 diplomas, which match the first two years of a bachelor's degree. Take one or two years." },
];

/* Every course, one line each.
     name, time        shown in the list
     place             "TPK", or a country name from COUNTRIES
     university, level optional
     about             optional text shown when the course is opened
   The buttons above the list (TPK Physical Academy, India, Dubai) and the university menu come from these lines by themselves. */
const COURSES = [
  { name: "NVQ Level 2 Certificate in Nursing", place: "TPK", about: "Entry-level training for healthcare assistants and support workers." },
  { name: "NVQ Level 3 / 4 Diploma in Nursing", place: "TPK", about: "Practical care skills and clinical support for senior care workers, auxiliary nurses and assistant practitioners." },
  { name: "General Nursing and Midwifery (GNM)", time: "3.5 years", place: "TPK", about: "Bedside nursing, midwifery and community health. Includes an internship." },
  { name: "B.Sc. Nursing", time: "4 years", place: "TPK", about: "Advanced clinical practice, research, administration and public health." },
  { name: "Post Basic B.Sc. Nursing", time: "2 years", place: "TPK", about: "For diploma holders, such as GNM graduates, who want a full bachelor's degree." },
  { name: "M.Sc. Nursing", time: "2 years", place: "TPK", about: "Specialise in medical-surgical, psychiatric, pediatric, maternity or community health nursing. You need a nursing bachelor's degree and usually clinical experience." },
  { name: "Ph.D. in Nursing", time: "2 to 3 years", place: "TPK", about: "Research, evidence-based practice and health policy." },
  { name: "NVQ Level 2 Certificate in IT", place: "TPK", about: "Computer literacy, hardware assembly, data entry and basic troubleshooting." },
  { name: "NVQ Level 3 / 4 Diploma in IT", place: "TPK", about: "Networking, helpdesk support, web design and technician-level programming." },
  { name: "Higher National Diploma in IT / Computing", time: "2 years", place: "TPK", about: "Programming, databases and system administration. Many students use it to enter the final year of a bachelor's degree." },
  { name: "Bachelor's degree in IT (B.Sc. / B.IT / B.E. / B.Tech)", time: "2 to 4 years", place: "TPK", about: "Software engineering, algorithms, networks, cybersecurity and system analysis." },
  { name: "Master's degree in IT (M.Sc. / M.Tech / MCA)", time: "1 to 2 years", place: "TPK", about: "Specialise in AI, data science, cybersecurity, cloud computing or software project management." },
  { name: "Ph.D. in IT / Computer Science", time: "2 to 3 years", place: "TPK", about: "Advanced research for academic or industrial careers." },
  { name: "NVQ Level 2 Certificate in Business Management", place: "TPK", about: "Business support, office administration and customer service." },
  { name: "NVQ Level 3 / 4 Diploma in Business Management", place: "TPK", about: "Supervision, bookkeeping, basic marketing and team coordination." },
  { name: "Higher National Diploma in Business", time: "2 years", place: "TPK", about: "Marketing, finance, human resources and organisational behaviour. Many students use it to enter the final year of a bachelor's degree." },
  { name: "Bachelor's degree in Business (B.Sc. / BBA / B.Com)", time: "2 to 4 years", place: "TPK", about: "Strategic management, corporate finance, supply chains, entrepreneurship and business law." },
  { name: "Master's degree in Business (M.Sc. / MBA)", time: "1 to 2 years", place: "TPK", about: "Leadership, global strategy, financial management and innovation. Usually needs a bachelor's degree and work experience." },
  { name: "Doctorate in Business (DBA / Ph.D.)", time: "2 to 3 years", place: "TPK", about: "Research in strategy, organisations, economic policy or leadership." },
  { name: "NVQ Level 2 Certificate in Early Childhood Education", place: "TPK", about: "Childcare assistance, safety, hygiene, nutrition and play activities." },
  { name: "NVQ Level 3 / 4 Diploma in Early Childhood Education", place: "TPK", about: "Child development, play-based learning, classroom safety and behaviour." },
  { name: "Higher National Diploma in Early Childhood Education", time: "2 years", place: "TPK", about: "Childhood psychology, curriculum planning, inclusive education and observation." },
  { name: "Bachelor's degree in Early Childhood Education (B.Ed. / B.A. / B.Sc.)", time: "2 to 4 years", place: "TPK", about: "Teaching methods, special educational needs, curriculum design and supervised teaching practice." },
  { name: "Master's degree in Early Childhood Education (M.Ed. / M.A. / M.Sc.)", time: "1 to 2 years", place: "TPK", about: "Educational leadership, early childhood policy and curriculum innovation." },
  { name: "Doctorate in Early Childhood Education (Ed.D. / Ph.D.)", time: "2 to 3 years", place: "TPK", about: "Research, national policy and the training of educators." },
  { name: "B.E. Computer Science Engineering", time: "3 or 4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.E. Electronics & Communication Engineering", time: "3 or 4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.E. Information Science Engineering", time: "3 or 4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.E. AI & ML", time: "3 or 4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.E. Civil Engineering", time: "3 or 4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.E. Mechanical Engineering", time: "3 or 4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.E. Robotics & Artificial Intelligence", time: "3 or 4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Tech. Structural Management (Civil)", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Tech. Infrastructure Management (Civil)", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Tech. VLSI", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Tech. CSE", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Tech. Artificial Intelligence & Data Science", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Tech. Robotics & Artificial Intelligence", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B. Pharmacy", time: "4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B. Pharmacy (lateral entry)", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "D. Pharmacy (diploma)", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Pharm. Pharmaceutics", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Pharm. Regulatory Affairs", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Pharm. Pharmacology", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Pharm. Pharmacy Practice", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Pharm. Pharma Chemistry", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Pharm. Pharma Analysis", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Pharm. Pharmacognosy", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Nursing", time: "4 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Computer Science", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Microbiology, Biochemistry & Biotechnology", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Emergency & Trauma Technology", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Cardiac Care Technology", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Echocardiography", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Anaesthesia & Operation Theatre Technology", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Medical Laboratory Technology", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. Medical Imaging Technology", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Sc. B.Ed", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Nursing", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Physics", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Chemistry", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Biochemistry", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Biotechnology", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Molecular Biology", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Microbiology", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Computer Science", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "General MBA", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "MBA Marketing", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "MBA Human Resource", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "MBA Finance", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "MBA Health Care & Hospital Administration", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "Commerce (B.Com)", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "Computer Application (BCA)", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "Business Administration (BBA)", time: "3 years", place: "India", university: "Adichunchanagiri University" },
  { name: "Education (B.Ed)", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.Com B.Ed", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "B.A B.Ed", time: "2 years", place: "India", university: "Adichunchanagiri University" },
  { name: "Ph.D.", time: "3 years", place: "India", university: "Adichunchanagiri University", about: "Open to Indian and foreign students." },
  { name: "MBBS", place: "India", university: "Adichunchanagiri University" },
  { name: "General Nursing and Midwifery (GNM)", place: "India", university: "Adichunchanagiri University" },
  { name: "Pharm.D.", place: "India", university: "Adichunchanagiri University" },
  { name: "Bachelor of Physiotherapy (BPT)", place: "India", university: "Adichunchanagiri University" },
  { name: "Bachelor of Optometry", place: "India", university: "Adichunchanagiri University" },
  { name: "Bachelor of Dialysis Therapy Technology", place: "India", university: "Adichunchanagiri University" },
  { name: "Bachelor of Clinical Psychology", place: "India", university: "Adichunchanagiri University" },
  { name: "M.Sc. Clinical Psychology", place: "India", university: "Adichunchanagiri University" },
  { name: "MBA Digital Marketing", place: "India", university: "Adichunchanagiri University" },
  { name: "MBA Business Analytics", place: "India", university: "Adichunchanagiri University" },
  { name: "Integrated Teacher Education Programme (ITEP)", place: "India", university: "Adichunchanagiri University" },
  { name: "MD", place: "India", university: "Adichunchanagiri University", about: "In anatomy, physiology, biochemistry, pharmacology, pathology, microbiology, community medicine, forensic medicine, dermatology, pediatrics, general medicine, radio-diagnosis, psychiatry, respiratory medicine or anesthesiology." },
  { name: "MS", place: "India", university: "Adichunchanagiri University", about: "In ophthalmology, ENT, orthopedics, general surgery or obstetrics and gynaecology." },
  { name: "BSc (Hons) Computing Science", time: "3 or 4 years", place: "India", university: "University of Aberdeen, Mumbai" },
  { name: "BSc (Hons) Data Science", time: "3 or 4 years", place: "India", university: "University of Aberdeen, Mumbai" },
  { name: "MA (Hons) Business Management", time: "3 or 4 years", place: "India", university: "University of Aberdeen, Mumbai" },
  { name: "MSc Artificial Intelligence", time: "1 year", place: "India", university: "University of Aberdeen, Mumbai" },
  { name: "MBA", time: "1 year", place: "India", university: "University of Aberdeen, Mumbai" },
  { name: "BSc Data Science", place: "India", university: "University of Bristol, Mumbai" },
  { name: "MSc Finance and Investment", place: "India", university: "University of Bristol, Mumbai" },
  { name: "MSc Financial Technology and Data Science", place: "India", university: "University of Bristol, Mumbai" },
  { name: "BSc Computer Science", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "BSc Biomedical Sciences", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "BSc Computer Science with Software Development", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "BA Business Management", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "BSc Accounting and Finance", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "BSc Game Design", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "MSc Computer Science", time: "1 year", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "MSc Accounting and Finance", time: "1 year", place: "India", university: "University of Liverpool, Bengaluru" },
  { name: "BA (Hons) Business and Management", place: "India", university: "University of York, Mumbai" },
  { name: "BSc (Hons) Computer Science", place: "India", university: "University of York, Mumbai" },
  { name: "BSc (Hons) Computer Science with Artificial Intelligence", place: "India", university: "University of York, Mumbai" },
  { name: "BSc (Hons) Computer Science with Cyber Security", place: "India", university: "University of York, Mumbai" },
  { name: "BA (Hons) Business of the Creative Industries", place: "India", university: "University of York, Mumbai" },
  { name: "MSc Artificial Intelligence", place: "India", university: "University of York, Mumbai" },
  { name: "MSc Management", place: "India", university: "University of York, Mumbai" },
  { name: "MSc Finance", place: "India", university: "University of York, Mumbai" },
  { name: "B.S. Artificial Intelligence", time: "4 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "B.S. Computer Science", time: "4 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "B.S. Computer Science (Artificial Intelligence)", time: "4 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "B.S. Business Administration", time: "4 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "B.S. Business and Information Technology", time: "4 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "M.A.S. Artificial Intelligence", time: "2 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "M.S. Computer Science (Artificial Intelligence)", time: "2 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "M.A.S. Data Science", time: "2 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "MBA", time: "2 years", place: "India", university: "Illinois Tech, Mumbai" },
  { name: "Bachelor of Business", time: "3 years", place: "India", university: "Victoria University, Delhi" },
  { name: "Bachelor of Information Technology", time: "3 years", place: "India", university: "Victoria University, Delhi" },
  { name: "Bachelor of Data Science", time: "3 years", place: "India", university: "Victoria University, Delhi" },
  { name: "Bachelor of Cyber Security", time: "3 years", place: "India", university: "Victoria University, Delhi" },
  { name: "Master of Business Administration (Global)", time: "2 years", place: "India", university: "Victoria University, Delhi" },
  { name: "Master of Applied Information Technology", time: "2 years", place: "India", university: "Victoria University, Delhi" },
  { name: "UK Diploma in Business Management", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Accounting and Business", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Information Technology", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Tourism and Hospitality Management", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Health and Social Care Management", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Education and Training", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Psychology", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
];

/* The TPK Physical Academy page: the big button opens these three categories, and each category opens its courses.
   `pre` goes before the course name in the application form. */
const PROGRAMS = {
  by: "American Institute of Extended Studies",
  groups: [
    { id: "certificates", name: "Certificate Courses", open: "See certificate courses", icon: "certificate", pre: "Certificate course: ",
      about: "Learn one useful skill at a time.", more: "Each course teaches one skill and takes about 2 weeks.", list: [
      "Cybersecurity Basics",
      "Data Analytics for Beginners",
      "Digital Marketing Fundamentals",
      "Emotional Intelligence in the Workplace",
      "Financial Literacy and Budgeting",
      "Introduction to Artificial Intelligence",
      "Introduction to User Experience (UX)",
      "Professional Communication and AI",
      "Project Management Essentials",
      "Remote Work and Team Collaboration Tools",
      "Sustainable Business Practices"] },
    { id: "diplomas", name: "Professional Diplomas", open: "See diplomas", icon: "levels", pre: "Professional Diploma in ",
      about: "Go through one field step by step.", more: "Each diploma has 4 levels with 5 courses in each.", list: [
      "AI Application Development",
      "Accounting",
      "Agribusiness Management",
      "Business Administration",
      "Community Development",
      "Computer Information Systems",
      "Computer Science",
      "Early Childhood Education",
      "Education",
      "Environmental Science",
      "HIV and AIDS Management",
      "Healthcare Administration",
      "Hotel Management",
      "Human Resource Management",
      "Information and Communication Technology",
      "Nutrition and Food Science",
      "Project Management",
      "Psychosocial Support",
      "Public Health",
      "Public Health Management",
      "Strategic Marketing",
      "Tourism and Hospitality Management"] },
    { id: "mini-masters", name: "Mini Master's Programs", open: "See Mini Master's", icon: "cap", pre: "Mini Master's in ",
      about: "Go deeper into the field you work in. This is not a degree.", more: "Each program has 5 advanced courses, for people with at least one year of work experience in the field. It is not a degree.", list: [
      "AI Application Development",
      "Accounting",
      "Agribusiness Management",
      "Business Administration",
      "Community Development",
      "Computer Information Systems",
      "Computer Science",
      "Early Childhood Education",
      "Education",
      "Environmental Science",
      "HIV and AIDS Management",
      "Healthcare Administration",
      "Hotel Management",
      "Human Resource Management",
      "Information and Communication Technology",
      "Nutrition and Food Science",
      "Project Management",
      "Psychosocial Support",
      "Public Health",
      "Public Health Management",
      "Strategic Marketing",
      "Tourism and Hospitality Management"] }
  ]
};
