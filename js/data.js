/* All site content that changes often lives here.
   To add a real lesson video: put the file in assets/video and set `video` on the lesson,
   e.g. { title: "Hand hygiene", video: "assets/video/hand-hygiene.mp4" } */

const SITE = {
  /* true: animations play for everyone, for the demo.
     Set to false at launch, so visitors who turned animations off on their device get a still site. */
  alwaysAnimate: true,
  /* Address that receives application forms. Empty: the form is a preview and sends nothing.
     Add it at hosting, once the academy's email and document storage are connected. */
  applyUrl: "",
  phone: "071 8830 555",
  phoneLink: "tel:+94718830555",
  whatsapp: "94718830555",
  hours: "Monday to Friday, 9:00 am to 5:00 pm"
};

/* Counsellor card on the home page: tap a question to see the academy's answer */
const QUESTIONS = [
  { q: "Can I study while I work?", a: "Yes. Teaching is online and you learn at your own pace, around your job and family." },
  { q: "Which level should I start at?", a: "It depends on what you have finished. Tell us your last exam and your subject, and a counsellor will suggest a level." },
  { q: "Can I get a scholarship?", a: "Scholarships cover up to 100% of tuition for students who qualify. Send your NIC or passport and your results to check." },
  { q: "What do I need to apply?", a: "Your passport or National Identity Card, and your A/L results sheet." }
];

/* Study Abroad menu. Only India has a confirmed university and programme list so far. */
const COUNTRIES = [
  { name: "India", page: "study-in-india.html", image: "assets/img/india.jpg", note: "More than 50 programmes" },
  { name: "Dubai", page: "study-in-dubai.html", image: "assets/img/dubai.jpg", note: "Ask a counsellor" },
  { name: "Canada", page: "study-in-canada.html", image: "assets/img/canada.jpg", note: "Ask a counsellor" },
  { name: "Malaysia", page: "study-in-malaysia.html", image: "assets/img/malaysia.jpg", note: "Ask a counsellor" }
];

const COURSES = [
  {
    id: "nursing",
    page: "nursing-courses.html",
    job: "nurse", tint: "#cfddff", fx: "46%", fy: "8%", /* headline word, page colour, picture focus */
    startAt: [0, 3, 4, 5, 6], /* suggested level after O/L, A/L, diploma, bachelor's, master's */
    name: "Nursing",
    image: "assets/img/nursing.jpg",
    sample: "assets/video/nursing.mp4",
    summary: "From healthcare assistant to registered nurse, specialist and researcher.",
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Entry-level training for healthcare assistants and support workers." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Practical care skills and clinical support for senior care workers, auxiliary nurses and assistant practitioners." },
      { short: "GNM", name: "General Nursing and Midwifery (GNM)", time: "3.5 years", focus: "Bedside nursing, midwifery and community health. Includes an internship." },
      { short: "B.Sc.", name: "B.Sc. Nursing", time: "4 years", focus: "Advanced clinical practice, research, administration and public health." },
      { short: "Post Basic B.Sc.", name: "Post Basic B.Sc. Nursing", time: "2 years", focus: "For diploma holders, such as GNM graduates, who want a full bachelor's degree." },
      { short: "M.Sc.", name: "M.Sc. Nursing", time: "2 years", focus: "Specialise in medical-surgical, psychiatric, pediatric, maternity or community health nursing. You need a nursing bachelor's degree and usually clinical experience." },
      { short: "Ph.D.", name: "Ph.D. in Nursing", time: "3 to 5 years", focus: "Research, evidence-based practice and health policy." }
    ],
    lessons: ["Choosing your nursing qualification", "What a healthcare assistant does", "Bedside nursing basics", "Working in community health", "Moving from GNM to a B.Sc."]
  },
  {
    id: "it",
    page: "information-technology-courses.html",
    job: "developer", tint: "#bdeeda", fx: "42%", fy: "25%", /* headline word, page colour, picture focus */
    startAt: [0, 3, 3, 4, 5], /* suggested level after O/L, A/L, diploma, bachelor's, master's */
    name: "Information technology",
    image: "assets/img/it.jpg",
    sample: "assets/video/it.mp4",
    summary: "Start with computer basics and build towards software, networks, data or security.",
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Computer literacy, hardware assembly, data entry and basic troubleshooting." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Networking, helpdesk support, web design and technician-level programming." },
      { short: "HND", name: "Higher National Diploma in IT / Computing", time: "2 years", focus: "Programming, databases and system administration. Many students use it to enter the final year of a bachelor's degree." },
      { short: "Bachelor's", name: "B.Sc. / B.IT / B.E. / B.Tech", time: "3 to 4 years", focus: "Software engineering, algorithms, networks, cybersecurity and system analysis." },
      { short: "Master's", name: "M.Sc. / M.Tech / MCA", time: "1 to 2 years", focus: "Specialise in AI, data science, cybersecurity, cloud computing or software project management." },
      { short: "Ph.D.", name: "Ph.D. in IT / Computer Science", time: "3 to 5 years", focus: "Advanced research for academic or industrial careers." }
    ],
    lessons: ["Choosing your IT qualification", "Inside a computer", "How networks connect", "Your first web page", "What a database does"]
  },
  {
    id: "business",
    page: "business-management-courses.html",
    job: "manager", tint: "#ffd3bf", fx: "36%", fy: "10%", /* headline word, page colour, picture focus */
    startAt: [0, 3, 3, 4, 5], /* suggested level after O/L, A/L, diploma, bachelor's, master's */
    name: "Business management",
    image: "assets/img/business.jpg",
    sample: "assets/video/business.mp4",
    summary: "Office skills first, then marketing, finance, people and strategy.",
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Business support, office administration and customer service." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Supervision, bookkeeping, basic marketing and team coordination." },
      { short: "HND", name: "Higher National Diploma in Business", time: "2 years", focus: "Marketing, finance, human resources and organisational behaviour. Many students use it to enter the final year of a bachelor's degree." },
      { short: "Bachelor's", name: "B.Sc. / BBA / B.Com", time: "3 to 4 years", focus: "Strategic management, corporate finance, supply chains, entrepreneurship and business law." },
      { short: "Master's", name: "M.Sc. / MBA", time: "1 to 2 years", focus: "Leadership, global strategy, financial management and innovation. Usually needs a bachelor's degree and work experience." },
      { short: "Doctorate", name: "DBA / Ph.D.", time: "3 to 5 years", focus: "Research in strategy, organisations, economic policy or leadership." }
    ],
    lessons: ["Choosing your business qualification", "How an office runs", "Bookkeeping basics", "Marketing for a small business", "Leading a team"]
  },
  {
    id: "childhood",
    page: "early-childhood-education-courses.html",
    job: "teacher", tint: "#ffe48a", fx: "27%", fy: "22%", /* headline word, page colour, picture focus */
    startAt: [0, 3, 3, 4, 5], /* suggested level after O/L, A/L, diploma, bachelor's, master's */
    name: "Early childhood education",
    image: "assets/img/childhood.jpg",
    sample: "assets/video/childhood.mp4",
    summary: "Learn to care for, teach and support children from birth to age 8.",
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Childcare assistance, safety, hygiene, nutrition and play activities." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Child development, play-based learning, classroom safety and behaviour." },
      { short: "HND", name: "Higher National Diploma / Associate Degree", time: "2 years", focus: "Childhood psychology, curriculum planning, inclusive education and observation." },
      { short: "Bachelor's", name: "B.Ed. / B.A. / B.Sc.", time: "3 to 4 years", focus: "Teaching methods, special educational needs, curriculum design and supervised teaching practice." },
      { short: "Master's", name: "M.Ed. / M.A. / M.Sc.", time: "1 to 2 years", focus: "Educational leadership, early childhood policy and curriculum innovation." },
      { short: "Doctorate", name: "Ed.D. / Ph.D.", time: "3 to 5 years", focus: "Research, national policy and the training of educators." }
    ],
    lessons: ["Choosing your teaching qualification", "How young children learn", "Planning a play activity", "A safe classroom", "Working with parents"]
  }
];

/* Adichunchanagiri University programmes, from gk-vector.com/adichunchanagiri-uni (repeats removed) */
const DEGREES = [
  { group: "Engineering (B.E.)", note: "4 years, or 3 years", items: ["Computer Science Engineering", "Electronics & Communication Engineering", "Information Science Engineering", "AI & ML", "Civil Engineering", "Mechanical Engineering", "Robotics & Artificial Intelligence"] },
  { group: "Technology (M.Tech.)", note: "2 years", items: ["Structural Management (Civil)", "Infrastructure Management (Civil)", "VLSI", "CSE", "Artificial Intelligence & Data Science", "Robotics & Artificial Intelligence"] },
  { group: "Pharmacy", note: "2 to 4 years", items: ["B. Pharmacy, 4 years", "B. Pharmacy (lateral entry), 3 years", "D. Pharmacy (diploma), 2 years"] },
  { group: "Pharmacy (M. Pharm)", note: "2 years", items: ["Pharmaceutics", "Regulatory Affairs", "Pharmacology", "Pharmacy Practice", "Pharma Chemistry", "Pharma Analysis", "Pharmacognosy"] },
  { group: "Science and health (B.Sc.)", note: "2 to 4 years", items: ["Nursing, 4 years", "Computer Science, 3 years", "Microbiology, Biochemistry & Biotechnology, 3 years", "Emergency & Trauma Technology, 3 years", "Cardiac Care Technology, 3 years", "Echocardiography, 3 years", "Anaesthesia & Operation Theatre Technology, 3 years", "Medical Laboratory Technology, 3 years", "Medical Imaging Technology, 3 years", "B.Sc. B.Ed, 2 years"] },
  { group: "Science (M.Sc.)", note: "2 years", items: ["Nursing", "Physics", "Chemistry", "Biochemistry", "Biotechnology", "Molecular Biology", "Microbiology", "Computer Science"] },
  { group: "Business (MBA)", note: "2 years", items: ["General MBA", "Marketing", "Human Resource", "Finance", "Health Care & Hospital Administration"] },
  { group: "Commerce, computing and education", note: "2 to 3 years", items: ["Commerce (B.Com), 3 years", "Computer Application (BCA), 3 years", "Business Administration (BBA), 3 years", "Education (B.Ed), 2 years", "B.Com B.Ed, 2 years", "B.A B.Ed, 2 years"] },
  { group: "Doctorate (Ph.D.)", note: "3 years", items: ["Indian nationals", "Foreign nationals"] }
];
