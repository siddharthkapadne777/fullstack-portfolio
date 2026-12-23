export const PERSONAL_INFO = {
  name: 'Siddharth Kapadne',
  firstName: 'Siddharth',
  lastName: 'Kapadne',
  tagline: 'Software Engineer | Python | React.js | Full-Stack Development',
  location: 'Pune, Maharashtra, India',
  phone: '+91 98817 14724',
  whatsapp: 'https://wa.me/919881714724',
  email: 'siddharthkapadne5@gmail.com',
  linkedin: 'https://www.linkedin.com/in/siddharth-kapadne-6161ba333',
  github: 'https://github.com/siddharthkapadne777',
  summary:
    'MCA candidate and full-stack developer who builds web applications and data-driven features with Python, Django REST Framework, Flask, React.js and relational databases. Built an AI-powered expense analytics platform using Pandas, Scikit-learn and LLM APIs, and several deployed React applications. Former instructor who trained 1,000+ students, with proven communication, initiative and hackathon experience.',
  languages: ['English', 'Hindi', 'Marathi'],
};

export const IMPACT_STATS = [
  { value: 1000, suffix: '+', label: 'Students Trained', detail: 'Across 50+ batches in C, C++, Python, HTML & CSS' },
  { value: 200, suffix: '+', label: 'Branch Rising Star', detail: 'Top performance award across Disha Computer Institute' },
  { value: 8.91, decimals: 2, suffix: '', label: 'MCA CGPA', detail: 'G. H. Raisoni College (GHRCEM), Pune' },
  { value: 9.28, decimals: 2, suffix: '', label: 'B.Sc. CGPA', detail: 'Graduated with top academic distinction' },
];

// Core skills for the orbiting sphere and the main grid
export const ORBIT_SKILLS = [
  { name: 'Python', icon: '/icons/skills/python.svg', category: 'Languages', accent: '#3776AB' },
  { name: 'React', icon: '/icons/skills/react.svg', category: 'Frontend', accent: '#61DAFB' },
  { name: 'JavaScript', icon: '/icons/skills/javascript.svg', category: 'Languages', accent: '#F7DF1E' },
  { name: 'C', icon: '/icons/skills/c.svg', category: 'Languages', accent: '#A8B9CC' },
  { name: 'C++', icon: '/icons/skills/cpp.svg', category: 'Languages', accent: '#00599C' },
  { name: 'Java', icon: '/icons/skills/java.svg', category: 'Languages', accent: '#ED8B00' },
  { name: 'HTML', icon: '/icons/skills/html.svg', category: 'Frontend', accent: '#E34F26' },
  { name: 'CSS', icon: '/icons/skills/css.svg', category: 'Frontend', accent: '#1572B6' },
  { name: 'Tailwind CSS', icon: '/icons/skills/tailwindcss.svg', category: 'Frontend', accent: '#38BDF8' },
  { name: 'Bootstrap', icon: '/icons/skills/bootstrap.svg', category: 'Frontend', accent: '#7952B3' },
  { name: 'GSAP', icon: '/icons/skills/gsap.svg', category: 'Frontend', accent: '#88CE02' },
  { name: 'Flask', icon: '/icons/skills/flask.svg', category: 'Backend & APIs', accent: '#FFFFFF' },
  { name: 'Git', icon: '/icons/skills/git.svg', category: 'Tools & Core', accent: '#F05032' },
  { name: 'GitHub', icon: '/icons/skills/github.svg', category: 'Tools & Core', accent: '#FFFFFF' },
  { name: 'VS Code', icon: '/icons/skills/vscode.svg', category: 'Tools & Core', accent: '#007ACC' },
  { name: 'DSA', icon: '/icons/skills/dsa.svg', category: 'Tools & Core', accent: '#38BDF8' },
  { name: 'DBMS', icon: '/icons/skills/dbms.svg', category: 'Databases & Cloud', accent: '#60A5FA' },
  { name: 'MySQL', icon: '/icons/skills/mysql.svg', category: 'Databases & Cloud', accent: '#00618A' },
  { name: 'MongoDB', icon: '/icons/skills/mongodb.svg', category: 'Databases & Cloud', accent: '#47A248' },
  { name: 'XAMPP', icon: '/icons/skills/xampp.svg', category: 'Tools & Core', accent: '#FB7A24' },
  { name: 'FileZilla', icon: '/icons/skills/filezilla-brand.svg', category: 'Tools & Core', accent: '#BF0000' },
  { name: 'WordPress', icon: '/icons/skills/wordpress-brand.svg', category: 'Tools & Core', accent: '#58A6CF' },
  { name: 'Supabase', icon: '/icons/skills/supabase.svg', category: 'Databases & Cloud', accent: '#3ECF8E' },
  { name: 'TiDB Cloud', icon: '/icons/skills/tidbcloud.svg', category: 'Databases & Cloud', accent: '#FF3B30' },
  { name: 'Claude AI', icon: '/icons/skills/claude.svg', category: 'Data & AI', accent: '#D97757' },
  { name: 'ChatGPT', icon: '/icons/skills/chatgpt.svg', category: 'Data & AI', accent: '#10A37F' },
  { name: 'Vercel', icon: '/icons/skills/vercel.svg', category: 'Databases & Cloud', accent: '#FFFFFF' },
];

export const RESUME_EXTRA_SKILLS = [
  { name: 'Django REST Framework', category: 'Backend & APIs' },
  { name: 'REST API Integration', category: 'Backend & APIs' },
  { name: 'Axios', category: 'Backend & APIs' },
  { name: 'React Router', category: 'Frontend' },
  { name: 'SQLite', category: 'Databases & Cloud' },
  { name: 'Pandas', category: 'Data & AI' },
  { name: 'NumPy', category: 'Data & AI' },
  { name: 'Scikit-learn', category: 'Data & AI' },
  { name: 'Matplotlib & Seaborn', category: 'Data & AI' },
  { name: 'OpenRouter API', category: 'Data & AI' },
];

export const PROJECTS = [
  {
    id: 'smart-expense-analyzer',
    title: 'Smart Expense Analyzer',
    subtitle: 'AI-Powered UPI Expense Tracker',
    year: '2025',
    featured: true,
    thumbnail: '/images/projects/smart-expense-analyzer.png',
    githubUrl: 'https://github.com/siddharthkapadne777/Smart-Expense-Analyzer',
    techStack: [
      'Python',
      'Django REST Framework',
      'React.js',
      'Tailwind CSS',
      'Pandas',
      'Scikit-learn',
      'OpenRouter API',
      'SQLite',
    ],
    highlights: [
      'Engineered an end-to-end financial analytics platform with Django REST Framework (token authentication) and a React.js frontend, including a Pandas pipeline to parse, normalize and ingest raw UPI bank CSV exports.',
      'Architected a two-tier merchant classification system combining local regex rules with batched OpenRouter LLM inference and a MerchantCategory lookup cache to minimize API latency and token usage.',
      'Integrated Scikit-learn Isolation Forest for spending anomaly detection and Linear Regression for 7-day expenditure forecasting; designed a normalized schema (User, Transaction, UploadedCSV, CategoryBudget) with category budget caps.',
    ],
    metrics: ['Isolation Forest ML', '7-Day Forecast', 'Two-Tier LLM Cache'],
  },
  {
    id: 'apna-mart',
    title: 'Apna Mart',
    subtitle: 'Responsive React E-Commerce Web Application',
    year: '2025',
    featured: true,
    thumbnail: '/images/projects/apna-mart.png',
    liveUrl: 'https://apna-mart-react-project-heb3.vercel.app/',
    techStack: [
      'React.js',
      'React Router',
      'Tailwind CSS',
      'Axios',
      'Fake Store API',
      'localStorage',
    ],
    highlights: [
      'Built a responsive multi-page e-commerce app with product listing, product detail, cart, login, registration and order history pages, fetching product data from a REST API with Axios and error handling.',
      'Implemented cart quantity updates, live totals and a login-protected checkout that generates an order ID, shows a confirmation receipt and saves order history per user.',
    ],
    metrics: ['Multi-Page SPA', 'Protected Checkout', 'Per-User History'],
  },
];

export const EXPERIENCE = [
  {
    role: 'Web Developer',
    company: 'Nivtech Solutions',
    location: 'Pune, Maharashtra',
    period: 'Present',
    current: true,
    points: [
      'Work on real client projects, building web applications tailored to client requirements.',
      'Interact directly with clients to gather specifications, iterate on feedback, and deliver production-ready solutions.',
    ],
  },
  {
    role: 'Computer Instructor',
    company: 'Disha Computer Institute',
    location: 'Pune, Maharashtra',
    period: 'Feb 2023 – Jul 2025',
    current: false,
    points: [
      'Taught C, C++, Python, HTML and CSS to 1,000+ students across 50+ batches with high completion rates.',
      'Organized student coding competitions and delivered technical seminars on AI tools and cybersecurity.',
      'Showed initiative and leadership by managing multiple batches concurrently and communicating with students and institute staff.',
    ],
  },
];

export const ACHIEVEMENTS = [
  {
    title: 'Rising Star Award',
    org: 'Disha Computer Institute',
    detail: '2025 · Recognized for top performance across 200+ branches nationwide.',
    badge: 'Award',
  },
  {
    title: 'Kurukshetra 2.0 HackFest',
    org: 'MIT Arts, Commerce & Science College, Alandi',
    detail: 'Participant · National-level 24-hour hackfest, 11–12 September 2026.',
    badge: 'Hackathon',
    url: 'https://unstop.com/hackathons/kurukshetra-20-hackfest-mit-arts-commerce-science-college-alandi-pune-maharashtra-1726911',
  },
  {
    title: 'Kaveri Hackathon 2.0',
    org: 'Kaveri College of Arts, Science and Commerce, Pune',
    detail: 'Participant · Innovation and prototyping event, 27 February 2026.',
    badge: 'Hackathon',
    url: 'https://kavericollege.org/event/kaveri-hackathon-2-0/',
  },
];

export const EDUCATION = [
  {
    degree: 'Master of Computer Applications (MCA)',
    institution: 'G. H. Raisoni College of Engineering and Management (GHRCEM)',
    location: 'Pune, Maharashtra',
    period: '2025 – 2027',
    cgpa: '8.91',
    scale: '10.0',
  },
  {
    degree: 'Bachelor of Science (B.Sc.)',
    institution: 'B.P. Arts, S.M.A. Science and K.K.C. Commerce College',
    location: 'Chalisgaon, Maharashtra',
    period: '2022 – 2025',
    cgpa: '9.28',
    scale: '10.0',
  },
];
