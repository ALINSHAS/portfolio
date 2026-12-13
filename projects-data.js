/**
 * ============================================================================
 * MODULAR PROJECT REGISTRY (Code-Format Project Manager)
 * ----------------------------------------------------------------------------
 * To add a future project, copy the template block at the bottom of this array
 * and paste your project details. The portfolio will automatically render it
 * as a 3D flip card (with front link + back bullet points + full popup view)!
 * ============================================================================
 */

window.PORTFOLIO_PROJECTS = [
  {
    id: 'securevote',
    number: '01',
    title: 'Blockchain-Based Electronic Voting System',
    shortName: 'SecureVote',
    shortNote:
      'Ethereum smart-contract e-voting platform combining facial biometric authentication and multi-factor verification to eliminate duplicate voting.',
    image: 'assets/images/project-securevote.png',
    description:
      'SecureVote is a blockchain-based electronic voting system designed to improve election security, transparency, and reliability. It uses Ethereum smart contracts to securely record votes and prevent duplicate voting, paired with facial authentication and multi-factor verification.',
    features: [
      'Blockchain-based secure vote recording.',
      'Facial authentication and multi-factor verification.',
      'Prevention of duplicate voting using smart contracts.',
      'Voter and administrator interfaces.',
      'Blockchain integration using Web3.js and Ganache.',
      'MySQL database integration.'
    ],
    tech: ['Python', 'Solidity', 'Web3.js', 'Ethereum', 'Ganache', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    links: [
      {
        label: 'IJERT Paper ↗',
        url: 'https://www.ijert.org/securevote-enhancing-electoral-integrity-through-blockchain-and-biometric-multi-factor-authentication-ijertv15is020850'
      }
    ]
  },
  {
    id: 'ai-job-platform',
    number: '02',
    title: 'AI-Based Job Management Platform',
    shortName: 'AI Job Platform',
    shortNote:
      'Intelligent recruitment & job-matching application with role-based dashboards, CRUD workflows, and preference-driven recommendations.',
    image: 'assets/images/project-ai-job.png',
    description:
      'The AI Job Platform connects job seekers with recruiters through organized job listings, application tracking, user profiles, and intelligent job recommendation features based on candidate preferences.',
    features: [
      'Job seeker and recruiter management.',
      'Job posting and application tracking.',
      'Intelligent job recommendations.',
      'User profile management.',
      'CRUD operations for jobs and applications.',
      'Responsive dashboards and interfaces.'
    ],
    tech: ['Python', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
    links: []
  },
  {
    id: 'personal-portfolio',
    number: '03',
    title: 'Interactive Personal Portfolio Website',
    shortName: 'Personal Portfolio',
    shortNote:
      'Modern, responsive developer portfolio built to present technical skills, projects, education, certifications, and networking links.',
    image: 'assets/images/project-portfolio.png',
    description:
      'A personal portfolio website developed to showcase technical skills, projects, education, certifications, and professional achievements with modern UI, responsive layouts, smooth navigation, and interactive visual elements.',
    features: [
      'Responsive portfolio design.',
      'Project and technical skills showcase.',
      'Education and certifications sections.',
      'Interactive navigation and animations.',
      'GitHub and LinkedIn integration.'
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
    links: [
      {
        label: 'GitHub ↗',
        url: 'https://github.com/ALINSHAS/portofolio'
      }
    ]
  },
  {
    id: 'ai-digital-evidence-analyzer',
    number: '04',
    title: 'AI-Powered Digital Forensics Platform',
    shortName: 'AI Digital Evidence Analyzer',
    shortNote:
      'Django DRF & React forensics platform enabling secure document/image uploads and automated OCR text extraction from digital evidence.',
    image: 'assets/images/project-forensics.png',
    description:
      'AI Digital Evidence Analyzer assists with digital evidence analysis by allowing document and image uploads, secure Django REST Framework processing, OCR-based text extraction, and a responsive React frontend.',
    features: [
      'Digital evidence document and image uploads.',
      'Backend processing using Django.',
      'OCR-based text extraction from images.',
      'REST API integration using Django REST Framework.',
      'React-based responsive frontend.',
      'Evidence management interface.'
    ],
    tech: ['Python', 'Django', 'Django REST Framework', 'React', 'Bootstrap', 'OCR'],
    links: [
      {
        label: 'GitHub ↗',
        url: 'https://github.com/ALINSHAS/AI-Digital-Evidence-Analyzer'
      }
    ]
  }
,{
    id: 'xp-game-store',
    number: '05',
    title: 'XP — Digital Game Store UI',
    shortName: 'XP Game Store',
    shortNote:
      'Modern digital game store interface featuring curated game showcases, clean grid layouts, and responsive browsing.',
    image: 'assets/images/project-xp.png',
    description:
      'XP is a sleek digital game store front-end design crafted for browsing titles, exploring featured releases, and navigating game categories with a clean, responsive layout.',
    features: [
      'Featured game hero banners and store showcase.',
      'Structured game catalog grid with pricing and tags.',
      'Clean navigation and category filtering layout.',
      'Responsive UI design built using Bootstrap components and grid system.'
    ],
    tech: ['HTML5', 'CSS3', 'Bootstrap', 'UI/UX Design'],
    links: [
      {
        label: 'Live Demo ↗',
        url: 'https://alinshas.github.io/XP/'
      },
      {
        label: 'GitHub ↗',
        url: 'https://github.com/ALINSHAS/XP'
      }
    ]
  }
  /*
  // ---- FUTURE PROJECT TEMPLATE (Uncomment & edit to add) ----
  ,{
    id: 'future-project-id',
    number: '05',
    title: 'Your Next Project Title',
    shortName: 'Short Name',
    shortNote: 'Short summary shown on the front of the card.',
    image: 'assets/images/project-portfolio.svg',
    description: 'Detailed description shown in the full popup modal.',
    features: [
      'Key feature 1.',
      'Key feature 2.',
      'Key feature 3.'
    ],
    tech: ['Python', 'Django', 'React'],
    links: [
      { label: 'GitHub ↗', url: 'https://github.com/ALINSHAS/your-repo' }
    ]
  }
  */
];
