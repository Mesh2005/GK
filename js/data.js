/* All site content that changes often lives here. */

const SITE = {
  /* true: animations play for everyone, for the demo.
     Set to false at launch, so visitors who turned animations off on their device get a still site. */
  alwaysAnimate: true,
  /* true: the site opens in dark mode. false: it opens in white. The sun and moon button switches it for each visitor */
  startsDark: true,
  /* how the logo at the top appears: "draw" (a line of light draws it), "glass" (clear glass with the wave inside) or "both" */
  logo: "3d",
  /* The web app link of the Google script in the academy's own account. It emails the application form and the
     Study In India form to the academy. Empty: the forms are previews and send nothing. */
  applyUrl: "https://script.google.com/macros/s/AKfycbx_rbYuo1QNBOQ0OVa_pm1aM3gSomxrIQBQfC-XNwZ5dQiYv0racUUOVLgbtMOVXFyENw/exec",
  /* the Study Abroad form: "whatsapp" opens WhatsApp with the details written in, "email" sends them like the other forms */
  abroadBy: "whatsapp",
  /* what the site says about how the academy's own courses are taught. Change it here only */
  ownCourses: "At our academy in Sri Lanka, we offer University Bridge courses, Hybrid programs in partnership with universities, as well as Certificate, Diploma, and Mini Master's programs.",
  phone: "071 8830 555",
  phoneLink: "tel:+94718830555",
  whatsapp: "94718830555",
  /* the pages behind the social media button on the home page */
  facebook: "https://www.facebook.com/share/1L2aHJpvNV/",
  instagram: "https://www.instagram.com/tpk_academy/",
  email: "pacifickalvin@gmail.com",
  youtube: "", /* paste the address of the channel here and its icon appears */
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
  { name: "TPK Academy", page: "tpk-academy.html" },
  { name: "Study in India", page: "study-in-india.html" },
  { name: "Study MBBS", page: "global-medical-education.html" },
  { name: "IELTS Training", page: "ielts.html" },
  { name: "Study Abroad", page: "study-abroad.html" },
  { name: "Country", page: "country.html", inside: true },
  { name: "Dubai", page: "study-in-dubai.html", inside: true },
  { name: "USA", page: "study-in-usa.html", inside: true },
  { name: "Canada", page: "study-in-canada.html", inside: true },
  { name: "Malaysia", page: "study-in-malaysia.html", inside: true },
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

/* IELTS Training: the points that drift behind its panel on the home page. The page itself, with programs and prices, is ielts.html */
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

/* "Top universities by country" on the Study Abroad page. One line is one university: name, city, official website, and some of its degree programs as "name~degree; ...".
   The names of the programs were read on the websites of the universities in December 2026. No fees and no rank here */
const TOP = {
  "United Kingdom": [
    ["University of Cambridge", "Cambridge", "https://www.cam.ac.uk/", "Computer Science~BA (Hons) and MEng;Engineering~BA (Hons) and MEng;Economics~BA (Hons);Medicine~MB and BChir;Law~BA (Hons);Natural Sciences~BA (Hons) and MSci"],
    ["The University of Edinburgh", "Edinburgh", "https://www.ed.ac.uk/", "Computer Science~BSc (Hons);Civil Engineering~MEng (Hons);Business Management~MA (Hons);Biomedical Sciences~BSc (Hons);Computer Science~MSc;Commercial Law~LLM"]
  ],
  "Australia": [
    ["UNSW Sydney", "Sydney", "https://www.unsw.edu.au/", "Computer Science~Bachelor of Science;Engineering (Honours)~Bachelor;Commerce~Bachelor;Medical Studies / Doctor of Medicine~Bachelor and MD;Information Technology~Master;Public Health~Master"],
    ["The University of Sydney", "Sydney", "https://www.sydney.edu.au/", "Advanced Computing~Bachelor;Commerce~Bachelor;Biomedicine and Health~Bachelor;Arts and Laws~Bachelor;Professional Engineering (Software Engineering)~Master;Commerce~Master"]
  ],
  "Canada": [
    ["University of Toronto", "Toronto", "https://www.utoronto.ca/", "Computer Science (honours)~Bachelor;Information~Bachelor;Engineering Science~BASc;Rotman Commerce~BCom;Management~BBA"],
    ["University of British Columbia", "Vancouver", "https://www.ubc.ca/", "Computer Science~Bachelor;Applied Science (Engineering)~Bachelor;Commerce~Bachelor;Medicine~Doctor of Medicine;Law~Juris Doctor;Management~Master"]
  ],
  "United States": [
    ["Harvard University", "Cambridge, Massachusetts", "https://www.harvard.edu/", "Applied Math~B.A.;Biomedical Engineering~B.A.;Chemistry~B.A.;Data Science~Master of Science;Computational Science and Engineering~Master;MS/MBA~Master of Science"],
    ["Stanford University", "Stanford, California", "https://www.stanford.edu/", "Mechanical Engineering~Bachelor;Biomechanical Engineering~Bachelor;Business~MBA;Law~JD;Medicine~MD;Physician Assistant Studies~MS"]
  ],
  "New Zealand": [
    ["University of Auckland", "Auckland", "https://www.auckland.ac.nz/en.html", "Engineering (Honours)~Bachelor;Medicine and Surgery~Bachelor;Commerce~Bachelor;Science~Bachelor;Information Technology~Master;Laws~Master"],
    ["University of Canterbury", "Christchurch", "https://www.canterbury.ac.nz/", "Commerce~Bachelor;Science~Bachelor;Laws~Bachelor;Engineering with Honours~Bachelor;Applied Data Science~Master"]
  ],
  "Germany": [
    ["Technical University of Munich", "Munich", "https://www.tum.de/en/", "Aerospace~B.Sc.;Management and Technology~B.Sc.;Informatics~M.Sc.;Mechanical Engineering~M.Sc.;Biomedical Engineering and Medical Physics~M.Sc.;Mathematics in Data Science~M.Sc."],
    ["Freie Universität Berlin", "Berlin", "https://www.fu-berlin.de/en/", "Data Science~Master of Science;Physics~Master of Science;Mathematics~Master of Science;Chemistry~Master of Science;Global History~Master of Arts"]
  ],
  "Ireland": [
    ["Trinity College Dublin", "Dublin", "https://www.tcd.ie/", "Computer Science, Data Science~M.Sc.;Mechanical Engineering~M.Sc.;Business Administration~M.B.A.;Molecular Medicine~M.Sc.;Laws~LL.M.;Quantum Science and Technology~M.Sc."],
    ["University of Galway", "Galway", "https://www.universityofgalway.ie/", "Business Information Systems~Bachelor of Science;Medicine, Surgery and Obstetrics~MB BCh BAO;Information Systems Management~MSc;Business Analytics~MSc;Health Psychology~MSc"]
  ],
  "Finland": [
    ["University of Helsinki", "Helsinki", "https://www.helsinki.fi/en", "Science~Bachelor's;Data Science~Master's;Computer Science~Master's;Economics~Master's;Translational Medicine~Master's;Life Science Informatics~Master's"],
    ["Aalto University", "Espoo", "https://www.aalto.fi/en", "Computer Science~MSc (Technology);Mechanical Engineering~MSc (Technology);Creative Sustainability~Master's;International Design Business Management~Master's;Urban Studies and Planning~Master's"]
  ],
  "Sweden": [
    ["KTH Royal Institute of Technology", "Stockholm", "https://www.kth.se/en", "Computer Science~MSc;Architecture~MSc;Aerospace Engineering~MSc;Medical Engineering~MSc;Industrial Management~MSc;Applied and Computational Mathematics~MSc"],
    ["Lund University", "Lund", "https://www.lunduniversity.lu.se/", "Finance~Master's;Public Health~Master's;Entrepreneurship and Innovation~Master's;Climate Change and Society~Master's;Fire Safety Engineering~Master's"]
  ],
  "Netherlands": [
    ["Delft University of Technology", "Delft", "https://www.tudelft.nl/en/", "Aerospace Engineering~MSc;Computer Science~MSc;Applied Mathematics~MSc;Robotics~MSc;BioMedical Engineering~MSc;Sustainable Energy Technology~MSc"],
    ["University of Amsterdam", "Amsterdam", "https://www.uva.nl/en", "Artificial Intelligence~Master's;Economics~Master's;Biomedical Sciences~Master's;Business Administration~MSc;Archaeology~Master's;Earth Sciences~Master's"]
  ],
  "France": [
    ["Université PSL", "Paris", "https://www.psl.eu/en/home/", "AI~Bachelor of Science;Environmentally Engaged Engineering~Bachelor;Cognitive Science~Master's;Chemistry~Master's;Analysis and Policy in Economics~Master's;Energy~Master's"],
    ["Institut Polytechnique de Paris", "Palaiseau", "https://www.ip-paris.fr/en", "Computer Science~Master of Science;Economics~Master of Science;Applied Mathematics and Statistics~Master of Science;Physics~Master of Science;Biology and Health~Master of Science;Chemistry~Master of Science"]
  ],
  "Italy": [
    ["Politecnico di Milano", "Milan", "https://www.polimi.it/en", "Computer Science and Engineering~Master of Science;Management Engineering~Master of Science;Space Engineering~Master of Science;Chemical Engineering~Master of Science;Urban Planning and Policy Design~Master of Science"],
    ["University of Padua", "Padova", "https://www.unipd.it/en", "Information Engineering~Bachelor's;Economics, Governance and Decision-Making~Bachelor's;Psychological Science~Bachelor's;Medicine and Surgery, MedTech~Single-cycle master's"]
  ],
  "Austria": [
    ["University of Vienna", "Vienna", "https://www.univie.ac.at/en/", "Computer Science~Master's;Data Science~Master's;Banking and Finance~Master's;Astronomy~Master's;Botany~Master's;Cognition, Behavior and Neurobiology~Master's"],
    ["TU Wien", "Vienna", "https://www.tuwien.at/en/", "Aeronautical Engineering~Master's;Biomedical Engineering~Master's;Business Informatics~Master's;Financial and Actuarial Mathematics~Master's;Green Chemistry~Master's;Technical Physics~Master's"]
  ],
  "Switzerland": [
    ["ETH Zurich", "Zurich", "https://ethz.ch/en.html", "Computer Science~MSc;Mechanical Engineering~MSc;Biomedical Engineering~MSc;Biotechnology~MSc;Energy Science and Technology~MSc;Materials Science and Engineering~MSc"],
    ["EPFL", "Lausanne", "https://www.epfl.ch/en/", "Data Science~Master's;Cyber Security~Master's;Life Sciences Engineering~Master's;Financial Engineering~Master's;Applied Physics~Master's;Molecular and Biological Chemistry~Master's"]
  ],
  "Cyprus": [
    ["University of Nicosia", "Nicosia", "https://www.unic.ac.cy/", "Computer Science~BSc;Data Science~BSc;Nursing~BSc;Law~LLB;Electrical Engineering~MSc;Business Administration~MBA"],
    ["Cyprus University of Technology", "Limassol", "https://www.cut.ac.cy/", "Artificial Intelligence and Data Engineering~MSc;Public Health~MPH;Electronic Science and Technology~MSc;International Shipping Management~MSc;Interaction Design~MSc;Design for Social Innovation~MA"]
  ],
  "Malaysia": [
    ["Universiti Malaya", "Kuala Lumpur", "https://www.um.edu.my/", "Computer Science (AI)~Bachelor;Civil Engineering~Bachelor;Biomedical Engineering~Bachelor;Laws~Bachelor;Business Administration~Master;Public Health~Master"],
    ["Universiti Kebangsaan Malaysia", "Bangi", "https://www.ukm.my/", "Computer Science~Bachelor;Mechanical Engineering~Bachelor;Nursing~Bachelor;Business Administration~Bachelor;Law~Bachelor;Science (Mathematics)~Bachelor"]
  ],
  "Singapore": [
    ["National University of Singapore", "Singapore", "https://www.nus.edu.sg/", "Computer Science~Undergraduate;Business Analytics~Undergraduate;Computer Engineering~Undergraduate;Computing~Master;Digital FinTech~Master of Science"],
    ["Nanyang Technological University", "Singapore", "https://www.ntu.edu.sg/", "Computer Science~Bachelor of Computing;Aerospace Engineering~Bachelor of Engineering;Business~Bachelor;Medicine and Surgery~Bachelor;Mathematical Sciences~Bachelor of Science;Engineering Management~MSc"]
  ],
  "United Arab Emirates (Dubai)": [
    ["Khalifa University", "Abu Dhabi", "https://www.ku.ac.ae/", "Computer Science~Bachelor of Science;Mechanical Engineering~Bachelor of Science;Biomedical Engineering~Bachelor of Science;Applied Mathematics, Statistics, and Data Science~Bachelor of Science;Computer Science~MSc;Public Health~Master"],
    ["American University of Sharjah", "Sharjah", "https://www.aus.edu/", "Computer Science~Bachelor of Science;Mechanical Engineering~Bachelor of Science;Business Administration, Finance~Bachelor of Science;Biology~Bachelor of Science;Machine Learning~Master of Science;Business Administration~Master"]
  ],
  "Japan": [
    ["The University of Tokyo", "Tokyo", "https://www.u-tokyo.ac.jp/en/", "Global Science Course~Bachelor of Science;International Health~Master's;Multidisciplinary Engineering~Master's;Chemistry and Biotechnology~Master's;Economics~Master's;Public Policy~Master"],
    ["Kyoto University", "Kyoto", "https://www.kyoto-u.ac.jp/en/", "Civil Engineering~Bachelor's;Intelligence Science and Technology~Master's;Communications and Computer Engineering~Master's;Management of Civil Infrastructure~Master's;Global Frontier in Life Science~Master's;International MBA~MBA"]
  ],
  "South Korea": [
    ["Seoul National University", "Seoul", "https://en.snu.ac.kr/", "Computer Science and Engineering;Business Administration;Medicine;Law;Data Science;Chemistry"],
    ["KAIST", "Daejeon", "https://www.kaist.ac.kr/en/", "School of Computing;Electrical Engineering;Mechanical Engineering;Mathematical Sciences;Physics;Biological Sciences"]
  ]
};
/* The logos in the boxes of TOP: the file in assets/unis and its width, so that all look the same size. A university without a line here shows only its name */
const TOP_LOGOS = {
  "University of Cambridge": ["cambridge", 13.2],
  "The University of Edinburgh": ["edinburgh", 12.2],
  "UNSW Sydney": ["unsw", 9.3],
  "The University of Sydney": ["sydney", 10.2],
  "University of Toronto": ["toronto", 10.0],
  "University of British Columbia": ["ubc", 13.1],
  "Harvard University": ["harvard", 12.0],
  "Stanford University": ["stanford", 13.1],
  "University of Auckland": ["auckland", 9.6],
  "University of Canterbury": ["canterbury", 13.5],
  "Technical University of Munich": ["tum", 8.3],
  "Freie Universität Berlin": ["fuberlin", 10.4],
  "Trinity College Dublin": ["trinity", 11.6],
  "University of Galway": ["galway", 8.8],
  "University of Helsinki": ["helsinki", 4.6],
  "Aalto University": ["aalto", 5.4],
  "KTH Royal Institute of Technology": ["kth", 4.4],
  "Lund University": ["lund", 4.0],
  "Delft University of Technology": ["delft", 9.6],
  "University of Amsterdam": ["amsterdam", 4.9],
  "Université PSL": ["psl", 8.0],
  "Institut Polytechnique de Paris": ["ipparis", 4.9],
  "Politecnico di Milano": ["polimi", 10.6],
  "University of Padua": ["padua", 10.6],
  "University of Vienna": ["vienna", 11.5],
  "TU Wien": ["tuwien", 4.9],
  "ETH Zurich": ["eth", 13.5],
  "EPFL": ["epfl", 11.1],
  "University of Nicosia": ["nicosia", 4.8],
  "Cyprus University of Technology": ["cut", 9.4],
  "Universiti Malaya": ["um", 10.8],
  "Universiti Kebangsaan Malaysia": ["ukm", 8.8],
  "National University of Singapore": ["nus", 8.9],
  "Nanyang Technological University": ["ntu", 10.0],
  "Khalifa University": ["khalifa", 12.8],
  "American University of Sharjah": ["aus", 13.5],
  "The University of Tokyo": ["tokyo", 12.2],
  "Kyoto University": ["kyoto", 11.8],
  "Seoul National University": ["seoul", 12.1],
  "KAIST": ["kaist", 4.9]
};

/* The organization chart on the Staff page. `people` are the ones in that position: their names in TEAM. A position without people says that its details come soon */
const TEAM = {
  kalaielan: { name: "Radakrishnan Kalaielan", role: "Founder, CEO and Managing Director" },
  wijesinghe: { name: "Chamara Wijesinghe", role: "Managing Director, BSc Agri, MSc" },
  abeysinghe: { name: "Kusala Sanjeewani Abeysinghe", role: "Student counsellor" },
  sankalpana: { name: "G.M. Dilushani Sankalpana", role: "Student counsellor" }
  /* `about: "..."` adds a text about the person. The photo is assets/img/<key>-700.webp */
};
const CHART = {
  top: [{ title: "Founder", people: ["kalaielan"] }, { title: "Director", people: ["wijesinghe"] }],
  parts: [
    { name: "Academic Department", icon: "cap", list: [{ title: "Subject Head / Academic Head" }, { title: "Lecturers / Trainers" }, { title: "Academic Coordinator / Lab Assistant" }] },
    { name: "Admissions & Counseling", icon: "sheet", list: [{ title: "Counseling Head" }, { title: "Team Leader" }, { title: "Student Counselors", people: ["abeysinghe", "sankalpana"] }, { title: "Remote Student Counselors" }] },
    { name: "Administration & Operations", icon: "gear", list: [{ title: "Admin & Finance Manager" }, { title: "Accountant / HR Officer / Legal Officer" }, { title: "Front Desk / Receptionist / IT Support" }, { title: "Office Assistant / Security" }] }
  ]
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
  ["illinois", "Illinois Tech", "https://www.iit.edu/"],
  ["acharya", "Acharya", "https://www.acharya.ac.in/"]
];

/* Subject areas: the boarding pass on the home page (`job` is the word in its headline), the finder. `match` finds their courses in COURSES by name, `also` holds words people type in the chat */
const AREAS = [
  { name: "Computer Science & Information Technology", job: "developer", inside: "IT, AI, Cybersecurity, Data Science", match: /\bIT\b|\b[BM]CA\b|Comput|\bAI\b|Artificial|Cyber|Data (Sci|Ana)|Information (Tech|Sci|and Comm)|CSE/ },
  { name: "Business Management & Administration", job: "manager", inside: "BBA, MBA, Commerce", match: /Business|Management|MBA|BBA|Marketing|Commerce|[BM]\.Com|Human Resource/ },
  { name: "Engineering", job: "engineer", inside: "Civil, Mechanical, Electrical and Biomedical Engineering", match: /^B\.E\.|^M\.Tech|Engineering/, also: "electrical|electronic|biomedical" },
  { name: "Nursing, Healthcare & Allied Health", job: "nurse", inside: "Physiotherapy, Medical Science, Public Health", match: /Nurs|Midwif|Pharm|Health|Physio|Medical|Optom|Dialysis|Cardi|Anaesth|Trauma|Biomedical|Clinical|Nutrition|Respiratory|Occupational|Hospital Adm/, also: "allied health" },
  { name: "Accounting, Finance & Banking", job: "accountant", match: /Account|Financ/, also: "banking|bank" },
  { name: "Medicine & Dentistry", job: "doctor", inside: "MBBS, BDS", match: /^MBBS|^MD$|^MS$/, also: "bds|dentist|dentistry|dental" },
  { name: "Law", job: "lawyer", inside: "LLB, International Law", match: /\bLaw\b|LLB/, also: "law|llb|lawyer|legal" },
  { name: "Hospitality, Tourism & Event Management", job: "hotelier", match: /Hospitality|Tourism|Hotel/, also: "events?|event management|hospitality" },
  { name: "Education & Early Childhood Teaching", job: "teacher", match: /Educat|B\.Ed|Teacher|Childhood/ },
  { name: "Architecture, Design, Media & Communication", job: "designer", match: /Architect|B\.Arch|B\.V\.A|Journalism|Design|Media|Professional Communication|Creative|User Experience/, also: "architecture|architect|design|designer|media|journalism|communications?" }
];

/* A book with `brochure: [folder, pages]` opens the real brochure: the pictures 01.webp, 02.webp ... in assets/brochures/<folder>.
   `start` is the page it opens at. `wide` is for a brochure with wide pages: they are shown one at a time. `count` is the number on the book, in place of the number of its courses in COURSES. `full` is the name in the University list. A book without a brochure shows its text and its courses. */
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
  { place: "India", name: "Acharya University, Bengaluru", full: "Acharya University, Bengaluru, India", short: "Acharya", brochure: ["acharya", 7], wide: true, count: "100+", where: "Soladevanahalli, Bengaluru", about: "Established in 1990, with 11 institutions, more than 100 programs and students of more than 75 nationalities on a campus of over 120 acres. It holds an A+ grade from India's NAAC." },
  { place: "Dubai", name: "Vibe Education", short: "Vibe Education", where: "Dubai", about: "UK Level 4 and Level 5 diplomas, which match the first two years of a bachelor's degree. Take one or two years." },
];

/* Every course, one line each.
     name, time        shown in the list
     place             "TPK", or a country name from COUNTRIES
     university, level optional
     about             optional text shown when the course is opened
   The buttons above the list (TPK Academy, India, Dubai) and the university menu come from these lines by themselves. */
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
  /* Acharya: the names are from its own list, https://www.acharya.ac.in/academic/programmes, December 2026 */
  { name: "B.E. Aeronautical", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Aerospace", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Artificial Intelligence & Machine Learning", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Biotechnology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Civil", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Computer Science & Engineering", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Computer Science (Artificial Intelligence)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Computer Science (Cloud & Full Stack)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Computer Science (Cyber Security)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Computer Science (Data Science)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Electrical & Electronics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Electronics & Communication", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Mechanical", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Mechatronics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.E. Robotics & Artificial Intelligence", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.A. Criminology & Forensic Science, Psychology, Sociology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.A. Psychology, Journalism, English", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Com", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Com (ACCA)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Com (CMA)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Sc. Physics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Sc. Maths", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Sc. Computer Science", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Sc. Computer Science (Data Science)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Sc. Food Technology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BSW", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BCA", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BCA (Cloud Computing)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BCA (Data Science)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BCA (Gen AI)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BBA", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BBA (Aviation)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BBA (Business Analytics)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BBA (Digital Marketing)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BBA (Entrepreneurship)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "BBA (Sports Management)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Pharmacy (B.Pharm)", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Doctor of Pharmacy", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Baccalaureate in Anaesthesia & Operation Theatre Technology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Medical Radiology & Imaging Technology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Medical Laboratory Science", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Optometry", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Dialysis Therapy Technology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Respiratory Technology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor in Hospital Administration", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Occupational Therapy", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Public Health", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Emergency Medical Technologist", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Bachelor of Physiotherapy", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Sc. Nursing", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Arch", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.V.A. Animation & Game Art", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.V.A. Graphic & Communication Design", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.V.A. Interior & Spatial Design", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.V.A. Product Design", place: "India", university: "Acharya University, Bengaluru" },
  { name: "B.Sc. Fashion and Apparel Design", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.A. English", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.A. Journalism & Mass Communication", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Com", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Sc. Physics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Sc. Chemistry", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Sc. Psychology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MSW", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MBA Business Analytics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MBA Entrepreneurship & Startup", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MBA Logistics & Supply Chain", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MBA Finance", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MBA Human Resource", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MBA Marketing", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MCA Cloud & Fullstack", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MCA Cyber Security", place: "India", university: "Acharya University, Bengaluru" },
  { name: "MCA AWS Cloud Operations", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Master in Hospital Administration", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Post Baccalaureate Pharm D", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Pharm. Drug Regulatory Affairs", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Pharm. Pharmaceutical Analysis", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Pharm. Pharmaceutical Chemistry", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Pharm. Pharmaceutics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Pharm. Pharmacology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Pharm. Quality Assurance", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Master of Physiotherapy, Cardio-vascular & Pulmonary Sciences", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Master of Physiotherapy, Community Health", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Master of Physiotherapy, Neurological Sciences", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Master of Physiotherapy, Pediatrics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Master of Physiotherapy, Sports Sciences", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Master of Physiotherapy, Musculo-Skeletal Sciences", place: "India", university: "Acharya University, Bengaluru" },
  { name: "M.Sc. Nursing", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Aeronautical", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Apparel Design and Fabrication Technology", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Architecture Engineering", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Civil", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Computer Science", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Electronics & Communication", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Electrical & Electronics", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Engineering, Mechanical", place: "India", university: "Acharya University, Bengaluru" },
  { name: "Diploma in Pharmacy", place: "India", university: "Acharya University, Bengaluru" },
  { name: "General Nursing & Midwifery", place: "India", university: "Acharya University, Bengaluru" },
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

/* The TPK Academy page: a category in PROGRAMS with a price opens its courses, a course opens its details.
   The photos are in assets/courses and have the name of the course, in small letters with - between the words.
   Certificate courses: `learn` lists the topics. */
const SHORT = [
  { name: "Cybersecurity Basics", about: "Keep your own data, or a small business, safe from everyday attacks.", learn: "Malware, phishing and ransomware | Passwords, two-step sign-in and encryption | Firewalls and antivirus | Safe habits online and data protection law | Project: your own security plan" },
  { name: "Data Analytics for Beginners", about: "Turn a messy table into a clear answer, using tools you already know.", learn: "Collecting and cleaning data | Excel formulas and pivot tables | Charts that explain | Averages, spread and trends | Project: study a set of data and present it" },
  { name: "Digital Marketing Fundamentals", about: "Learn how businesses find and keep customers online. No marketing experience needed.", learn: "How online channels work together | Search, social media and email | Content, and where AI helps | Advertising basics | Reading the results" },
  { name: "Emotional Intelligence in the Workplace", about: "Understand your own feelings and other people’s, and work better together.", learn: "Knowing and managing your emotions | Empathy with colleagues | Talking and listening well | Solving conflicts | Leading a team" },
  { name: "Financial Literacy and Budgeting", about: "Take control of your money, from a monthly budget to long-term plans.", learn: "A budget that works | Income, spending, needs and wants | Handling debt | Saving for goals and emergencies | First steps in investing and retirement" },
  { name: "Introduction to Artificial Intelligence", about: "See what AI is, how it learns and where it is used, without the jargon.", learn: "How machines learn | Neural networks in simple terms | AI in health, finance and shops | Trying AI tools | Using AI responsibly" },
  { name: "Introduction to User Experience (UX)", about: "Design apps and websites that people find easy to use.", learn: "Finding out what users need | Personas and user journeys | Wireframes and prototypes | Testing with real people | Design everyone can use" },
  { name: "Professional Communication and AI", about: "Write and speak clearly at work, and let AI help you safely.", learn: "Clear messages and emails | Updates, requests and deadlines | Feedback and disagreements | Putting mistakes right | Checking what AI writes" },
  { name: "Project Management Essentials", about: "Plan a small project, keep it on time and finish it well.", learn: "Goals and scope | Timelines and Gantt charts | People and budget | Risks | Keeping everyone informed" },
  { name: "Remote Work and Team Collaboration Tools", about: "Work well with a team you do not sit next to.", learn: "Video calls and team chat | Sharing documents | Task boards | A good daily routine | Fixing common technical problems" },
  { name: "Sustainable Business Practices", about: "Run a business that is good for people and the planet, and still earns.", learn: "What sustainability means for a company | Climate, resources and waste | Fair work and ethics | A cleaner supply chain | Planning a sustainable business" }
];
/* The fields of the Professional Diplomas and the Mini Master's. `levels`: the courses of levels 2, 3 and 4 (level 1, FOUNDATION, is the same for all).
   `mini`: the five courses of the Mini Master's, where we have the list. `noMini`: there is no Mini Master's in this field. */
const FOUNDATION = "English Composition | College Algebra | Introduction to Psychology | Introduction to International Politics | Introduction to Computer Science";
const FIELDS = [
  { name: "Accounting", about: "Read and prepare the numbers a business runs on, from the first ledger to cost control and professional ethics.",
    levels: ["Introductory Managerial Accounting | Financial Management | Introduction to Microeconomics | Introduction to Accounting | Introduction to Marketing", "Financial Analysis | Business Intelligence | International Business | Introduction to Macroeconomics | Interpersonal Communication", "Management Information Systems | Accounting | Accountants’ Professional Responsibilities and Ethics | Cost Management | New Venture Design"] },
  { name: "Agribusiness Management", about: "Farming seen as a business: growing, money, markets and the way food reaches the buyer.",
    levels: ["Introduction to Agribusiness Management | Introduction to Agricultural Economics | Financial Management in Agriculture | Introduction to Marketing | Developing Management Skills", "Agricultural Communications | Introduction to Macroeconomics | Customer Relationship Management | Interpersonal Communication | Organizational Behavior", "Supply Chain Management | Exploring Agriscience | International Business Law | Business Psychology | New Venture Design"] },
  { name: "Business Administration", about: "How a company works as a whole, with accounting, marketing, people and strategy in one field.",
    levels: ["Introduction to Business | Introduction to Microeconomics | Introduction to Accounting | Introduction to Marketing | Developing Management Skills", "International Business | Introduction to Macroeconomics | Customer Relationship Management | Interpersonal Communication | Organizational Behavior", "Quantitative Methods | Supply Chain Management | International Business Law | Business Psychology | New Venture Design"], mini: "Strategic Management | Financial Management | Business Ethics | Entrepreneurship and Innovation | Project" },
  { name: "Community Development", about: "Plan and lead projects that improve a neighbourhood, find funding and bring partners together.",
    levels: ["Introduction to Community Development | Communication and Leadership Skills | Planning Health Promotion Programs | The Role of Ethics in Community Development | Successful Partnerships in Community Development", "Seeking Funding for Community Projects | Understanding Diversity and Inclusion | Cities and Urban Life | Community and Problem-Oriented Policing | Interpersonal Communication", "Organizations and Communities | Community Nutrition | Socialization and Support | Community Change | Natural Hazards and Disasters"] },
  { name: "Computer Information Systems", about: "Where technology meets business: databases, networks and the systems a company depends on.",
    levels: ["Foundations of Information Systems | Introduction to Programming | Machine Architecture | Applied Statistics | Data and Information Management", "Structured System Analysis and Design | IT Infrastructure | Data Structures and Algorithms | Modern System Design Foundations | Interpersonal Communication", "Information Technology Project Management | IS Management and Strategy | Information Security Management | Introduction to Networks | Database System Implementation"] },
  { name: "Computer Science", about: "Programming and the ideas behind it, from data structures to software engineering and hardware.",
    levels: ["Object-Oriented Data Structures and Algorithms | Introduction to Programming | Introduction to Discrete Structures | Introduction to Object-Oriented Programming | Machine Architecture", "Principles of Computer Science | Distributed Systems | Computer Fluency | Numerical Analysis | Interpersonal Communication", "Digital Logic and Microcomputer Hardware | Digital Systems Design | Software Engineering | Introduction to Networks | Database System Implementation"] },
  { name: "Early Childhood Education", about: "How young children grow and learn, and how to plan, teach and keep them safe.",
    levels: ["Early Childhood Foundations and the Teaching Profession | Preschool Development | Educational Technology | Curriculum Planning | Assessment of Young Children", "Program Evaluation | Instructional Methodologies | Parent and Family Development | Child Centers and Programs | Interpersonal Communication", "Creative Arts in Early Care and Education | Typical and Atypical Behaviors in Early Childhood | Development of Health, Safety and Nutrition in Young Children | Managing Cultural Diversity | Social Justice for Educators"] },
  { name: "Education", about: "Teach with confidence: lesson planning, classroom management, assessment and school leadership.",
    levels: ["Foundations of Education | Adult Development and Learning Theories | Instructional Strategies | Classroom Management | Introduction to Educational Technology", "Curriculum Development and Design | Assessment and Evaluation in Education | Inclusive Education | Educational Psychology | Contemporary Issues in Education", "Leadership and Management in Education | Policy and Governance in Education | Advanced Instructional Strategies | Research Methods in Education | Professional Development in Education"], noMini: true },
  { name: "Environmental Science", about: "The science of clean air, water and land, and the rules that protect them.",
    levels: ["General Chemistry | Introduction to Epidemiology | Legal and Ethical Environment of Business | Introduction to Microeconomics | Developing Management Skills", "Principles of Environmental Health | Geographic Information Systems | General, Organic, and Biochemistry | Introduction to Macroeconomics | Interpersonal Communication", "Environmental Politics and Policy | Environmental Pollution | Management of Water Quality | Solid and Hazardous Waste Management | Operations Management"] },
  { name: "Healthcare Administration", about: "Run the side of healthcare patients do not see: planning, law, budgets and leadership.",
    levels: ["Introduction to Healthcare Administration | Introduction to Health Information Technology | Economics of Health Care | Current Issues in Health and Community Services | Health and Society", "Health Issues, Health and Healing | Community Health Planning | Health Policy | Introduction to Epidemiology | Interpersonal Communication", "Health Care Law | Introduction to Human Health | Health Care Leadership | Healthcare Decision Making | Improvement, Creativity and Innovation"] },
  { name: "HIV and AIDS Management", about: "Prevention, testing, counselling and care, for people who support patients and communities.",
    levels: ["Introduction to Global Health | HIV Etiology and Epidemiology | Testing and Counseling | Clinical Manifestations and Treatment Options | Healthcare Ethics and Regulatory Issues", "HIV Psychosocial Issues | HIV Transmission Precautions and Infection Control | Professionalism in Health Care | Cultural Diversity in Health and Illness | Interpersonal Communication", "Health Psychology | Health Promotion Programs | Health Information Management | Effective Leadership and Management in Nursing | Infection Control for Health Care Professionals"] },
  { name: "Hotel Management", about: "From the front desk to the restaurant and the budget, learn how a good hotel is run.",
    levels: ["Introduction to Hotel Operations | Technology in the Tourism/Hospitality Industry | Human Resources Management in Service Organizations | Rooms Division Management | Restaurant Management Operations", "Food Culture and Tourism | Hospitality Sales and Marketing | Hotel Front Office Management | International Events | Interpersonal Communication", "Hospitality Leadership and Supervision | Hospitality Analytics and Revenue Management | Hospitality Law | Quality Service Management | Entrepreneurship and Business Management"] },
  { name: "Human Resource Management", about: "Hire, train, pay and keep good people, and handle working relations fairly.",
    levels: ["Introduction to Human Resource Management | Staff Development and Training | Introduction to Microeconomics | Introduction to Marketing | Developing Management Skills", "Staffing and Labor Relations | Compensation and Benefits | Introduction to Macroeconomics | Interpersonal Communication | Organizational Behavior", "Performance Management | Labor Relations and Negotiation | Strategic Human Resources Management | Principles of Finance | International Business Law"] },
  { name: "Information and Communication Technology", about: "Networks, web, programming and security, for people who keep digital systems working.",
    levels: ["Introduction to Architecture of Computer Systems | Introduction to Programming | Introduction to Discrete Structures | Introduction to Object-Oriented Programming | Machine Architecture", "Multimedia Web Development | Computer Communication – Data Communications | Data Structures and Algorithms | Modern System Design Foundations | Interpersonal Communication", "System Modeling in Object-Oriented Design and Analysis | Client Server Systems | Information Security Management | Introduction to Networks | Database System Implementation"] },
  { name: "Nutrition and Food Science", about: "What food is made of, what it does in the body and how it is produced and served.",
    levels: ["General Chemistry | Nutrition and Disease | Introduction to the Biology of Organisms | Introduction to Microbiology | Organic Chemistry I", "Nutrition and Food Service Management | Food and Beverage Biotechnology | Organic Chemistry II | Foundations and Techniques in Biochemistry | Interpersonal Communication", "Nutrition & Health | Introduction to Food Science | Human Nutrition | Macronutrient Metabolism | Human Nutrition: Micronutrients"], mini: "Nutrition Communication for the Consumer | Vitamins and Minerals | Health Coaching Process and Skills | Nutrition and Aging | Project" },
  { name: "Project Management", about: "Take a project from idea to finish, with plans, people, risks and deadlines under control.",
    levels: ["Introduction to Project Management | Project Planning & Scheduling Fundamentals | Project Scope & Requirements Management | Risk & Issue Management | Developing Management Skills", "Project Planning, Monitoring & Tracking Techniques | Agile & Hybrid Project Methodologies | Customer Relationship Management | Interpersonal Communication | Organizational Behavior", "Program & Portfolio Management | Project Governance & Organizational Strategy | Strategic Decision-Making for Project Leaders | Quantitative Methods | Supply Chain Management"], noMini: true },
  { name: "Psychosocial Support", about: "Listen, counsel and support people through hard times, with a base in psychology.",
    levels: ["Introduction to Biopsychology | Lifespan Development | Principles & Methods of Counseling | Abnormal Psychology | Healthcare Ethics and Regulatory Issues", "Psychology of Leadership | Psychology of Death, Dying, & Bereavement | Emotional & Social Intelligence at Work | Engagement, Thriving, & Well-Being in Organizations | Interpersonal Communication", "Diversity & Inclusion in Organizations | Psychology and Technology | Principles of Finance | International Business Law | Business Psychology"], mini: "Group Counseling Techniques | Crisis Intervention and Trauma Counseling | Cognitive Behavioral Therapy (CBT) | Addiction Counseling | Project" },
  { name: "Public Health", about: "Why diseases spread and how whole communities stay healthy.",
    levels: ["Introduction to Public Health | Human Disease and Prevention | Introduction to Environmental Health | Introduction to Epidemiology | Public Health Education and Communication", "Behavioral and Cultural Issues in Healthcare | Public and Global Health | Introduction to Healthcare Management | Ethical and Legal Issues in Healthcare | Interpersonal Communication", "Context of Healthcare Delivery | Energy, Environment, and Public Health | Public Health Toxicology | Climate Change and Public Health | Food Systems and Public Health"], mini: "Health Policy and Advocacy | Public Health Informatics | Public Health Leadership | Global Health Ethics and Human Rights | Project" },
  { name: "Public Health Management", about: "Plan, fund and lead health programs, from disease control to emergencies.",
    levels: ["Introduction to Public Health Management | Health Promotion and Education | Fundamentals of Disease Control | Introduction to Health Information Systems | Global Health Challenges", "Health Program Planning and Evaluation | Environmental and Occupational Health | Financial Management in Public Health | Public Health Policy and Ethics | Interpersonal Communication", "Applied Public Health Research Methods | Health Systems Development and Governance | Emergency and Disaster Management | Public Health Advocacy and Communication | Leadership in Public Health Organizations"], noMini: true },
  { name: "Strategic Marketing", about: "Understand customers, build a brand and choose the right way to reach people.",
    levels: ["Introduction to Business | Principles of Advertising | Introduction to Accounting | Introduction to Marketing | Developing Management Skills", "Marketing Research and Analysis | International Business | Customer Relationship Management | Interpersonal Communication | Organizational Behavior", "Strategic Marketing | Digital Marketing and Analytics | Advertising Media Planning | Brand Management Strategies | Consumer Behavior"] },
  { name: "Tourism and Hospitality Management", about: "Travel, food, events and guest service, and how to manage them well.",
    levels: ["Orientation to the Hospitality Industry | Technology in the Tourism/Hospitality Industry | Hospitality Strategic Marketing | Human Resources Management in Service Organizations | Restaurant Management Operations", "Food Culture and Tourism | International Travel and Tourism | Dynamics of Tourism and Sustainability | Interpersonal Communication | Organizational Behavior", "Catering Management | Travel Writing and Destination Branding | Hospitality Leadership and Supervision | Hospitality Analytics and Revenue Management | Hospitality Law"] }
];
/* `pre` goes before the course name in the application form. `price`: US dollars online and physical, `each`: the same for one course inside the program */
const PROGRAMS = {
  /* the five main courses, which have their own cards beside the first three categories */
  main: [
    { name: "OTHM Level 5 Extended Diploma in Tourism and Hospitality Management", facts: ["Level 5 Extended Diploma", "12 or 24 months", "240 credits"] },
    { name: "PMP (Project Management Professional)", facts: ["35 hours, 5 full days or weekends", "Prepares you for the 2026 PMP exam", "Certificate of completion"] },
    { name: "OTHM Level 5 Extended Diploma in Information Technology", facts: ["Level 5 Extended Diploma", "12 or 24 months", "240 credits"] },
    { name: "FIDIC Contracts (Contract Management)", facts: ["24 to 30 contact hours", "Contract administration and claims", "Certificate of completion"] },
    { name: "OTHM Level 5 Extended Diploma in Business Management", facts: ["Level 5 Extended Diploma", "12 or 24 months", "240 credits"] }
  ],
  groups: [
    { id: "certificates", name: "Certificate Courses", open: "See certificate courses", pre: "Certificate course: ", kind: "Certificate course", list: SHORT, price: [100, 300],
      about: "Learn one useful skill at a time.", more: "Each course teaches one skill and takes about 2 weeks." },
    { id: "diplomas", name: "Professional Diplomas", open: "See diplomas", pre: "Professional Diploma in ", kind: "Professional Diploma", list: FIELDS, price: [1400, 4200], each: [70, 210],
      about: "Go through one field step by step.", more: "Each diploma has 4 levels with 5 courses in each." },
    { id: "mini-masters", name: "Mini Master's Programs", open: "See Mini Master's", pre: "Mini Master's in ", kind: "Mini Master's", list: FIELDS.filter(f => !f.noMini), price: [500, 1500], each: [100, 300],
      about: "Go deeper into the field you work in. This is not a degree.", more: "Each program has 5 advanced courses in one field, for people with at least one year of work experience in it. It is not a degree." },
    /* the five main courses. These two have no page of their own, only the courses in them. Their details are in details-more.js */
    { id: "uk-diplomas", name: "UK Diplomas", pre: "", kind: "UK Diploma", list: [
        { name: "OTHM Level 5 Extended Diploma in Business Management", price: [6050, 12500] },
        { name: "OTHM Level 5 Extended Diploma in Information Technology", price: [4750, 9500] },
        { name: "OTHM Level 5 Extended Diploma in Tourism and Hospitality Management", price: [6050, 9050] } ] },
    { id: "business-and-management", name: "Business and Management", pre: "", kind: "business course", list: [
        { name: "FIDIC Contracts (Contract Management)", price: [1800, 4500] },
        { name: "PMP (Project Management Professional)", price: [1500, 4500] } ] }
  ]
};
/* About all the Mini Master's programs, shown when that category is open */
const MINI_INFO = {
  lead: "A Mini Master's is a short, demanding program for professionals, managers and anyone who wants to go further in their field. You widen what you know, get better at planning and practical work, and show that you keep learning.",
  steps: [["Choose your field", "There are 18 programs in business, marketing, education, health, hospitality, science and technology. Pick the one that fits your work and your goals."], ["Study five advanced courses", "Each course has a clear structure, looks at real use in the workplace, and ends with required assessments."], ["Receive your credential", "Meet all the program requirements and you receive your Mini Master's credential."]],
  facts: [["Who can join", "People with at least one year of work experience in the field, who finished high school or have an equal qualification."], ["What to have ready", "Your highest qualification certificate, your academic transcript, and a valid ID or passport."], ["When you can start", "Online study is open all year."], ["Exams", "The exam series are in March, June, September and December. For online study there is no fixed season."], ["How you are graded", "By official assessments: work during the course, such as quizzes, assignments and presentations, and a final exam or project."], ["What comes with it", "Course materials, learning resources and help with your studies."], ["Practice with real tasks", "Virtual job simulations through The Forage, made by employers. You do them in your own time and practise decisions and tasks from a real workplace."], ["Is it a degree?", "No. It is professional study and does not replace a Bachelor's, Master's or PhD."], ["Coming from a diploma?", "When you finish a Professional Diploma, you can go on to a Mini Master's."]]
};
