import { LuHouse, LuUser, LuFileText, LuBriefcase, LuPhone, LuCode } from 'react-icons/lu';
import { SiHubspot, SiSap } from 'react-icons/si';

const MES = '/img/portfolio/Dashboard/MES.png';
const ThisWeb = '/img/portfolio/Websites/This Website.png';
const KIOSK = '/img/portfolio/Websites/KIOSK.png';
const CCTV = '/img/portfolio/AI/CCTV.png';
const AC = '/img/portfolio/Websites/AssetManagement.png';
const AdmReport = '/img/portfolio/Dashboard/AdmReport.png';
const Airflow = '/img/portfolio/Backend/Airflow.png';
const WasteRoto = '/img/portfolio/Dashboard/Waste.png';
const BaliKamus = '/img/portfolio/Mobile/BaliKamus.jpg';
const ARMoto = '/img/portfolio/Mobile/ARMoto.jpg';
const ICMP = '/img/portfolio/Dashboard/ICMP.png';
const PE = '/img/portfolio/Dashboard/PE.png';
const NodeRed = '/img/portfolio/Backend/NodeRed.png';
const CS = '/img/portfolio/Websites/CS.png';
const PBI = '/img/portfolio/Dashboard/PBI.png';
const SPEED = '/img/portfolio/Dashboard/Speed.png';
const Credit = '/img/portfolio/Websites/CreditEligibility.png';
const Premi = '/img/portfolio/Websites/Insurance.png';
const Vaccine = '/img/portfolio/Websites/Vaccine.png';
const Tiket = '/img/portfolio/AI/Tiket.jpg';
const CCTV2 = '/img/portfolio/AI/CCTV2.png';
const CassetteBeasts = '/img/portfolio/Websites/CassetteBeasts.png';
const N8N = '/img/portfolio/Backend/N8N.png';
const WanShiTong = '/img/portfolio/Backend/WanShiTong.png';
const Sentiment = '/img/portfolio/AI/SentimentAnalysis.png';

const OpenCVIcon = '/img/icons/opencv-icon.svg';
const AirflowIcon = '/img/icons/apacheairflow-icon.svg';
const NodeRedIcon = '/img/icons/nodered-icon.svg';
const PowerBIIcon = '/img/icons/powerbi-icon.svg';
const ScikitLearnIcon = '/img/icons/scikitlearn-icon.svg';
const FastAPIIcon = '/img/icons/fastapi-icon.svg';
const KerasIcon = '/img/icons/keras-icon.svg';
const N8NIcon = '/img/icons/n8n-icon.svg';

export const sections = [
  { id: 'home', label: 'Home', icon: LuHouse },
  { id: 'about', label: 'About', icon: LuUser },
  { id: 'skills', label: 'Skills', icon: LuCode },
  { id: 'resume', label: 'Resume', icon: LuFileText },
  { id: 'portfolio', label: 'Projects', icon: LuBriefcase },
  { id: 'contact', label: 'Contact', icon: LuPhone }
];

export const projects = [
  {
    title: "Order of Wan Shi Tong Discord Bot",
    gallery: [
      { src: '/img/portfolio/slides/wanshitong-site.png', alt: "Order of Wan Shi Tong website" },
      { src: '/img/portfolio/slides/wanshitong-playerstats.png', alt: "Bot reply showing a player's power and resources for the week" },
      { src: '/img/portfolio/slides/wanshitong-invasions.png', alt: "Bot reply ranking invasion damage by player" },
      { src: '/img/portfolio/slides/wanshitong-gathertimer.png', alt: "Bot panel with gatherer and airship timers" },
    ],
    repo: "https://github.com/wanshitongorder/order-of-wanshitong-bot",
    details: "The bot works alongside a desktop app. Alliance officers upload its alliance export and the bot turns it into leaderboards, week-over-week growth and player profiles. It also posts reminders when in-game events start and times resource gatherers. Each Discord server's data is kept separate, so several alliances can share one bot.",
    category: "Bots",
    featured: true,
    link: "https://wanshitongorder.wispbyte.app",
    description: "Discord bot for a fan-made Avatar: Realms Collide alliance tool. Tracks member power, resources and invasion damage across servers, posts event reminders, and reads game screenshots with OCR and AI vision fallback.",
    image: WanShiTong,
    tech: ["Python", "discord.py", "SQLite", "OCR"]
  },
  {
    title: "Cassette Beasts Save Editor",
    gallery: [
      { src: '/img/portfolio/slides/cassette-party.png', alt: "Save editor showing the party tapes" },
      { src: '/img/portfolio/slides/cassette-edit.png', alt: "Editing a tape and its stickers" },
      { src: '/img/portfolio/slides/cassette-stored.png', alt: "Stored tapes with search, filters and sorting" },
    ],
    repo: "https://github.com/niwayandm/cassette-beasts-editor",
    details: "People can load a save file, edit the main character's stored tapes (and partners' too), then download it again. The tape's species, nickname, grade, experience and stickers can all be changed.",
    category: "Web Apps",
    featured: true,
    link: "https://cassette-beasts-editor.vercel.app",
    description: "Unofficial web tool for editing Cassette Beasts save files, inspired by PKHeX. Unpacks and repacks the compressed save format in the browser, and flags edits the game would not normally allow.",
    image: CassetteBeasts,
    tech: ["React", "Vite", "Tailwind CSS"]
  },
  {
    title: "CRM & Data Automation with N8N",
    details: "Built as an Automation Engineer. Together, my HubSpot and n8n workflows save more than 500 hours a week across the company.",
    category: "Automation",
    description: "Collection of automated workflows built with n8n to streamline CRM operations and workflow maintenance.",
    image: N8N,
    tech: ["n8n"]
  },
  {
    title: "Manufacturing Execution System",
    details: "Real-time machine monitoring dashboards like this helped reduce downtime by 15%.",
    category: "Dashboards",
    description: "Real-time dashboard to monitor machine processes and production performance.",
    image: MES,
    tech: ["HTML", "JQuery", "Node-Red"]
  },
  {
    title: "Interactive KIOSK",
    category: "Web Apps",
    description: "Shopfloor web application to assist machine operators with real-time and planning data.",
    image: KIOSK,
    tech: ["HTML", "PHP", "JQuery", "SQL", "Node-Red"]
  },
  {
    title: "Asset Management System",
    category: "Web Apps",
    description: "QR-based web app for real-time asset tracking and inventory control.",
    image: AC,
    tech: ["HTML", "PHP", "Python", "JQuery", "SQL"]
  },
  {
    title: "Production Admin Report",
    category: "Dashboards",
    description: "Daily reporting dashboard for production tracking with Excel export.",
    image: AdmReport,
    tech: ["HTML", "PHP", "JQuery", "SQL"]
  },
  {
    title: "AI Operator Monitoring System",
    category: "AI & ML",
    description: "AI-enhanced system using CCTV to ensure machine operator presence during critical operations.",
    image: CCTV,
    tech: ["HTML", "JQuery", "Python", "Flask", "SQL"]
  },
  {
    title: "Sentiment Analysis of Distance Learning",
    repo: "https://github.com/niwayandm/Sentiment-Analysis-on-Distance-Learning-During-Covid-19-Using-K-Nearest-Neighbor",
    details: "Tweets about distance learning during Covid-19 were collected from February to June 2021 and classified with K-Nearest Neighbor. The best model reached 74.38% accuracy in testing.",
    category: "AI & ML",
    description: "Bachelor final project analysing Twitter discourse with K-Nearest Neighbor, deployed as a Flask web application.",
    image: Sentiment,
    tech: ["Python", "K-Nearest Neighbor", "Twitter API", "Flask"]
  },
  {
    title: "Plant Efficiency Dashboard",
    category: "Dashboards",
    description: "Monthly dashboard for evaluating production efficiency using plant metrics.",
    image: PE,
    tech: ["HTML", "PHP", "JQuery", "SQL"]
  },
  {
    title: "Manufacturing Efficiency Dashboard",
    category: "Dashboards",
    description: "Power BI dashboard tracking output across machines and shifts.",
    image: PBI,
    tech: ["Power BI", "SQL"]
  },
  {
    title: "ARMoto (AR Motorcycle Viewer)",
    category: "Mobile",
    description: "AR mobile app to scan motorcycle posters and display 3D models in real-time.",
    image: ARMoto,
    tech: ["Unity", "Blender"]
  },
  {
    title: "Balikamus (Balinese OCR Translator)",
    repo: "https://github.com/niwayandm/BaliKamus",
    details: "Made for my scientific research assignment at Gunadarma University. The app reads text with Google ML Kit and translates between Balinese and English using a word database stored in SQLite.",
    category: "Mobile",
    description: "OCR-based Android app to translate between Balinese and English, built with Flutter and Google ML Kit.",
    image: BaliKamus,
    tech: ["Flutter", "ML Kit", "Firebase", "SQL"]
  },
  {
    title: "Credit Eligibility Checker",
    category: "AI & ML",
    description: "Machine learning web app to assess borrower eligibility for credit.",
    image: Credit,
    tech: ["HTML", "Python", "SQL"]
  },
  {
    title: "Health Insurance Premi Checker",
    category: "AI & ML",
    description: "Predicts insurance premium based on user input using ML models.",
    image: Premi,
    tech: ["HTML", "Python", "SQL"]
  },
  {
    title: "Vaccine Screening",
    category: "AI & ML",
    description: "AI-powered app to determine COVID-19 vaccine eligibility.",
    image: Vaccine,
    tech: ["HTML", "Python", "SQL"]
  },
  {
    title: "Production Checksheet",
    details: "Replacing paper check sheets with digital ones removed over two hours of manual data entry a day.",
    category: "Web Apps",
    description: "Web system to automate and accelerate production checksheet processes.",
    image: CS,
    tech: ["HTML", "PHP", "JQuery", "SQL"]
  },
  {
    title: "Waste Incentive Dashboard",
    category: "Dashboards",
    description: "Tracks monthly waste vs. targets and incentives for sustainable practices.",
    image: WasteRoto,
    tech: ["HTML", "PHP", "JQuery", "SQL"]
  },
  {
    title: "Inventory Control Dashboard",
    category: "Dashboards",
    description: "Annual material inventory dashboard with interactive filtering and reporting.",
    image: ICMP,
    tech: ["HTML", "PHP", "JQuery", "SQL"]
  },
  {
    title: "Python Backend Automation",
    category: "Automation",
    description: "Task automation backend using Apache Airflow for emails and WhatsApp notifications.",
    image: Airflow,
    tech: ["Python", "Apache Airflow"]
  },
  {
    title: "Node-Red Real-Time Collection",
    category: "Automation",
    description: "Flow-based backend collecting live machine data for dashboards.",
    image: NodeRed,
    tech: ["Node-Red"]
  },
  {
    title: "Portfolio Website",
    repo: "https://github.com/niwayandm/porto-react",
    category: "Web Apps",
    description: "Personal portfolio site built with React to showcase my development and AI projects.",
    image: ThisWeb,
    tech: ["ReactJS"]
  },
  {
    title: "Monthly Speed Dashboard",
    category: "Dashboards",
    description: "Power BI dashboard to analyze speed and output by material type.",
    image: SPEED,
    tech: ["Power BI"]
  },
  {
    title: "Helpdesk Ticket Categorization",
    category: "AI & ML",
    description: "NLP-based IT Support ticketing on Whatsapp that automatically classifies tickets into categories to reduce manual input and improve response efficiency.",
    image: Tiket,
    tech: ["Python", "Scikit-learn", "Logistic Regression", "Node.js"]
  },
  {
    title: "Safety Equipment Detection",
    category: "AI & ML",
    description: "Computer vision system using a custom-trained YOLO model to detect personal protective equipment (PPE) for ISO compliance in manufacturing environments.",
    image: CCTV2,
    tech: ["Python", "YOLO", "OpenCV", "Flask"]
  }
];

export const education = [
  {
    degree: "Bachelor's Degree in Information Technology",
    institution: "Gunadarma University",
    duration: "2017 - 2021",
    notes: "Graduated Cum Laude with a GPA of 3.75 / 4.00. Final project focused on sentiment analysis of online learning discourse on Twitter using K-Nearest Neighbor, deployed via a Flask web application."
  },
  {
    degree: "High School - Science Major",
    institution: "SMAN 4 Bekasi",
    duration: "2014 - 2017",
    notes: "Focused on natural sciences including mathematics, physics, chemistry, and biology, which built the foundation for my analytical and technical skills."
  }
];

export const experience = [
  {
    title: "Automation Engineer",
    company: "Your Comms Group",
    duration: "Jul 2025 – Dec 2026",
    description: "I built automation that takes repetitive work off other teams. My HubSpot and n8n workflows save more than 500 hours a week across the company, and a data-cleaning to dashboard pipeline I built together with the Data Analyst gives my users reliable numbers to work from. I also put LLMs to practical use in several projects. One project classifies support tickets with 90% accuracy, which cut first-response time by 20%. Another project writes personalized sales emails from CRM context, and the other one analyses prospects' websites to suggest relevant products. I also built a deal reviewer that picks up deals with no activity for 7 or more days and looks into what is stalling them."
  },
  {
    title: "Web Application Specialist",
    company: "PT. Supernova Flexible Packaging",
    duration: "Aug 2022 – Jul 2025",
    description: "I built web applications that people on the factory floor and in the office relied on daily. Those included real-time machine monitoring dashboards that helped reduce downtime by 15%, digital check sheets that removed over two hours of manual entry a day, and a QR-based asset management system. I also connected SAP and ERP data to our applications, set up a WhatsApp bot that sends 1,000+ alerts a day, and built AI-powered CCTV monitoring to check operator presence."
  },
  {
    title: "Data Scientist & Full-Stack Developer (Freelance)",
    company: "Various Clients",
    duration: "Oct 2021 – Present",
    description: "I take on data and development projects for clients in manufacturing, finance and healthcare, shaping each one around what they need. That ranges from analysing datasets with over a million records and building predictive models to creating dashboards in Power BI, Tableau and Looker Studio, or adding Dockerized machine learning apps to a client's website."
  },
  {
    title: "Data Analyst Intern – Manufacturing Excellence 4.0",
    company: "PT. Supernova Flexible Packaging",
    duration: "Jan 2022 – Aug 2022",
    description: "This is where I got my start in manufacturing data. I built six Power BI dashboards covering machine speed, output and downtime, cleaned over a million records from multiple sources, and developed a Python model that predicted downtime so mechanics could respond faster. I also helped automate Excel work, raising productivity by up to 30%."
  }
];

export const skillsCategories = {
  languages: [
    { skill: 'Python', devicon: 'devicon-python-plain colored' },
    { skill: 'PHP', devicon: 'devicon-php-plain colored' },
    { skill: 'JavaScript', devicon: 'devicon-javascript-plain colored' },
    { skill: 'SQL', devicon: 'devicon-mysql-plain colored' },
    { skill: 'TypeScript', devicon: 'devicon-typescript-plain colored' },
    { skill: 'Dart', devicon: 'devicon-dart-plain colored' },
    { skill: 'HTML', devicon: 'devicon-html5-plain colored' },
  ],
  tools: [
    { skill: 'MySQL / PostgreSQL / SQL Server', devicon: 'devicon-postgresql-plain colored' },
    { skill: 'React.js', devicon: 'devicon-react-original colored' },
    { skill: 'Node.js', devicon: 'devicon-nodejs-plain colored' },
    { skill: 'CodeIgniter', devicon: 'devicon-codeigniter-plain colored' },
    { skill: 'Flutter', devicon: 'devicon-flutter-plain colored' },
    { skill: 'Flask & FastAPI', customIcon: FastAPIIcon },
    { skill: 'Git', devicon: 'devicon-git-plain colored' },
    { skill: 'N8N', customIcon: N8NIcon },
    { skill: 'Docker', devicon: 'devicon-docker-plain colored' },
    { skill: 'Apache Airflow', customIcon: AirflowIcon },
    { skill: 'Node-RED', customIcon: NodeRedIcon },
    { skill: 'Power BI / Tableau / Looker Studio', customIcon: PowerBIIcon },
    { skill: 'Selenium', devicon: 'devicon-selenium-original colored' },
    { skill: 'Tailwind CSS', devicon: 'devicon-tailwindcss-original colored' },
    { skill: 'HubSpot', icon: SiHubspot, color: '#ff7a59' },
    { skill: 'SAP', icon: SiSap, color: '#0faaff' },
  ],
  machineLearning: {
    tools: [
      { skill: 'TensorFlow', devicon: 'devicon-tensorflow-original colored' },
      { skill: 'Keras', customIcon: KerasIcon },
      { skill: 'Scikit-learn', customIcon: ScikitLearnIcon },
      { skill: 'OpenCV', customIcon: OpenCVIcon },
      { skill: 'ML Kit', devicon: 'devicon-google-plain colored' }
    ],
    techniques: [
      { skill: 'LLMs (Ticket Classification, Email Personalization)' },
      { skill: 'Computer Vision (CNN, YOLO, OCR)' },
      { skill: 'NLP (Sentiment, Ticket Categorization)' },
      { skill: 'Time Series Forecasting (RNN, N-BEATS)' },
      { skill: 'Clustering, Regression, Classification, Segmentation' }
    ]
  }
};

export const contactInfo = [
  {
    icon: 'Mail',
    label: 'Email',
    value: 'dedev524@gmail.com',
    href: 'mailto:dedev524@gmail.com'
  },
  {
    icon: 'Github',
    label: 'GitHub',
    value: 'github.com/niwayandm',
    href: 'https://github.com/niwayandm'
  },
  {
    icon: 'Linkedin',
    label: 'LinkedIn',
    value: 'linkedin.com/in/niwayandm',
    href: 'https://linkedin.com/in/niwayandm'
  }
];
