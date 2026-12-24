/* All site content that changes often lives here. */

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

/* Questions on the home page (chat) and the contact page */
const QUESTIONS = [
  { q: "Can I study while I work?", a: "Yes. Teaching is online and you learn at your own pace, around your job and family." },
  { q: "Which level should I start at?", a: "It depends on what you have finished. Tell us your last exam and what you want to study, and a counsellor will suggest a level." },
  { q: "Can I get a scholarship?", a: "Scholarships cover up to 100% of tuition for students who qualify. Send your NIC or passport and your results to check." },
  { q: "What do I need to apply?", a: "Your passport or National Identity Card, and your A/L results sheet." }
];

/* The floating icons, in order. `note` is the line under the big view. Pages with `inside` share the Study Abroad icon.
   The pictures are assets/pages/<page name>.webp (computers) and <page name>-s.webp (phones). */
const PAGES = [
  { name: "Home", page: "index.html", note: "Start here" },
  { name: "TPK Academy", page: "tpk-academy.html", note: "Our own online courses" },
  { name: "Courses", page: "courses.html", note: "Every course in one list" },
  { name: "India", page: "study-in-india.html", inside: true, note: "Seven universities" },
  { name: "Dubai", page: "study-in-dubai.html", inside: true, note: "UK diplomas at Vibe Education" },
  { name: "USA", page: "study-in-usa.html", inside: true, note: "Study online with an American institute" },
  { name: "Canada", page: "study-in-canada.html", inside: true, note: "Ask about studying in Canada" },
  { name: "Malaysia", page: "study-in-malaysia.html", inside: true, note: "Ask about studying in Malaysia" },
  { name: "About", page: "about.html", note: "The academy and its recognitions" },
  { name: "Staff", page: "staff.html", note: "The people who will help you" },
  { name: "Contact", page: "contact.html", note: "Call, message or ask a question" },
  { name: "Apply", page: "apply.html", note: "Apply online in a few minutes" }
];

/* The four subjects: the photos on the home page, the course finder and the staircase of levels.
     job, tint         the headline word and the colour that goes with it
     fx, fy            the part of the photo to keep in view
     find              the word searched on the Courses page when the photo's button is pressed
     startAt           the suggested step after O/L, A/L, a diploma, a bachelor's and a master's degree */
const SUBJECTS = [
  {
    id: "nursing", job: "nurse", name: "Nursing", tint: "#cfddff", image: "assets/img/nurse.jpg", fx: "46%", fy: "8%", find: "nursing",
    summary: "From healthcare assistant to registered nurse, specialist and researcher.",
    startAt: [0, 3, 4, 5, 6],
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Entry-level training for healthcare assistants and support workers." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Practical care skills and clinical support for senior care workers, auxiliary nurses and assistant practitioners." },
      { short: "GNM", name: "General Nursing and Midwifery (GNM)", time: "3.5 years", focus: "Bedside nursing, midwifery and community health. Includes an internship." },
      { short: "B.Sc.", name: "B.Sc. Nursing", time: "4 years", focus: "Advanced clinical practice, research, administration and public health." },
      { short: "Post Basic B.Sc.", name: "Post Basic B.Sc. Nursing", time: "2 years", focus: "For diploma holders, such as GNM graduates, who want a full bachelor's degree." },
      { short: "M.Sc.", name: "M.Sc. Nursing", time: "2 years", focus: "Specialise in medical-surgical, psychiatric, pediatric, maternity or community health nursing. You need a nursing bachelor's degree and usually clinical experience." },
      { short: "Ph.D.", name: "Ph.D. in Nursing", time: "3 to 5 years", focus: "Research, evidence-based practice and health policy." }
    ]
  },
  {
    id: "it", job: "developer", name: "Information technology", tint: "#bdeeda", image: "assets/img/it.jpg", fx: "42%", fy: "25%", find: "computing",
    summary: "Start with computer basics and build towards software, networks, data or security.",
    startAt: [0, 3, 3, 4, 5],
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Computer literacy, hardware assembly, data entry and basic troubleshooting." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Networking, helpdesk support, web design and technician-level programming." },
      { short: "HND", name: "Higher National Diploma in IT / Computing", time: "2 years", focus: "Programming, databases and system administration. Many students use it to enter the final year of a bachelor's degree." },
      { short: "Bachelor's", name: "B.Sc. / B.IT / B.E. / B.Tech", time: "3 to 4 years", focus: "Software engineering, algorithms, networks, cybersecurity and system analysis." },
      { short: "Master's", name: "M.Sc. / M.Tech / MCA", time: "1 to 2 years", focus: "Specialise in AI, data science, cybersecurity, cloud computing or software project management." },
      { short: "Ph.D.", name: "Ph.D. in IT / Computer Science", time: "3 to 5 years", focus: "Advanced research for academic or industrial careers." }
    ]
  },
  {
    id: "business", job: "manager", name: "Business management", tint: "#ffd3bf", image: "assets/img/business.jpg", fx: "36%", fy: "10%", find: "business",
    summary: "Office skills first, then marketing, finance, people and strategy.",
    startAt: [0, 3, 3, 4, 5],
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Business support, office administration and customer service." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Supervision, bookkeeping, basic marketing and team coordination." },
      { short: "HND", name: "Higher National Diploma in Business", time: "2 years", focus: "Marketing, finance, human resources and organisational behaviour. Many students use it to enter the final year of a bachelor's degree." },
      { short: "Bachelor's", name: "B.Sc. / BBA / B.Com", time: "3 to 4 years", focus: "Strategic management, corporate finance, supply chains, entrepreneurship and business law." },
      { short: "Master's", name: "M.Sc. / MBA", time: "1 to 2 years", focus: "Leadership, global strategy, financial management and innovation. Usually needs a bachelor's degree and work experience." },
      { short: "Doctorate", name: "DBA / Ph.D.", time: "3 to 5 years", focus: "Research in strategy, organisations, economic policy or leadership." }
    ]
  },
  {
    id: "childhood", job: "teacher", name: "Early childhood education", tint: "#ffe48a", image: "assets/img/childhood.jpg", fx: "27%", fy: "22%", find: "childhood",
    summary: "Learn to care for, teach and support children from birth to age 8.",
    startAt: [0, 3, 3, 4, 5],
    levels: [
      { short: "Certificate", name: "NVQ Level 2 / Certificate", focus: "Childcare assistance, safety, hygiene, nutrition and play activities." },
      { short: "Diploma", name: "NVQ Level 3 / Level 4 (Diploma)", focus: "Child development, play-based learning, classroom safety and behaviour." },
      { short: "HND", name: "Higher National Diploma / Associate Degree", time: "2 years", focus: "Childhood psychology, curriculum planning, inclusive education and observation." },
      { short: "Bachelor's", name: "B.Ed. / B.A. / B.Sc.", time: "3 to 4 years", focus: "Teaching methods, special educational needs, curriculum design and supervised teaching practice." },
      { short: "Master's", name: "M.Ed. / M.A. / M.Sc.", time: "1 to 2 years", focus: "Educational leadership, early childhood policy and curriculum innovation." },
      { short: "Doctorate", name: "Ed.D. / Ph.D.", time: "3 to 5 years", focus: "Research, national policy and the training of educators." }
    ]
  }
];

/* Study Abroad. `at` is where the globe points (longitude, latitude). A country page lists its courses by itself as soon as COURSES has some with that place. */
const COUNTRIES = [
  { name: "India", page: "study-in-india.html", image: "assets/img/india.jpg", note: "Seven universities", at: [77, 13] },
  { name: "Dubai", page: "study-in-dubai.html", image: "assets/img/dubai.jpg", note: "UK diplomas", at: [55.3, 25.2] },
  { name: "USA", title: "Study with the USA", page: "study-in-usa.html", image: "assets/img/usa.jpg", note: "Online study", at: [-117.8, 33.9] },
  { name: "Canada", page: "study-in-canada.html", image: "assets/img/canada.jpg", note: "Ask a counsellor", at: [-79.4, 43.7] },
  { name: "Malaysia", page: "study-in-malaysia.html", image: "assets/img/malaysia.jpg", note: "Ask a counsellor", at: [101.7, 3.1] }
];

/* The bookshelves. One line is one book: `place` says which page's shelf it stands on, and the courses inside are the ones
   whose `university` or `level` has the same name (for "Online", the subject with that name). */
const BOOKS = [
  { place: "India", name: "Adichunchanagiri University", short: "Adichunchanagiri", where: "B.G. Nagara, Karnataka", about: "A 67-acre campus with eight colleges, from medicine and nursing to engineering. It holds an A+ grade from India's NAAC." },
  { place: "India", name: "University of Bristol, Mumbai", short: "Bristol", where: "Powai, Mumbai", about: "A British university founded in 1876. You earn a UK degree at its Mumbai Enterprise Campus." },
  { place: "India", name: "University of Liverpool, Bengaluru", short: "Liverpool", where: "Whitefield, Bengaluru", about: "A British university founded in 1881, with a campus in India's technology capital." },
  { place: "India", name: "University of York, Mumbai", short: "York", where: "Mumbai", about: "A UK degree with links to the York campus and to employers in Mumbai." },
  { place: "India", name: "University of Aberdeen, Mumbai", short: "Aberdeen", where: "Andheri East, Mumbai", about: "A Scottish university. The four-year honours degrees follow the same structure as in the UK." },
  { place: "India", name: "Illinois Tech, Mumbai", short: "Illinois Tech", where: "Vikhroli, Mumbai", about: "An American university founded in Chicago in 1890. You can apply to spend a term or two on the Chicago campus." },
  { place: "India", name: "Victoria University, Delhi", short: "Victoria", where: "Sector 21, Gurugram, near Delhi", about: "An Australian university from Melbourne. Its campus near Delhi opened in 2026." },
  { place: "Dubai", name: "Vibe Education", short: "Vibe Education", where: "Dubai", about: "UK Level 4 and Level 5 diplomas, which match the first two years of a bachelor's degree. Take one or two years." },
  { place: "USA", name: "Short certificate", title: "Short certificates", short: "Certificates", where: "About 2 weeks each", about: "One course on one skill. You don't need earlier qualifications to apply." },
  { place: "USA", name: "Professional Diploma", title: "Professional Diplomas", short: "Diplomas", where: "4 levels, 20 courses", about: "Foundation, Diploma, Advanced and Professional, with five courses in each. You pay level by level." },
  { place: "USA", name: "Mini Master's", title: "Mini Master's", short: "Mini Master's", where: "5 advanced courses", about: "For people with at least one year of work experience in the field." },
  { place: "Online", name: "Nursing", short: "Nursing", where: "Certificate to Ph.D.", about: "From healthcare assistant to registered nurse, specialist and researcher." },
  { place: "Online", name: "IT", title: "Information technology", short: "IT", where: "Certificate to Ph.D.", about: "Start with computer basics and build towards software, networks, data or security." },
  { place: "Online", name: "Business", title: "Business management", short: "Business", where: "Certificate to doctorate", about: "Office skills first, then marketing, finance, people and strategy." },
  { place: "Online", name: "Early Childhood", title: "Early childhood education", short: "Childhood", where: "Certificate to doctorate", about: "Learn to care for, teach and support children from birth to age 8." }
];

/* Every course, one line each.
     name, time        shown in the list
     place             "Online", or a country name from COUNTRIES
     university, level optional
     fee               optional, taken from the university's own list
     about             optional text shown when the course is opened
   The buttons above the list (TPK Academy, India, Dubai, USA) and the university menu come from these lines by themselves. */
const COURSES = [
  { name: "NVQ Level 2 Certificate in Nursing", place: "Online", about: "Entry-level training for healthcare assistants and support workers." },
  { name: "NVQ Level 3 / 4 Diploma in Nursing", place: "Online", about: "Practical care skills and clinical support for senior care workers, auxiliary nurses and assistant practitioners." },
  { name: "General Nursing and Midwifery (GNM)", time: "3.5 years", place: "Online", about: "Bedside nursing, midwifery and community health. Includes an internship." },
  { name: "B.Sc. Nursing", time: "4 years", place: "Online", about: "Advanced clinical practice, research, administration and public health." },
  { name: "Post Basic B.Sc. Nursing", time: "2 years", place: "Online", about: "For diploma holders, such as GNM graduates, who want a full bachelor's degree." },
  { name: "M.Sc. Nursing", time: "2 years", place: "Online", about: "Specialise in medical-surgical, psychiatric, pediatric, maternity or community health nursing. You need a nursing bachelor's degree and usually clinical experience." },
  { name: "Ph.D. in Nursing", time: "3 to 5 years", place: "Online", about: "Research, evidence-based practice and health policy." },
  { name: "NVQ Level 2 Certificate in IT", place: "Online", about: "Computer literacy, hardware assembly, data entry and basic troubleshooting." },
  { name: "NVQ Level 3 / 4 Diploma in IT", place: "Online", about: "Networking, helpdesk support, web design and technician-level programming." },
  { name: "Higher National Diploma in IT / Computing", time: "2 years", place: "Online", about: "Programming, databases and system administration. Many students use it to enter the final year of a bachelor's degree." },
  { name: "Bachelor's degree in IT (B.Sc. / B.IT / B.E. / B.Tech)", time: "3 to 4 years", place: "Online", about: "Software engineering, algorithms, networks, cybersecurity and system analysis." },
  { name: "Master's degree in IT (M.Sc. / M.Tech / MCA)", time: "1 to 2 years", place: "Online", about: "Specialise in AI, data science, cybersecurity, cloud computing or software project management." },
  { name: "Ph.D. in IT / Computer Science", time: "3 to 5 years", place: "Online", about: "Advanced research for academic or industrial careers." },
  { name: "NVQ Level 2 Certificate in Business Management", place: "Online", about: "Business support, office administration and customer service." },
  { name: "NVQ Level 3 / 4 Diploma in Business Management", place: "Online", about: "Supervision, bookkeeping, basic marketing and team coordination." },
  { name: "Higher National Diploma in Business", time: "2 years", place: "Online", about: "Marketing, finance, human resources and organisational behaviour. Many students use it to enter the final year of a bachelor's degree." },
  { name: "Bachelor's degree in Business (B.Sc. / BBA / B.Com)", time: "3 to 4 years", place: "Online", about: "Strategic management, corporate finance, supply chains, entrepreneurship and business law." },
  { name: "Master's degree in Business (M.Sc. / MBA)", time: "1 to 2 years", place: "Online", about: "Leadership, global strategy, financial management and innovation. Usually needs a bachelor's degree and work experience." },
  { name: "Doctorate in Business (DBA / Ph.D.)", time: "3 to 5 years", place: "Online", about: "Research in strategy, organisations, economic policy or leadership." },
  { name: "NVQ Level 2 Certificate in Early Childhood Education", place: "Online", about: "Childcare assistance, safety, hygiene, nutrition and play activities." },
  { name: "NVQ Level 3 / 4 Diploma in Early Childhood Education", place: "Online", about: "Child development, play-based learning, classroom safety and behaviour." },
  { name: "Higher National Diploma in Early Childhood Education", time: "2 years", place: "Online", about: "Childhood psychology, curriculum planning, inclusive education and observation." },
  { name: "Bachelor's degree in Early Childhood Education (B.Ed. / B.A. / B.Sc.)", time: "3 to 4 years", place: "Online", about: "Teaching methods, special educational needs, curriculum design and supervised teaching practice." },
  { name: "Master's degree in Early Childhood Education (M.Ed. / M.A. / M.Sc.)", time: "1 to 2 years", place: "Online", about: "Educational leadership, early childhood policy and curriculum innovation." },
  { name: "Doctorate in Early Childhood Education (Ed.D. / Ph.D.)", time: "3 to 5 years", place: "Online", about: "Research, national policy and the training of educators." },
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
  { name: "BSc (Hons) Computing Science", time: "3 or 4 years", place: "India", university: "University of Aberdeen, Mumbai", fee: "INR 11,00,000 a year" },
  { name: "BSc (Hons) Data Science", time: "3 or 4 years", place: "India", university: "University of Aberdeen, Mumbai", fee: "INR 11,00,000 a year" },
  { name: "MA (Hons) Business Management", time: "3 or 4 years", place: "India", university: "University of Aberdeen, Mumbai", fee: "INR 11,00,000 a year" },
  { name: "MSc Artificial Intelligence", time: "1 year", place: "India", university: "University of Aberdeen, Mumbai", fee: "INR 13,20,000 a year" },
  { name: "MBA", time: "1 year", place: "India", university: "University of Aberdeen, Mumbai", fee: "INR 16,50,000 a year" },
  { name: "BSc Data Science", place: "India", university: "University of Bristol, Mumbai", fee: "INR 13,00,000 a year" },
  { name: "MSc Finance and Investment", place: "India", university: "University of Bristol, Mumbai", fee: "INR 20,00,000 a year" },
  { name: "MSc Financial Technology and Data Science", place: "India", university: "University of Bristol, Mumbai", fee: "INR 20,00,000 a year" },
  { name: "BSc Computer Science", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 13,00,000 a year" },
  { name: "BSc Biomedical Sciences", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 13,00,000 a year" },
  { name: "BSc Computer Science with Software Development", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 13,00,000 a year" },
  { name: "BA Business Management", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 13,00,000 a year" },
  { name: "BSc Accounting and Finance", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 13,00,000 a year" },
  { name: "BSc Game Design", time: "3 years", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 13,00,000 a year" },
  { name: "MSc Computer Science", time: "1 year", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 17,00,000 a year" },
  { name: "MSc Accounting and Finance", time: "1 year", place: "India", university: "University of Liverpool, Bengaluru", fee: "INR 17,00,000 a year" },
  { name: "BA (Hons) Business and Management", place: "India", university: "University of York, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "BSc (Hons) Computer Science", place: "India", university: "University of York, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "BSc (Hons) Computer Science with Artificial Intelligence", place: "India", university: "University of York, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "BSc (Hons) Computer Science with Cyber Security", place: "India", university: "University of York, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "BA (Hons) Business of the Creative Industries", place: "India", university: "University of York, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "MSc Artificial Intelligence", place: "India", university: "University of York, Mumbai", fee: "INR 18,50,000 a year" },
  { name: "MSc Management", place: "India", university: "University of York, Mumbai", fee: "INR 17,00,000 a year" },
  { name: "MSc Finance", place: "India", university: "University of York, Mumbai", fee: "INR 18,00,000 a year" },
  { name: "B.S. Artificial Intelligence", time: "4 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "B.S. Computer Science", time: "4 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "B.S. Computer Science (Artificial Intelligence)", time: "4 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 14,00,000 a year" },
  { name: "B.S. Business Administration", time: "4 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 12,00,000 a year" },
  { name: "B.S. Business and Information Technology", time: "4 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 12,00,000 a year" },
  { name: "M.A.S. Artificial Intelligence", time: "2 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 10,00,000 a year" },
  { name: "M.S. Computer Science (Artificial Intelligence)", time: "2 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 10,00,000 a year" },
  { name: "M.A.S. Data Science", time: "2 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 10,00,000 a year" },
  { name: "MBA", time: "2 years", place: "India", university: "Illinois Tech, Mumbai", fee: "INR 12,00,000 a year" },
  { name: "Bachelor of Business", time: "3 years", place: "India", university: "Victoria University, Delhi", fee: "INR 13,20,000 a year" },
  { name: "Bachelor of Information Technology", time: "3 years", place: "India", university: "Victoria University, Delhi", fee: "INR 13,20,000 a year" },
  { name: "Bachelor of Data Science", time: "3 years", place: "India", university: "Victoria University, Delhi", fee: "INR 13,20,000 a year" },
  { name: "Bachelor of Cyber Security", time: "3 years", place: "India", university: "Victoria University, Delhi", fee: "INR 13,20,000 a year" },
  { name: "Master of Business Administration (Global)", time: "2 years", place: "India", university: "Victoria University, Delhi", fee: "INR 16,50,000 a year" },
  { name: "Master of Applied Information Technology", time: "2 years", place: "India", university: "Victoria University, Delhi", fee: "INR 16,50,000 a year" },
  { name: "UK Diploma in Business Management", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Accounting and Business", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Information Technology", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Tourism and Hospitality Management", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Health and Social Care Management", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Education and Training", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "UK Diploma in Psychology", time: "1 or 2 years", place: "Dubai", university: "Vibe Education", level: "UK Level 4 and 5 Diploma" },
  { name: "Cybersecurity Basics", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Data Analytics for Beginners", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Digital Marketing Fundamentals", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Emotional Intelligence in the Workplace", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Financial Literacy and Budgeting", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Introduction to Artificial Intelligence", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Introduction to User Experience (UX)", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Professional Communication and AI", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Project Management Essentials", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Remote Work and Team Collaboration Tools", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Sustainable Business Practices", time: "About 2 weeks", place: "USA", university: "American Institute of Extended Studies", level: "Short certificate", fee: "USD 100" },
  { name: "Professional Diploma in AI Application Development", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Accounting", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Agribusiness Management", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Business Administration", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Community Development", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Computer Information Systems", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Computer Science", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Early Childhood Education", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Education", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Environmental Science", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in HIV and AIDS Management", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Healthcare Administration", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Hotel Management", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Human Resource Management", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Information and Communication Technology", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Nutrition and Food Science", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Project Management", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Psychosocial Support", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Public Health", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Public Health Management", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Strategic Marketing", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Professional Diploma in Tourism and Hospitality Management", time: "4 levels", place: "USA", university: "American Institute of Extended Studies", level: "Professional Diploma", fee: "USD 350 a level" },
  { name: "Mini Master's in AI Application Development", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Accounting", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Agribusiness Management", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Business Administration", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Community Development", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Computer Information Systems", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Computer Science", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Early Childhood Education", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Education", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Environmental Science", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in HIV and AIDS Management", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Healthcare Administration", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Hotel Management", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Human Resource Management", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Information and Communication Technology", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Nutrition and Food Science", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Project Management", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Psychosocial Support", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Public Health", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Public Health Management", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Strategic Marketing", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" },
  { name: "Mini Master's in Tourism and Hospitality Management", time: "5 courses", place: "USA", university: "American Institute of Extended Studies", level: "Mini Master's", fee: "USD 500" }
];
