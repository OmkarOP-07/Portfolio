export const PROFILE = {
  firstName: 'Onkar',
  fullName: 'Onkar Potdar',
  email: 'ompotdar7498@gmail.com',
  github: 'https://github.com/OmkarOP-07',
  linkedin: 'https://www.linkedin.com/in/onkar-potdar-4216332ba/',
  resume: '/resume.pdf',
  timezone: 'Asia/Kolkata',
  heroQuote: {
    before: 'Transforming complex problems into ',
    highlight1: 'practical AI',
    middle: ', and turning ideas into ',
    highlight2: 'working products',
    after: '.',
  },
  aboutBio:
    "I'm Onkar Potdar, an Information Technology undergraduate passionate about Artificial Intelligence, Machine Learning and Full-Stack Development. I enjoy transforming complex problems into practical solutions, with hands-on experience building RAG applications, multi-agent AI workflows and interactive web platforms. I'm constantly exploring new technologies and turning ideas into working products.",
  facts: [
    { label: 'Based in', value: 'Solapur, India' },
    { label: 'Studying', value: 'B.Tech – Information Technology' },
    { label: 'Batch', value: '2027' },
    { label: 'CGPA', value: '9.47' },
    { label: 'Interned at', value: 'Sarvarth' },
    { label: 'Focus', value: 'GenAI · LLMs · RAG · Full-Stack' },
  ],
};

export const DOOR_COUNTERS = [
  {
    position: 'tl',
    target: 3,
    suffix: '',
    caption: 'FEATURED PROJECTS · WEB, AI & RAG',
  },
  {
    position: 'tr',
    target: 3,
    suffix: ' mo',
    caption: 'TEACHING SESSIONS · SARVARTH',
  },
  {
    position: 'bl',
    target: 20,
    suffix: '+',
    caption: 'STUDENTS MENTORED',
  },
  {
    position: 'br',
    target: 4,
    suffix: '×',
    caption: 'PRESENTATION FIRST PRIZES',
  },
];

export const WORK_REEL = [
  {
    id: 'code-play-learn',
    kind: 'Full-stack Web App',
    title: 'Code-Play-Learn',
    description:
      'Gamified learning platform with 20+ coding challenges, OTP verification, points tracking, and interactive code playgrounds.',
    desktopVideo: '/media/code-play-learn-720p.mp4',
    mobileVideo: '/media/code-play-learn-mobile.mp4',
    poster: '/media/code-play-learn-poster.webp',
    url: 'https://play-learn-code.vercel.app/',
  },
  {
    id: 'spinelit',
    kind: 'Medical AI Platform',
    title: 'SpineLIT',
    description:
      'CNN-based lumbar MRI analysis for DDD & Spondylolisthesis with an agentic pipeline and doctor feedback loop.',
    desktopVideo: '/media/spinelit-720p.mp4',
    mobileVideo: '/media/spinelit-mobile.mp4',
    poster: '/media/spinelit-poster.webp',
    url: 'https://spinelit-e64d6.firebaseapp.com/',
  },
  {
    id: 'promotion-predictor',
    kind: 'ML Web Application',
    title: 'Employee Promotion Predictor',
    description:
      'Interactive machine learning predictor evaluating performance metrics, training scores, and promotion probability.',
    desktopVideo: '/media/promotion-predictor-720p.mp4',
    mobileVideo: '/media/promotion-predictor-mobile.mp4',
    poster: '/media/promotion-predictor-poster.webp',
    url: 'https://employee-promotion-predictor.vercel.app/',
  },
  {
    id: 'github-profile',
    kind: 'Open Source & Repositories',
    title: 'GitHub · OmkarOP-07',
    description:
      '46+ public repositories spanning multi-agent RAG systems, full-stack web applications, Flutter, and DSA practice.',
    desktopVideo: '/media/github-profile-720p.mp4',
    mobileVideo: '/media/github-profile-mobile.mp4',
    poster: '/media/github-profile-poster.webp',
    url: 'https://github.com/OmkarOP-07',
  },
];

export const CORE_PROJECTS = [
  {
    id: 'legal-rag',
    kind: 'RAG & Multi-Agent AI',
    name: 'Demystifying Legal Documents',
    hook: 'Privacy-first local LLM agents turning dense contracts into clear risk insights.',
    stack: 'Python · LangChain · LangGraph · ChromaDB · Ollama · React',
    github: 'https://github.com/OmkarOP-07/Demystifying-Legal-Documents',
    urlLabel: 'github.com/OmkarOP-07/Demystifying-Legal-Documents',
    beats: [
      {
        label: '01 — The Problem',
        text: 'Legal documents often contain complex terminology and lengthy clauses that are difficult for ordinary users to understand. Uploading sensitive personal legal documents to public AI platforms also raises privacy concerns.',
      },
      {
        label: '02 — What I Built',
        text: 'Developed a privacy-conscious, multi-agent legal document analysis system using Python, LangChain, LangGraph, ChromaDB and Ollama. Implemented specialized agents for document analysis, clause extraction, risk identification and simplified explanations, supported by a legal knowledge base and RAG pipeline.',
      },
      {
        label: '03 — The Result',
        text: 'Built a local LLM-powered workflow that processes legal documents and generates contextual explanations and risk insights. Optimized the multi-agent workflow from three separate Ollama calls to a single call, reducing execution time by approximately 3×. Achieved 63/63 passing tests in Phase 7.',
      },
    ],
  },
  {
    id: 'code-play-learn',
    kind: 'Full-Stack EdTech',
    name: 'Code-Play-Learn',
    hook: 'Interactive coding challenges, quizzes, and gamified progress in one workspace.',
    stack: 'React · Node.js · Express.js · MongoDB · Tailwind CSS · Dialogflow',
    github: 'https://github.com/OmkarOP-07/Play-Learn-Code',
    liveUrl: 'https://play-learn-code.vercel.app/',
    urlLabel: 'play-learn-code.vercel.app',
    beats: [
      {
        label: '01 — The Problem',
        text: 'Learning programming requires consistent practice, but beginners often struggle to find engaging platforms that combine coding exercises, quizzes and interactive learning in one place.',
      },
      {
        label: '02 — What I Built',
        text: 'Developed a full-stack interactive learning platform using React, Node.js, Express.js and MongoDB. Implemented user registration, login, OTP-based email verification, protected profiles, points management and interactive coding challenges and quizzes.',
      },
      {
        label: '03 — The Result',
        text: 'Built a functional learning platform featuring 20+ coding challenges and quizzes, user authentication and a points-based learning experience. Tested backend REST APIs using Postman.',
      },
    ],
  },
  {
    id: 'spinelit',
    kind: 'Medical Imaging AI',
    name: 'SpineLIT',
    hook: 'CNN lumbar spine classification paired with a human-in-the-loop doctor feedback cycle.',
    stack: 'Python · CNN · Deep Learning · React.js · Firebase',
    github: 'https://github.com/OmkarOP-07/-SpineLIT',
    liveUrl: 'https://spinelit-e64d6.firebaseapp.com/',
    urlLabel: 'spinelit-e64d6.firebaseapp.com',
    beats: [
      {
        label: '01 — The Problem',
        text: 'Identifying lumbar spine conditions from medical images requires careful analysis. Existing automated approaches can lack an effective mechanism for incorporating doctor feedback to improve the usefulness of their predictions.',
      },
      {
        label: '02 — What I Built',
        text: 'Developed a CNN-based medical image classification system focused on Lumbar Degenerative Disc Disease (DDD) and Spondylolisthesis. Incorporated a doctor feedback loop to allow medical professionals to provide feedback on model predictions.',
      },
      {
        label: '03 — The Result',
        text: 'Built an AI-assisted spinal condition classification workflow with a doctor feedback mechanism, addressing the gap between automated predictions and clinical review. The system emphasizes incorporating expert feedback rather than relying solely on model predictions.',
      },
    ],
  },
];

export const SKILLS_GROUPS = [
  {
    family: 'black',
    label: 'Programming Languages',
    items: ['C++', 'Python', 'Java', 'JavaScript', 'SQL'],
  },
  {
    family: 'blue',
    label: 'Frameworks, AI & Development',
    items: [
      'React.js',
      'Node.js',
      'Express.js',
      'Flutter',
      'FastAPI',
      'LangChain',
      'LangGraph',
      'ChromaDB',
      'Ollama',
      'RAG',
      'Multi-Agent AI',
      'LLMs',
      'CNN',
      'Dialogflow',
      'Tailwind CSS',
      'Firebase',
      'MongoDB',
    ],
  },
  {
    family: 'white',
    label: 'Tools, Cloud & Technologies',
    items: [
      'Git',
      'GitHub',
      'Postman',
      'Docker',
      'Redis',
      'AWS Academy',
      'Oracle Cloud',
      'PyMuPDF',
      'Tesseract OCR',
      'Google Maps API',
      'NASA POWER API',
    ],
  },
];

export const JOURNEY_MILESTONES = [
  {
    year: 2021,
    dialYear: 2021,
    period: '2021 – 2024',
    title: 'Diploma – Electronics & Telecommunication',
    place: 'SPM Polytechnic Kumathe, Solapur',
    description: 'Completed diploma with 91.59%.',
    progress: 0,
  },
  {
    year: 2024,
    dialYear: 2024,
    period: '2024 – 2027',
    title: 'B.Tech – Information Technology',
    place: 'Walchand Institute of Technology, Solapur',
    description: 'Pursuing undergraduate studies in Information Technology.',
    progress: 0.5,
  },
  {
    year: 2025,
    dialYear: 2025,
    period: 'State-Level Competitions',
    title: 'Technical Paper Presentation Achievements',
    place: 'Maharashtra State Competitions',
    description: 'Four state-level technical paper-presentation wins.',
    progress: 4 / 6,
  },
  {
    year: 2026,
    dialYear: 2026,
    period: 'April – July 2026',
    title: 'Teaching Intern',
    place: 'Sarvarth',
    description:
      'Trained 20 students across 25+ sessions covering JavaScript, API development and web application development using AI.',
    progress: 5 / 6,
  },
  {
    year: 2026,
    dialYear: 2026.55,
    period: '2026 · Independent Engineering',
    title: 'AI / GenAI Development',
    place: 'Demystifying Legal Documents',
    description:
      'Developed a privacy-conscious legal document analysis system using RAG, LangGraph, ChromaDB and Ollama.',
    progress: 5.55 / 6,
  },
  {
    year: 2027,
    dialYear: 2027,
    period: '2027 and beyond',
    title: "What's Next · Aspiring AI Engineer",
    place: 'Production AI & Agentic Systems',
    description:
      'Building production-ready AI systems and exploring advanced agentic AI architectures.',
    progress: 1.0,
  },
];

export const ACHIEVEMENTS = [
  {
    display: '4',
    numeric: 4,
    decimals: 0,
    suffix: '',
    caption: 'State-level Wins',
    sub: 'Technical Paper Presentations.',
  },
  {
    display: '200+',
    numeric: 200,
    decimals: 0,
    suffix: '+',
    caption: 'DSA Problems Solved',
    sub: 'Striver Sheet practice.',
  },
  {
    display: '25+',
    numeric: 25,
    decimals: 0,
    suffix: '+',
    caption: 'Teaching Sessions',
    sub: 'JavaScript, APIs and Web Development.',
  },
  {
    display: '9.46',
    numeric: 9.46,
    decimals: 2,
    suffix: '',
    caption: 'Academic GPA',
    sub: 'B.Tech Information Technology · Walchand Institute of Technology.',
  },
  {
    display: '91.59%',
    numeric: 91.59,
    decimals: 2,
    suffix: '%',
    caption: 'Diploma Score',
    sub: 'Electronics & Telecommunication.',
  },
  {
    display: '63/63',
    numeric: 63,
    decimals: 0,
    suffix: '/63',
    caption: 'Tests Passed',
    sub: 'Demystifying Legal Documents – Phase 7.',
  },
];

export const CERTIFICATIONS = [
  {
    name: 'Oracle Cloud Infrastructure 2025 Certified AI Foundations',
    issuer: 'Oracle',
  },
  {
    name: 'AWS Academy Graduate',
    issuer: 'AWS Academy',
  },
  {
    name: 'Introduction to Cybersecurity',
    issuer: 'Cisco Networking Academy',
  },
];
