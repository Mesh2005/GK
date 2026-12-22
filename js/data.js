/* All site content that changes often lives here.
   To add a real lesson video: put the file in assets/video and change or add a line in LESSONS. */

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

/* Questions on the contact page */
const QUESTIONS = [
  { q: "Can I study while I work?", a: "Yes. Teaching is online and you learn at your own pace, around your job and family." },
  { q: "Which level should I start at?", a: "It depends on what you have finished. Tell us your last exam and what you want to study, and a counsellor will suggest a level." },
  { q: "Can I get a scholarship?", a: "Scholarships cover up to 100% of tuition for students who qualify. Send your NIC or passport and your results to check." },
  { q: "What do I need to apply?", a: "Your passport or National Identity Card, and your A/L results sheet." }
];

/* The side panel, in order. `note` is the line under the preview. A page with `inside` sits under Study Abroad.
   The preview pictures are assets/pages/<page name>.webp (computers) and <page name>-s.webp (phones). */
const PAGES = [
  { name: "Home", page: "index.html", note: "Start here" },
  { name: "Courses", page: "courses.html", note: "Every course in one list" },
  { name: "India", page: "study-in-india.html", inside: true, note: "Adichunchanagiri University" },
  { name: "Dubai", page: "study-in-dubai.html", inside: true, note: "Ask about studying in Dubai" },
  { name: "Canada", page: "study-in-canada.html", inside: true, note: "Ask about studying in Canada" },
  { name: "Malaysia", page: "study-in-malaysia.html", inside: true, note: "Ask about studying in Malaysia" },
  { name: "About", page: "about.html", note: "The academy and its recognitions" },
  { name: "Staff", page: "staff.html", note: "The people who will help you" },
  { name: "Contact", page: "contact.html", note: "Call, message or ask a question" },
  { name: "Apply", page: "apply.html", note: "Apply online in a few minutes" }
];

/* Home page slideshow: the headline word, the picture and which part of it to keep in view */
const SLIDES = [
  { job: "nurse", image: "assets/img/nurse.jpg", focus: "8%" },
  { job: "developer", image: "assets/img/it.jpg", focus: "25%" },
  { job: "manager", image: "assets/img/business.jpg", focus: "10%" },
  { job: "teacher", image: "assets/img/childhood.jpg", focus: "22%" }
];

/* Home page course cards: a name from COURSES, a photo and a 3D object */
const SHOWN = [
  { name: "B.Sc. Nursing", photo: "uniform", object: "nursing" },
  { name: "Higher National Diploma in IT / Computing", photo: "code-desk", object: "it" },
  { name: "Higher National Diploma in Business", photo: "office", object: "business" },
  { name: "NVQ Level 2 Certificate in Early Childhood Education", photo: "draw", object: "childhood" }
];

const LESSONS = [
  { title: "Choosing your nursing qualification", video: "assets/video/nursing.mp4", image: "assets/img/nurse.jpg" },
  { title: "Inside a computer", video: "assets/video/it.mp4", image: "assets/img/it.jpg" },
  { title: "Bookkeeping basics", video: "assets/video/business.mp4", image: "assets/img/business.jpg" },
  { title: "How young children learn", video: "assets/video/childhood.mp4", image: "assets/img/childhood.jpg" }
];

/* Study Abroad. A country page lists its courses by itself as soon as COURSES has some with that place. */
const COUNTRIES = [
  { name: "India", page: "study-in-india.html", image: "assets/img/india.jpg" },
  { name: "Dubai", page: "study-in-dubai.html", image: "assets/img/dubai.jpg" },
  { name: "Canada", page: "study-in-canada.html", image: "assets/img/canada.jpg" },
  { name: "Malaysia", page: "study-in-malaysia.html", image: "assets/img/malaysia.jpg" }
];

/* Every course, one line each, in one list with no categories.
     name, time        shown in the list
     place             "Online", or a country name from COUNTRIES
     university        optional
     category          optional: add it later, e.g. category: "Health"
     about             optional text shown when the course is opened
   Filter buttons for categories appear by themselves once two or more categories are used,
   and a university filter once two or more universities are used. */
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
  { name: "Ph.D.", time: "3 years", place: "India", university: "Adichunchanagiri University", about: "Open to Indian and foreign students." }
];
