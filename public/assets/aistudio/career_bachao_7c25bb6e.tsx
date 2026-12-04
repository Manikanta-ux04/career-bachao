import React, { useState, useEffect, useRef } from 'react';
import {
  Compass,
  Sparkles,
  Map,
  LifeBuoy,
  LayoutDashboard,
  Mail,
  Lock,
  Eye,
  EyeOff,
  ArrowRight,
  CheckCircle2,
  Circle,
  RefreshCw,
  Award,
  Flame,
  Clock,
  Wallet,
  BookOpen,
  ExternalLink,
  MessageSquare,
  X,
  Send,
  LogOut,
  RotateCcw,
  ShieldCheck,
  AlertTriangle,
  Zap,
  Target,
  ChevronRight,
  User,
  Globe,
  Check
} from 'lucide-react';

// ============================================================================
// CONSTANTS & DATA CATALOGUE
// ============================================================================

const STORAGE_KEY = 'career_bachao_state_v1';

const MOTIVATION_QUOTES = [
  "Your career is loading. Don't uninstall your dreams.",
  "Even Google Maps recalculates when you take a wrong turn.",
  "Your first project doesn't need to impress NASA. It just needs to work.",
  "Your brain has 100 tabs open. Finish one task first.",
  "You don't need to become a CEO by Monday. Just win today.",
  "Small daily steps beat a 10-hour panic session every single time."
];

const FREE_RESOURCES = [
  {
    name: 'SWAYAM',
    desc: 'Free Indian government courses for school, diploma & college',
    url: 'https://swayam.gov.in/',
    tag: 'Govt. Free'
  },
  {
    name: 'NPTEL',
    desc: 'IIT & IISc engineering, electronics & computer science lectures',
    url: 'https://nptel.ac.in/',
    tag: 'IIT/IISc'
  },
  {
    name: 'Skill India Digital',
    desc: 'Vocational skills, apprenticeships & certified free training',
    url: 'https://www.skillindiadigital.gov.in/',
    tag: 'Skills'
  },
  {
    name: 'GitHub Skills',
    desc: 'Hands-on interactive courses to build your coding portfolio',
    url: 'https://skills.github.com/',
    tag: 'Portfolio'
  },
  {
    name: 'National Career Service',
    desc: 'Official Indian career counselling, internships & job portal',
    url: 'https://www.ncs.gov.in/',
    tag: 'Official'
  }
];

const CAREER_CATALOGUE = [
  {
    id: 'nda-defence',
    title: 'NDA & Defence Officer',
    category: 'Defence & National Service',
    matchBase: 'Strong Match',
    eligibility: 'Class 12 (Army: Any stream | Navy/AF: MPC)',
    eligibilityStatus: 'Verify official UPSC NDA notice',
    summary: 'Serve the nation as a commissioned officer through the National Defence Academy with disciplined leadership and physical excellence.',
    skills: ['Mathematics', 'General Ability', 'Physical Fitness', 'Leadership & SSB'],
    roadmap: [
      { stage: 'Stream', title: 'Choose MPC (or Any Stream for Army)', detail: 'Focus on NCERT Class 11–12 Maths & English fundamentals.' },
      { stage: 'Skills', title: 'NDA Written + Daily Physical Routine', detail: 'Practice 30 mins Maths, 20 mins GAT, and 10 mins endurance drills.' },
      { stage: 'Projects', title: 'NCC / Leadership & Mock Tests', detail: 'Take weekly UPSC previous-year papers and practice group discussions.' },
      { stage: 'Opportunities', title: 'UPSC NDA Exam (Twice a Year)', detail: 'Apply via upsc.gov.in in Class 12 appearing or passed stage.' },
      { stage: 'Career Goal', title: 'NDA Khadakwasla Cadet -> Officer', detail: '3 years NDA training + 1 year IMA/INA/AFA commissioning.' }
    ],
    missions: [
      { id: 'nda-1', title: 'Solve 10 NCERT Trigonometry / Algebra questions', duration: '20 mins', skill: 'Mathematics' },
      { id: 'nda-2', title: 'Read 15 mins of current affairs & Indian Geography notes', duration: '15 mins', skill: 'General Ability' },
      { id: 'nda-3', title: 'Complete 15 mins outdoor jog or bodyweight fitness drill', duration: '15 mins', skill: 'Physical Fitness' },
      { id: 'nda-4', title: 'Review official UPSC NDA eligibility on upsc.gov.in', duration: '10 mins', skill: 'Planning' }
    ]
  },
  {
    id: 'polytechnic-embedded',
    title: 'Polytechnic & Embedded Tech',
    category: 'Technical & Emerging Hardware',
    matchBase: 'Possible Match',
    eligibility: 'Class 10 Pass (State Polytechnic Entrance / Direct)',
    eligibilityStatus: 'Eligible after Class 10',
    summary: 'Jump straight into practical electronics, circuits, microcontrollers, and IoT hardware without waiting 4 years to build real devices.',
    skills: ['Basic Electronics', 'Circuit Simulation', 'C Programming', 'Arduino / IoT'],
    roadmap: [
      { stage: 'Stream', title: '3-Year Diploma in ECE / EEE / CSE', detail: 'Hands-on labs right after Class 10 with low government college fees.' },
      { stage: 'Skills', title: 'Diodes, Transistors & C Programming', detail: 'Master practical circuit building and embedded C logic.' },
      { stage: 'Projects', title: 'Build 3 Mini Hardware/Simulation Projects', detail: 'Create a smart sensor or digital logic circuit on Tinkercad/GitHub.' },
      { stage: 'Opportunities', title: 'Apprenticeships, Hackathons & ECET', detail: 'Apply on Apprenticeship India or enter B.Tech 2nd year via lateral entry.' },
      { stage: 'Career Goal', title: 'Embedded Engineer / Hardware Specialist', detail: 'Work in EV, semiconductor, robotics, or telecom industries.' }
    ],
    missions: [
      { id: 'poly-1', title: 'Watch 1 free NPTEL/SWAYAM intro video on PN Junction Diodes', duration: '20 mins', skill: 'Electronics' },
      { id: 'poly-2', title: 'Write a 20-line C program (calculator or loops) on mobile/PC', duration: '15 mins', skill: 'C Programming' },
      { id: 'poly-3', title: 'Sketch a simple LED + resistor circuit diagram in your notebook', duration: '15 mins', skill: 'Circuit Design' },
      { id: 'poly-4', title: 'Explore free electronics courses on Skill India Digital', duration: '10 mins', skill: 'Upskilling' }
    ]
  },
  {
    id: 'ecommerce-business',
    title: 'E-Commerce & Small Business',
    category: 'Entrepreneurship & Digital Trade',
    matchBase: 'Worth Exploring',
    eligibility: 'Open to All (Combine with Flexible Study / Degree)',
    eligibilityStatus: 'No minimum degree required',
    summary: 'Start lean with online retail, local problem-solving, and digital marketing while continuing your education side-by-side.',
    skills: ['Product Sourcing', 'Basic Accounting & GST', 'Digital Marketing', 'Customer Care'],
    roadmap: [
      { stage: 'Stream', title: 'Continue Education + Side Business', detail: 'Pair Commerce/Degree/NIOS with 1 hour daily business execution.' },
      { stage: 'Skills', title: 'Unit Economics, Pricing & Cataloging', detail: 'Learn profit margins, return management, and marketplace basics.' },
      { stage: 'Projects', title: 'Launch a Micro-Storefront Test', detail: 'Validate 1–3 high-demand products with minimal inventory risk.' },
      { stage: 'Opportunities', title: 'Startup India & Local Vendor Networks', detail: 'Use Startup India free learning modules and MSME schemes.' },
      { stage: 'Career Goal', title: 'Profitable D2C Brand / E-Commerce Founder', detail: 'Scale multi-channel sales with automated inventory and branding.' }
    ],
    missions: [
      { id: 'biz-1', title: 'List 3 everyday student problems and 1 product idea for each', duration: '15 mins', skill: 'Market Research' },
      { id: 'biz-2', title: 'Calculate sample profit margin (Cost + Shipping + Packaging)', duration: '15 mins', skill: 'Budgeting' },
      { id: 'biz-3', title: 'Write a 3-line product description & pricing pitch', duration: '15 mins', skill: 'Digital Marketing' },
      { id: 'biz-4', title: 'Browse free Entrepreneurship courses on Skill India / SWAYAM', duration: '15 mins', skill: 'Business Basics' }
    ]
  }
];

const SETBACK_OPTIONS = [
  {
    id: 'less-time',
    label: 'I only have 30 mins/day now',
    icon: Clock,
    desc: 'Busy with college, commute, or family responsibilities'
  },
  {
    id: 'failed-exam',
    label: 'I failed an exam',
    icon: AlertTriangle,
    desc: 'Need a calm comeback plan without losing confidence'
  },
  {
    id: 'zero-budget',
    label: 'I have zero budget',
    icon: Wallet,
    desc: 'Need 100% free resources, scholarships, and earn-while-you-learn'
  },
  {
    id: 'change-stream',
    label: 'I want to change my stream',
    icon: RefreshCw,
    desc: 'Realized my current subjects do not match my real interests'
  }
];

const FALLBACK_RESCUE_PLANS = {
  'less-time': {
    planA: {
      title: 'Micro-Sprint Current Path (30 Mins/Day)',
      summary: 'Keep your chosen career goal, but compress daily tasks into high-impact 15-minute mobile-friendly sprints.',
      transferableSkills: ['Existing study momentum', 'Core subject familiarity', 'Completed Career GPS milestones'],
      nextActions: [
        'Split study into 15 mins morning commute + 15 mins evening review',
        'Focus only on 1 core skill per week instead of multitasking',
        'Use weekend 45-min block for hands-on mini projects'
      ],
      newMissionTitle: '15-min Micro-Sprint: Revise 1 core concept from your selected path'
    },
    planB: {
      title: 'Flexible Skill-First & Open Pathway',
      summary: 'Shift to a practical, self-paced certification track using SWAYAM & Skill India Digital with zero rigid schedules.',
      transferableSkills: ['Time management', 'Self-directed learning', 'Digital literacy'],
      nextActions: [
        'Enroll in 1 self-paced free SWAYAM module',
        'Build a weekend-only portfolio project',
        'Explore part-time apprenticeships after 60 days'
      ],
      newMissionTitle: 'Bookmark 1 self-paced free course on SWAYAM for 15-min daily study'
    }
  },
  'failed-exam': {
    planA: {
      title: 'Calm Comeback & Gap-Fix Plan',
      summary: 'One exam result does not define your career. Identify the exact 2 weak chapters and clear the supplementary/next attempt.',
      transferableSkills: ['Exam experience', 'Resilience', 'Already covered syllabus'],
      nextActions: [
        'List top 2 difficult topics and watch free NPTEL/YouTube explainers',
        'Practice 5 previous-year questions daily without pressure',
        'Take a 10-minute break after every 25 minutes of study'
      ],
      newMissionTitle: 'Pick 1 tough topic and solve just 3 basic example problems'
    },
    planB: {
      title: 'Practical Vocational / Polytechnic Route',
      summary: 'Move toward hands-on technical or entrepreneurship skills where practical projects matter more than rote marks.',
      transferableSkills: ['Practical curiosity', 'Problem-solving', 'Hands-on mindset'],
      nextActions: [
        'Explore ITI, Polytechnic, or Skill India Digital hands-on trades',
        'Build 1 working mini-project to prove your real-world skill',
        'Check NIOS or flexible schooling if you need a fresh academic start'
      ],
      newMissionTitle: 'Explore 2 practical hands-on pathways on Skill India Digital'
    }
  },
  'zero-budget': {
    planA: {
      title: '100% Free Government & Open-Source Track',
      summary: 'Keep your exact career goal using zero-cost platforms: SWAYAM, NPTEL, GitHub Skills, and National Scholarship Portal.',
      transferableSkills: ['Resourcefulness', 'Existing career clarity', 'Self-study discipline'],
      nextActions: [
        'Switch all paid course plans to NPTEL & SWAYAM free courses',
        'Check eligibility on National Scholarship Portal (scholarships.gov.in)',
        'Use mobile-friendly free coding & note tools'
      ],
      newMissionTitle: 'Create a free learning list on SWAYAM / NPTEL for your path'
    },
    planB: {
      title: 'Earn-While-You-Learn & Apprenticeship Route',
      summary: 'Combine paid government apprenticeships or a zero-inventory micro-business with flexible education.',
      transferableSkills: ['Financial awareness', 'Communication', 'Work ethic'],
      nextActions: [
        'Register on Apprenticeship India (apprenticeshipindia.gov.in)',
        'Learn 1 freelance-ready digital skill in 30 days',
        'Keep 100% of your completed milestones intact'
      ],
      newMissionTitle: 'Explore paid apprenticeship opportunities on Apprenticeship India'
    }
  },
  'change-stream': {
    planA: {
      title: 'Bridge & Pivot Without Losing a Year',
      summary: 'Keep your current enrollment for safety while spending 45 mins/day building skills in your newly discovered field.',
      transferableSkills: ['Analytical thinking', 'Communication', 'Academic discipline'],
      nextActions: [
        'Identify 2 skills shared between your old and new career interest',
        'Complete a 7-day trial mini-project in the new field before switching',
        'Talk to a mentor or teacher with your Career GPS plan'
      ],
      newMissionTitle: 'Complete a 20-min trial activity in your new target career field'
    },
    planB: {
      title: 'Clean Stream Switch / Flexible Pathway',
      summary: 'Transition cleanly into a stream or diploma that genuinely matches your Career DNA.',
      transferableSkills: ['Self-awareness', 'Clarity on what you dislike', 'Adaptability'],
      nextActions: [
        'Compare eligibility rules for your new target stream',
        'Check NIOS or Polytechnic lateral options for flexible switching',
        'Start foundational beginner modules immediately'
      ],
      newMissionTitle: 'Compare eligibility requirements for your new target stream'
    }
  }
};

// ============================================================================
// GEMINI API HELPER (WITH EXPONENTIAL BACKOFF)
// ============================================================================

async function callGeminiAPI({ prompt, systemInstruction, responseSchema = null }) {
  const apiKey = "";
  const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

  const payload = {
    contents: [{ parts: [{ text: prompt }] }],
    systemInstruction: {
      parts: [{ text: systemInstruction }]
    }
  };

  if (responseSchema) {
    payload.generationConfig = {
      responseMimeType: 'application/json',
      responseSchema
    };
  }

  const delays = [1000, 2000, 4000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const response = await fetch(apiUrl, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        if (attempt < delays.length) {
          await new Promise((res) => setTimeout(res, delays[attempt]));
          continue;
        }
        throw new Error(`HTTP ${response.status}`);
      }

      const data = await response.json();
      const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
      if (!text) throw new Error('Empty response from Gemini');
      return text;
    } catch (err) {
      if (attempt < delays.length) {
        await new Promise((res) => setTimeout(res, delays[attempt]));
      } else {
        throw err;
      }
    }
  }
}

// ============================================================================
// CUSTOM SVG LOGO COMPONENT
// ============================================================================

function CareerBachaoLogo({ size = 36 }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
      aria-label="Career Bachao Logo"
    >
      <defs>
        <linearGradient id="cbGrad" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#0F766E" />
          <stop offset="100%" stopColor="#10B981" />
        </linearGradient>
      </defs>
      {/* Outer compass ring */}
      <circle cx="24" cy="24" r="21" fill="#0F172A" stroke="url(#cbGrad)" strokeWidth="3" />
      <circle cx="24" cy="24" r="15" stroke="#10B981" strokeOpacity="0.25" strokeWidth="1.5" strokeDasharray="3 3" />
      {/* Forward-direction compass arrow */}
      <path
        d="M15 33L21 19L35 13L29 27L15 33Z"
        fill="url(#cbGrad)"
      />
      <path
        d="M24 24L35 13L29 27L24 24Z"
        fill="#F59E0B"
      />
      <circle cx="24" cy="24" r="2.5" fill="#F8FAFC" />
    </svg>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================

export default function App() {
  // --- Auth & User State ---
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login'); // 'login' | 'signup'
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [authError, setAuthError] = useState('');

  // --- Forgot Password Modal State ---
  const [forgotOpen, setForgotOpen] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');
  const [forgotSent, setForgotSent] = useState(false);
  const [forgotError, setForgotError] = useState('');

  // --- App Navigation & UI State ---
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard' | 'dna' | 'gps' | 'rescue'
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [toast, setToast] = useState(null);

  // --- Shared Career State (Persisted in localStorage) ---
  const [careerDNA, setCareerDNA] = useState({
    stage: 'Class 10',
    subjects: ['Mathematics', 'Practical Labs'],
    interests: ['Defence', 'Business'],
    studyTime: '60 mins',
    budget: 'Low Budget',
    completed: false
  });
  const [selectedCareerId, setSelectedCareerId] = useState('nda-defence');
  const [completedTaskIds, setCompletedTaskIds] = useState([]);
  const [awardedTaskIds, setAwardedTaskIds] = useState([]);
  const [xp, setXp] = useState(50);
  const [badges, setBadges] = useState(['Career Clarity']);
  const [customMissions, setCustomMissions] = useState([]);
  const [rescueBanner, setRescueBanner] = useState(null);

  // --- Rescue Mode State ---
  const [selectedSetback, setSelectedSetback] = useState(null);
  const [rescueLoading, setRescueLoading] = useState(false);
  const [rescuePlans, setRescuePlans] = useState(null);
  const [rescueSource, setRescueSource] = useState(null); // 'gemini' | 'fallback'

  // --- Floating Bachao Copilot State ---
  const [copilotOpen, setCopilotOpen] = useState(false);
  const [copilotLang, setCopilotLang] = useState('English');
  const [copilotInput, setCopilotInput] = useState('');
  const [copilotLoading, setCopilotLoading] = useState(false);
  const [copilotMessages, setCopilotMessages] = useState([
    {
      role: 'assistant',
      text: "Hey! I'm Bachao Copilot, your personal AI career companion. Ask me what to do today, how to study on zero budget, or ideas for your first mini-project!"
    }
  ]);
  const chatEndRef = useRef(null);

  // --- Load Saved State from localStorage ---
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed.user) setUser(parsed.user);
        if (parsed.careerDNA) setCareerDNA(parsed.careerDNA);
        if (parsed.selectedCareerId) setSelectedCareerId(parsed.selectedCareerId);
        if (parsed.completedTaskIds) setCompletedTaskIds(parsed.completedTaskIds);
        if (parsed.awardedTaskIds) setAwardedTaskIds(parsed.awardedTaskIds);
        if (typeof parsed.xp === 'number') setXp(parsed.xp);
        if (parsed.badges) setBadges(parsed.badges);
        if (parsed.customMissions) setCustomMissions(parsed.customMissions);
        if (parsed.rescueBanner) setRescueBanner(parsed.rescueBanner);
      }
    } catch {
      // Ignore storage read errors
    }
  }, []);

  // --- Save State to localStorage ---
  useEffect(() => {
    try {
      const stateToSave = {
        user,
        careerDNA,
        selectedCareerId,
        completedTaskIds,
        awardedTaskIds,
        xp,
        badges,
        customMissions,
        rescueBanner
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(stateToSave));
    } catch {
      // Ignore storage write errors
    }
  }, [user, careerDNA, selectedCareerId, completedTaskIds, awardedTaskIds, xp, badges, customMissions, rescueBanner]);

  // --- Auto-scroll Copilot Chat ---
  useEffect(() => {
    if (copilotOpen && chatEndRef.current) {
      chatEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [copilotMessages, copilotOpen]);

  // --- Toast Helper ---
  const showToast = (message, type = 'xp') => {
    setToast({ message, type, id: Date.now() });
    setTimeout(() => {
      setToast((prev) => (prev && prev.message === message ? null : prev));
    }, 3200);
  };

  // --- Derived Career & Missions ---
  const selectedCareer = CAREER_CATALOGUE.find((c) => c.id === selectedCareerId) || CAREER_CATALOGUE[0];
  const allMissions = [...customMissions, ...selectedCareer.missions];
  const completedCount = allMissions.filter((m) => completedTaskIds.includes(m.id)).length;
  const progressPercent = allMissions.length > 0 ? Math.round((completedCount / allMissions.length) * 100) : 0;

  // --- Auth Handlers ---
  const handleAuthSubmit = (e) => {
    e.preventDefault();
    setAuthError('');

    const trimmedEmail = email.trim();
    if (!trimmedEmail || !trimmedEmail.includes('@') || !trimmedEmail.includes('.')) {
      setAuthError('Please enter a valid email address (e.g., student@college.edu).');
      return;
    }
    if (password.length < 6) {
      setAuthError('Password must be at least 6 characters long.');
      return;
    }
    if (authMode === 'signup' && fullName.trim().length < 2) {
      setAuthError('Please enter your name to create an account.');
      return;
    }

    const displayName =
      authMode === 'signup'
        ? fullName.trim()
        : trimmedEmail.split('@')[0].replace(/[._-]/g, ' ');

    setUser({
      name: displayName.charAt(0).toUpperCase() + displayName.slice(1),
      email: trimmedEmail,
      isGuest: false
    });
    showToast(`Welcome to Career Bachao, ${displayName}!`, 'info');
  };

  const handleGuestDemo = () => {
    setUser({
      name: 'Guest Explorer',
      email: 'guest@careerbachao.demo',
      isGuest: true
    });
    showToast('Entered Guest Demo Mode — full access unlocked!', 'info');
  };

  const handleForgotSubmit = (e) => {
    e.preventDefault();
    setForgotError('');
    const trimmed = forgotEmail.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setForgotError('Please enter a valid registered email address.');
      return;
    }
    setForgotSent(true);
  };

  const handleLogout = () => {
    setUser(null);
    setEmail('');
    setPassword('');
    setAuthError('');
    setActiveTab('dashboard');
  };

  const handleResetDemo = () => {
    setCareerDNA({
      stage: 'Class 10',
      subjects: ['Mathematics', 'Practical Labs'],
      interests: ['Defence', 'Business'],
      studyTime: '60 mins',
      budget: 'Low Budget',
      completed: false
    });
    setSelectedCareerId('nda-defence');
    setCompletedTaskIds([]);
    setAwardedTaskIds([]);
    setXp(50);
    setBadges(['Career Clarity']);
    setCustomMissions([]);
    setRescueBanner(null);
    setRescuePlans(null);
    setSelectedSetback(null);
    showToast('Demo progress reset to fresh state.', 'info');
  };

  // --- Career DNA Handlers ---
  const toggleArrayItem = (field, value) => {
    setCareerDNA((prev) => {
      const exists = prev[field].includes(value);
      const updated = exists ? prev[field].filter((v) => v !== value) : [...prev[field], value];
      return { ...prev, [field]: updated, completed: true };
    });
  };

  const loadClass10Demo = () => {
    setCareerDNA({
      stage: 'Class 10',
      subjects: ['Mathematics', 'Practical Labs'],
      interests: ['Defence', 'Business', 'Electronics'],
      studyTime: '60 mins',
      budget: 'Low Budget',
      completed: true
    });
    showToast('Loaded Fictional Class 10 Student Demo Profile!', 'info');
  };

  const handleSelectCareer = (careerId) => {
    setSelectedCareerId(careerId);
    const chosen = CAREER_CATALOGUE.find((c) => c.id === careerId);
    if (!badges.includes('Career Clarity')) {
      setBadges((prev) => [...prev, 'Career Clarity']);
    }
    showToast(`Career GPS updated to: ${chosen?.title}`, 'info');
    setActiveTab('gps');
  };

  // --- Daily Mission Toggle (No Duplicate XP) ---
  const toggleMission = (missionId) => {
    const isAlreadyDone = completedTaskIds.includes(missionId);
    if (isAlreadyDone) {
      setCompletedTaskIds((prev) => prev.filter((id) => id !== missionId));
    } else {
      setCompletedTaskIds((prev) => [...prev, missionId]);
      if (!awardedTaskIds.includes(missionId)) {
        setAwardedTaskIds((prev) => [...prev, missionId]);
        setXp((prev) => prev + 25);
        showToast('+25 Career XP! Mission Completed!', 'xp');
        if (!badges.includes('Skill Explorer')) {
          setBadges((prev) => [...prev, 'Skill Explorer']);
        }
      }
    }
  };

  // --- Career Rescue Mode (Gemini API + Reliable Fallback) ---
  const handleGenerateRescue = async (setback) => {
    setSelectedSetback(setback);
    setRescueLoading(true);
    setRescuePlans(null);

    const schema = {
      type: 'OBJECT',
      properties: {
        planA: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            summary: { type: 'STRING' },
            transferableSkills: { type: 'ARRAY', items: { type: 'STRING' } },
            nextActions: { type: 'ARRAY', items: { type: 'STRING' } },
            newMissionTitle: { type: 'STRING' }
          },
          required: ['title', 'summary', 'transferableSkills', 'nextActions', 'newMissionTitle']
        },
        planB: {
          type: 'OBJECT',
          properties: {
            title: { type: 'STRING' },
            summary: { type: 'STRING' },
            transferableSkills: { type: 'ARRAY', items: { type: 'STRING' } },
            nextActions: { type: 'ARRAY', items: { type: 'STRING' } },
            newMissionTitle: { type: 'STRING' }
          },
          required: ['title', 'summary', 'transferableSkills', 'nextActions', 'newMissionTitle']
        }
      },
      required: ['planA', 'planB']
    };

    try {
      const prompt = `
        Student Profile:
        - Education Stage: ${careerDNA.stage}
        - Current Target Career: ${selectedCareer.title}
        - Study Time: ${careerDNA.studyTime}
        - Budget: ${careerDNA.budget}
        - Completed Tasks Count: ${completedCount}
        - Setback Reported: "${setback.label}" (${setback.desc})

        Generate Plan A (Revised current path adapting to the setback) and Plan B (Realistic alternative pathway). Keep each point concise, encouraging, and practical for an Indian student.
      `;

      const rawText = await callGeminiAPI({
        prompt,
        systemInstruction:
          'You are Career Bachao Rescue Engine, an empathetic, practical AI career advisor for Indian students. Return only valid JSON matching the schema.',
        responseSchema: schema
      });

      const parsed = JSON.parse(rawText);
      setRescuePlans(parsed);
      setRescueSource('gemini');
    } catch {
      setRescuePlans(FALLBACK_RESCUE_PLANS[setback.id] || FALLBACK_RESCUE_PLANS['less-time']);
      setRescueSource('fallback');
    } finally {
      setRescueLoading(false);
    }
  };

  const handleApplyRescuePlan = (plan, planLabel) => {
    const newMission = {
      id: `rescue-${Date.now()}`,
      title: plan.newMissionTitle || `Rescue Action: ${plan.nextActions[0]}`,
      duration: '15 mins',
      skill: 'Comeback Plan'
    };
    setCustomMissions((prev) => [newMission, ...prev.slice(0, 1)]);
    setRescueBanner({
      title: `${planLabel}: ${plan.title}`,
      summary: plan.summary
    });
    if (!badges.includes('Comeback Champion')) {
      setBadges((prev) => [...prev, 'Comeback Champion']);
      setXp((prev) => prev + 30);
      showToast('+30 XP! Comeback Champion Badge Unlocked & Career GPS Updated!', 'xp');
    } else {
      showToast('Career GPS updated while preserving your completed tasks!', 'info');
    }
    setActiveTab('gps');
  };

  // --- Floating Bachao Copilot (Gemini API) ---
  const handleSendCopilot = async (customText = null) => {
    const query = (customText ?? copilotInput).trim();
    if (!query || copilotLoading) return;

    setCopilotInput('');
    setCopilotMessages((prev) => [...prev, { role: 'user', text: query }]);
    setCopilotLoading(true);

    try {
      const contextSummary = `
        Student Context:
        - Stage: ${careerDNA.stage}
        - Subjects: ${careerDNA.subjects.join(', ')}
        - Interests: ${careerDNA.interests.join(', ')}
        - Daily Study Time: ${careerDNA.studyTime}
        - Budget: ${careerDNA.budget}
        - Selected Career: ${selectedCareer.title}
        - Career XP: ${xp}
        - Completed Missions: ${completedCount}/${allMissions.length}
        - Preferred Language: ${copilotLang}
      `;

      const reply = await callGeminiAPI({
        prompt: `${contextSummary}\n\nStudent Question: ${query}`,
        systemInstruction: `You are Bachao Copilot, a warm, practical personal AI career companion for Indian students. Reply strictly in ${copilotLang}. Keep answers concise (under 110 words), structured with short bullet points, and directly tailored to the student's selected career, budget, and study time.`
      });

      setCopilotMessages((prev) => [...prev, { role: 'assistant', text: reply }]);
    } catch {
      const fallbackReply = `Based on your **${selectedCareer.title}** path (${careerDNA.studyTime}/day, ${careerDNA.budget}):\n• Focus on your next unchecked mission in **Career GPS**.\n• Use free resources like **SWAYAM** or **NPTEL** so you spend ₹0.\n• Keep going—you already have **${xp} Career XP**!`;
      setCopilotMessages((prev) => [...prev, { role: 'assistant', text: fallbackReply }]);
    } finally {
      setCopilotLoading(false);
    }
  };

  // ==========================================================================
  // RENDER: AUTHENTICATION & GUEST DEMO SCREEN
  // ==========================================================================

  if (!user) {
    return (
      <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] relative overflow-hidden flex flex-col justify-center items-center p-4 sm:p-6">
        {/* Custom CSS Animations */}
        <style>{`
          @keyframes floatSlow {
            0%, 100% { transform: translateY(0px) scale(1); }
            50% { transform: translateY(-16px) scale(1.04); }
          }
          @keyframes fadeInUp {
            from { opacity: 0; transform: translateY(16px); }
            to { opacity: 1; transform: translateY(0); }
          }
          .animate-float { animation: floatSlow 7s ease-in-out infinite; }
          .animate-fade-up { animation: fadeInUp 0.5s ease-out forwards; }
        `}</style>

        {/* Animated Background Glow Accents */}
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#0F766E]/25 blur-3xl animate-float" />
          <div
            className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#10B981]/20 blur-3xl animate-float"
            style={{ animationDelay: '2.5s' }}
          />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full bg-[#F59E0B]/5 blur-3xl" />
        </div>

        <div className="relative z-10 w-full max-w-5xl grid grid-cols-1 lg:grid-cols-12 gap-8 items-center animate-fade-up">
          {/* Left Hero Column */}
          <div className="lg:col-span-6 space-y-6 text-center lg:text-left">
            <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-slate-800/80 border border-teal-500/30 shadow-lg">
              <CareerBachaoLogo size={32} />
              <div className="text-left">
                <p className="text-sm font-bold tracking-wide text-white leading-none">Career Bachao</p>
                <p className="text-[11px] text-emerald-400 font-medium">PromptWars CareerOS Prototype</p>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl sm:text-5xl font-extrabold tracking-tight leading-tight text-white">
                Every Dream Deserves a{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#10B981] to-[#F59E0B]">
                  Direction.
                </span>
              </h1>
              <p className="text-lg font-medium text-emerald-300">
                Confused Today. Confident Tomorrow.
              </p>
              <p className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto lg:mx-0">
                Your personal AI career companion from Class 10 to your dream career. Discover your path, follow daily missions, and recalculate instantly when life changes.
              </p>
            </div>

            {/* Prominent Guest Demo CTA for Hackathon Judges */}
            <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center lg:justify-start">
              <button
                type="button"
                onClick={handleGuestDemo}
                className="group inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#10B981] to-[#0F766E] hover:from-[#059669] hover:to-[#0F766E] text-white font-bold shadow-lg shadow-emerald-900/40 transition-all hover:scale-[1.02] active:scale-[0.98] cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-amber-300" />
                Explore Guest Demo (No Login)
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3 pt-2 max-w-md mx-auto lg:mx-0">
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <p className="text-emerald-400 font-bold text-sm">Career</p>
                <p className="text-xs text-slate-400">DNA & GPS</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <p className="text-amber-400 font-bold text-sm">Care</p>
                <p className="text-xs text-slate-400">Rescue Mode</p>
              </div>
              <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/70">
                <p className="text-teal-300 font-bold text-sm">Connect</p>
                <p className="text-xs text-slate-400">AI Copilot</p>
              </div>
            </div>
          </div>

          {/* Right Auth Card */}
          <div className="lg:col-span-6">
            <div className="bg-slate-900/90 backdrop-blur-xl border border-slate-700/80 rounded-2xl p-6 sm:p-8 shadow-2xl">
              {/* Toggle Login / Sign Up */}
              <div className="flex p-1 bg-slate-800 rounded-xl mb-6">
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('login');
                    setAuthError('');
                  }}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    authMode === 'login'
                      ? 'bg-[#0F766E] text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Login
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setAuthMode('signup');
                    setAuthError('');
                  }}
                  className={`flex-1 py-2.5 text-sm font-semibold rounded-lg transition-all cursor-pointer ${
                    authMode === 'signup'
                      ? 'bg-[#0F766E] text-white shadow'
                      : 'text-slate-400 hover:text-white'
                  }`}
                >
                  Sign Up
                </button>
              </div>

              <form onSubmit={handleAuthSubmit} className="space-y-4">
                {authMode === 'signup' && (
                  <div>
                    <label htmlFor="cb-name" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Full Name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="cb-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="e.g., Aarav Sharma"
                        autoComplete="name"
                        className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="cb-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="cb-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      autoComplete="email"
                      required
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    />
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label htmlFor="cb-password" className="block text-xs font-semibold text-slate-300">
                      Password
                    </label>
                    {authMode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setForgotOpen(true);
                          setForgotEmail(email);
                          setForgotSent(false);
                          setForgotError('');
                        }}
                        className="text-xs font-medium text-amber-400 hover:text-amber-300 transition-colors cursor-pointer"
                      >
                        Forgot Password?
                      </button>
                    )}
                  </div>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                    <input
                      id="cb-password"
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter at least 6 characters"
                      autoComplete={authMode === 'login' ? 'current-password' : 'new-password'}
                      required
                      className="w-full pl-10 pr-11 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 transition-all"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white p-1 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {authError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span>{authError}</span>
                  </div>
                )}

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-[#10B981] hover:bg-[#059669] text-slate-950 font-bold text-sm shadow-lg shadow-emerald-900/30 transition-all hover:scale-[1.01] active:scale-[0.99] cursor-pointer"
                >
                  {authMode === 'login' ? 'Sign In to Career Bachao' : 'Create My Career Account'}
                </button>
              </form>

              <div className="mt-5 pt-5 border-t border-slate-800 text-center">
                <p className="text-xs text-slate-400">
                  Judge or visitor?{' '}
                  <button
                    type="button"
                    onClick={handleGuestDemo}
                    className="text-emerald-400 hover:text-emerald-300 font-semibold underline underline-offset-2 cursor-pointer"
                  >
                    Skip login & open Guest Demo
                  </button>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Forgot Password Modal */}
        {forgotOpen && (
          <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="w-full max-w-md bg-slate-900 border border-slate-700 rounded-2xl p-6 shadow-2xl animate-fade-up">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white">Reset Your Password</h3>
                <button
                  type="button"
                  onClick={() => setForgotOpen(false)}
                  className="text-slate-400 hover:text-white p-1 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {!forgotSent ? (
                <form onSubmit={handleForgotSubmit} className="space-y-4">
                  <p className="text-sm text-slate-300">
                    Enter your registered email address and we will send you a secure password reset link.
                  </p>
                  <div>
                    <label htmlFor="cb-forgot-email" className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Email Address
                    </label>
                    <input
                      id="cb-forgot-email"
                      type="email"
                      value={forgotEmail}
                      onChange={(e) => setForgotEmail(e.target.value)}
                      placeholder="you@example.com"
                      required
                      className="w-full px-4 py-3 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-emerald-500"
                    />
                  </div>
                  {forgotError && <p className="text-xs text-red-400">{forgotError}</p>}
                  <div className="flex gap-3">
                    <button
                      type="button"
                      onClick={() => setForgotOpen(false)}
                      className="flex-1 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-sm font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="flex-1 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold cursor-pointer"
                    >
                      Send Reset Link
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center space-y-4 py-2">
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                  <div>
                    <h4 className="font-bold text-white">Reset Link Sent!</h4>
                    <p className="text-sm text-slate-300 mt-1">
                      If an account exists for <span className="text-emerald-400 font-medium">{forgotEmail}</span>, a password recovery link has been dispatched.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setForgotOpen(false)}
                    className="w-full py-2.5 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-semibold cursor-pointer"
                  >
                    Back to Login
                  </button>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    );
  }

  // ==========================================================================
  // RENDER: MAIN AUTHENTICATED / GUEST DASHBOARD APPLICATION
  // ==========================================================================

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'dna', label: 'Career DNA', icon: Compass },
    { id: 'gps', label: 'Career GPS', icon: Map },
    { id: 'rescue', label: 'Rescue Mode', icon: LifeBuoy }
  ];

  return (
    <div className="min-h-screen bg-[#0F172A] text-[#F8FAFC] flex flex-col md:flex-row relative">
      <style>{`
        @keyframes slideInToast {
          from { opacity: 0; transform: translateY(-16px) scale(0.95); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-toast { animation: slideInToast 0.3s ease-out forwards; }
      `}</style>

      {/* Celebratory XP / Info Toast */}
      {toast && (
        <div
          key={toast.id}
          className="fixed top-4 right-4 z-50 animate-toast flex items-center gap-2.5 px-4 py-3 rounded-xl shadow-2xl border bg-slate-900/95 border-emerald-500/50 text-white max-w-sm"
        >
          {toast.type === 'xp' ? (
            <Zap className="w-5 h-5 text-amber-400 shrink-0" />
          ) : (
            <Sparkles className="w-5 h-5 text-emerald-400 shrink-0" />
          )}
          <span className="text-sm font-semibold">{toast.message}</span>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:flex md:w-64 md:flex-col bg-slate-900/90 border-r border-slate-800 p-5 justify-between shrink-0 sticky top-0 h-screen">
        <div className="space-y-8">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <CareerBachaoLogo size={38} />
            <div>
              <h1 className="font-extrabold text-lg tracking-tight text-white leading-none">Career Bachao</h1>
              <p className="text-[11px] text-emerald-400 mt-1">Every Dream Deserves a Direction</p>
            </div>
          </div>

          {/* Nav Links */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-gradient-to-r from-[#0F766E] to-[#10B981]/80 text-white shadow-lg shadow-teal-950/50'
                      : 'text-slate-400 hover:text-white hover:bg-slate-800/70'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* User Footer */}
        <div className="space-y-3 pt-4 border-t border-slate-800">
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-700/60">
            <p className="text-xs font-bold text-white truncate">{user.name}</p>
            <p className="text-[11px] text-slate-400 truncate">{user.isGuest ? 'Guest Demo Mode' : user.email}</p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleResetDemo}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-medium text-slate-300 cursor-pointer"
              title="Reset Demo Progress"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
            <button
              type="button"
              onClick={handleLogout}
              className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-slate-800 hover:bg-red-500/20 hover:text-red-300 text-xs font-medium text-slate-300 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              Logout
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Top Header */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-slate-900/95 border-b border-slate-800 sticky top-0 z-30">
        <div className="flex items-center gap-2.5">
          <CareerBachaoLogo size={30} />
          <div>
            <p className="font-bold text-sm text-white leading-none">Career Bachao</p>
            <p className="text-[10px] text-emerald-400">{user.name}</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-xs font-bold">
            {xp} XP
          </span>
          <button
            type="button"
            onClick={handleResetDemo}
            className="p-2 rounded-lg bg-slate-800 text-slate-300"
            aria-label="Reset Demo"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleLogout}
            className="p-2 rounded-lg bg-slate-800 text-slate-300"
            aria-label="Logout"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 pb-24 md:pb-10 max-w-6xl w-full mx-auto space-y-6">
        {/* ================================================================ */}
        {/* TAB 1: DASHBOARD                                                 */}
        {/* ================================================================ */}
        {activeTab === 'dashboard' && (
          <div className="space-y-6">
            {/* Greeting */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white">
                  Welcome back, {user.name}
                </h2>
                <p className="text-sm text-slate-400 mt-1">
                  Confused Today. Confident Tomorrow. — Here is your live CareerOS overview.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveTab('dna')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#0F766E] hover:bg-teal-600 text-white text-sm font-semibold shadow transition-all cursor-pointer self-start"
              >
                <Compass className="w-4 h-4" />
                Update Career DNA
              </button>
            </div>

            {/* Bachao Boost Animated Motivation Card */}
            <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#0F766E]/40 via-slate-900 to-[#10B981]/20 border border-emerald-500/30 p-5 sm:p-6 shadow-xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="space-y-1.5">
                  <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-400">
                    <Flame className="w-4 h-4" />
                    Bachao Boost
                  </div>
                  <p className="text-lg sm:text-xl font-bold text-white">
                    "{MOTIVATION_QUOTES[quoteIdx]}"
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setQuoteIdx((prev) => (prev + 1) % MOTIVATION_QUOTES.length)}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700 text-sm font-semibold text-emerald-300 transition-all shrink-0 cursor-pointer self-start sm:self-center"
                >
                  <RefreshCw className="w-4 h-4" />
                  Refresh Quote
                </button>
              </div>
            </div>

            {/* Top Stats Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              {/* Selected Career */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-teal-500/40 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Selected Career Path</span>
                  <Target className="w-5 h-5 text-emerald-400" />
                </div>
                <p className="text-lg font-bold text-white">{selectedCareer.title}</p>
                <p className="text-xs text-teal-300 mt-1">{selectedCareer.category}</p>
                <button
                  type="button"
                  onClick={() => setActiveTab('gps')}
                  className="mt-3 text-xs font-semibold text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1 cursor-pointer"
                >
                  Open Career GPS <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Daily Missions Progress */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-emerald-500/40 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Daily Missions</span>
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                </div>
                <div className="flex items-baseline justify-between">
                  <p className="text-2xl font-extrabold text-white">{progressPercent}%</p>
                  <span className="text-xs text-slate-400">
                    {completedCount} of {allMissions.length} done
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-800 rounded-full overflow-hidden mt-3">
                  <div
                    className="h-full bg-gradient-to-r from-[#0F766E] to-[#10B981] rounded-full transition-all duration-500"
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              </div>

              {/* Career XP & Badges */}
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 hover:border-amber-500/40 transition-all">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">Career XP</span>
                  <Award className="w-5 h-5 text-amber-400" />
                </div>
                <p className="text-2xl font-extrabold text-amber-400">{xp} XP</p>
                <div className="flex flex-wrap gap-1.5 mt-3">
                  {badges.map((badge) => (
                    <span
                      key={badge}
                      className="px-2 py-0.5 rounded-md bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[11px] font-semibold"
                    >
                      {badge}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Quick Action Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <Map className="w-5 h-5 text-emerald-400" />
                    Today's Next Mission
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    {allMissions.find((m) => !completedTaskIds.includes(m.id))?.title ||
                      'All missions completed for today! You are unstoppable.'}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('gps')}
                  className="self-start px-4 py-2 rounded-xl bg-emerald-500/15 hover:bg-emerald-500/25 border border-emerald-500/30 text-emerald-300 text-xs font-bold cursor-pointer"
                >
                  Go to Daily Missions
                </button>
              </div>

              <div className="p-5 rounded-2xl bg-slate-900/80 border border-slate-800 flex flex-col justify-between gap-4">
                <div>
                  <h3 className="font-bold text-white flex items-center gap-2">
                    <LifeBuoy className="w-5 h-5 text-amber-400" />
                    Stuck or Low on Time?
                  </h3>
                  <p className="text-sm text-slate-300 mt-2">
                    Use Career Rescue Mode to recalculate your roadmap instantly—just like GPS when you take a detour.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab('rescue')}
                  className="self-start px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-amber-300 text-xs font-bold cursor-pointer"
                >
                  Launch Rescue Mode
                </button>
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 2: CAREER DNA (BLOCK 1 - DISCOVER)                           */}
        {/* ================================================================ */}
        {activeTab === 'dna' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Career DNA Discovery</h2>
                <p className="text-sm text-slate-400 mt-1">
                  Tell us where you are right now. No judgment on marks—just clarity.
                </p>
              </div>
              <button
                type="button"
                onClick={loadClass10Demo}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-sm font-bold shadow-lg transition-all cursor-pointer self-start"
              >
                <Sparkles className="w-4 h-4" />
                Load Class 10 Student Demo
              </button>
            </div>

            {/* 5-Step Quick Assessment */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/85 border border-slate-800 space-y-5">
              {/* 1. Stage */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                  1. Current Education Stage
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Class 10', 'Intermediate', 'B.Tech / Degree', 'Undecided'].map((stage) => (
                    <button
                      key={stage}
                      type="button"
                      onClick={() => setCareerDNA((prev) => ({ ...prev, stage, completed: true }))}
                      className={`px-4 py-2 rounded-xl text-sm font-semibold border transition-all cursor-pointer ${
                        careerDNA.stage === stage
                          ? 'bg-[#0F766E] border-emerald-400 text-white'
                          : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                      }`}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </div>

              {/* 2. Favorite Subjects */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                  2. Favorite Subjects (Select any)
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Mathematics', 'Practical Labs', 'Physics', 'Computers', 'Commerce', 'Design'].map((sub) => {
                    const active = careerDNA.subjects.includes(sub);
                    return (
                      <button
                        key={sub}
                        type="button"
                        onClick={() => toggleArrayItem('subjects', sub)}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-emerald-500/20 border-emerald-400 text-emerald-300'
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {sub}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 3. Interests */}
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                  3. Core Interests
                </label>
                <div className="flex flex-wrap gap-2">
                  {['Defence', 'Business', 'Electronics', 'Software / AI', 'Govt. Jobs', 'Not Sure Yet'].map((int) => {
                    const active = careerDNA.interests.includes(int);
                    return (
                      <button
                        key={int}
                        type="button"
                        onClick={() => toggleArrayItem('interests', int)}
                        className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer ${
                          active
                            ? 'bg-amber-500/20 border-amber-400 text-amber-300'
                            : 'bg-slate-800 border-slate-700 text-slate-300 hover:border-slate-500'
                        }`}
                      >
                        {int}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 4 & 5: Study Time & Budget */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                    4. Daily Study Time
                  </label>
                  <div className="flex gap-2">
                    {['30 mins', '60 mins', '120 mins'].map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => setCareerDNA((prev) => ({ ...prev, studyTime: t }))}
                        className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                          careerDNA.studyTime === t
                            ? 'bg-[#0F766E] border-emerald-400 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-emerald-400 mb-2">
                    5. Learning Budget
                  </label>
                  <div className="flex gap-2">
                    {['Zero Budget', 'Low Budget', 'Flexible'].map((b) => (
                      <button
                        key={b}
                        type="button"
                        onClick={() => setCareerDNA((prev) => ({ ...prev, budget: b }))}
                        className={`flex-1 py-2 rounded-xl text-xs sm:text-sm font-semibold border cursor-pointer ${
                          careerDNA.budget === b
                            ? 'bg-[#0F766E] border-emerald-400 text-white'
                            : 'bg-slate-800 border-slate-700 text-slate-300'
                        }`}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* 3 Tailored Career Recommendation Cards */}
            <div>
              <h3 className="text-lg font-bold text-white mb-4">Recommended Career Pathways</h3>
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {CAREER_CATALOGUE.map((career) => {
                  const isSelected = selectedCareerId === career.id;
                  return (
                    <div
                      key={career.id}
                      className={`p-5 rounded-2xl bg-slate-900/90 border flex flex-col justify-between gap-4 transition-all hover:-translate-y-1 ${
                        isSelected ? 'border-emerald-400 shadow-lg shadow-emerald-950/50' : 'border-slate-800'
                      }`}
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                            {career.matchBase}
                          </span>
                          {isSelected && (
                            <span className="text-xs font-bold text-amber-400 flex items-center gap-1">
                              <Check className="w-3.5 h-3.5" /> Active
                            </span>
                          )}
                        </div>

                        <div>
                          <h4 className="text-lg font-bold text-white">{career.title}</h4>
                          <p className="text-xs text-slate-400 mt-1">{career.summary}</p>
                        </div>

                        {/* Eligibility Badge */}
                        <div className="p-2.5 rounded-xl bg-slate-800/80 border border-slate-700/70">
                          <div className="flex items-center gap-1.5 text-[11px] font-bold text-teal-300">
                            <ShieldCheck className="w-3.5 h-3.5" />
                            Eligibility Check
                          </div>
                          <p className="text-xs text-slate-300 mt-0.5">{career.eligibility}</p>
                        </div>

                        {/* Required Skills */}
                        <div className="flex flex-wrap gap-1.5">
                          {career.skills.map((skill) => (
                            <span
                              key={skill}
                              className="px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 text-[11px] font-medium"
                            >
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleSelectCareer(career.id)}
                        className={`w-full py-2.5 rounded-xl text-sm font-bold transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-emerald-500 text-slate-950'
                            : 'bg-[#0F766E] hover:bg-teal-600 text-white'
                        }`}
                      >
                        {isSelected ? 'Selected — View Career GPS' : 'Select This Path'}
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 3: CAREER GPS & UPSKILL (BLOCKS 2 & 3)                       */}
        {/* ================================================================ */}
        {activeTab === 'gps' && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-extrabold text-white">Career GPS: {selectedCareer.title}</h2>
                <p className="text-sm text-slate-400 mt-1">
                  Your step-by-step route tailored for {careerDNA.studyTime}/day & {careerDNA.budget}.
                </p>
              </div>
              <div className="flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 border border-amber-500/30 text-amber-300 text-sm font-bold self-start">
                <Award className="w-4 h-4" />
                {xp} Career XP
              </div>
            </div>

            {/* Active Rescue Banner (if applied) */}
            {rescueBanner && (
              <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/40 flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
                    Adaptive Rescue Route Active
                  </p>
                  <p className="text-sm font-bold text-white">{rescueBanner.title}</p>
                  <p className="text-xs text-slate-300">{rescueBanner.summary}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setRescueBanner(null)}
                  className="text-slate-400 hover:text-white p-1 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Step-by-Step Visual Timeline */}
              <div className="lg:col-span-7 p-5 sm:p-6 rounded-2xl bg-slate-900/85 border border-slate-800">
                <h3 className="text-lg font-bold text-white mb-5 flex items-center gap-2">
                  <Map className="w-5 h-5 text-emerald-400" />
                  Step-by-Step Roadmap
                </h3>
                <div className="relative pl-6 space-y-6 before:content-[''] before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-gradient-to-b before:from-emerald-500 before:via-teal-600 before:to-amber-500">
                  {selectedCareer.roadmap.map((step, index) => (
                    <div key={step.stage} className="relative">
                      <div className="absolute -left-[22px] top-1 w-4 h-4 rounded-full bg-[#0F172A] border-2 border-emerald-400 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                      </div>
                      <div className="p-3.5 rounded-xl bg-slate-800/70 border border-slate-700/70">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                          Step {index + 1} · {step.stage}
                        </span>
                        <h4 className="text-sm font-bold text-white mt-0.5">{step.title}</h4>
                        <p className="text-xs text-slate-300 mt-1">{step.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Today's Daily Missions Checklist */}
              <div className="lg:col-span-5 space-y-6">
                <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/85 border border-slate-800">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="text-lg font-bold text-white">Today's Daily Missions</h3>
                    <span className="text-xs font-bold text-emerald-400">{progressPercent}% Done</span>
                  </div>
                  <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden mb-4">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all duration-500"
                      style={{ width: `${progressPercent}%` }}
                    />
                  </div>

                  <div className="space-y-2.5">
                    {allMissions.map((mission) => {
                      const done = completedTaskIds.includes(mission.id);
                      return (
                        <button
                          key={mission.id}
                          type="button"
                          onClick={() => toggleMission(mission.id)}
                          className={`w-full text-left p-3.5 rounded-xl border flex items-start gap-3 transition-all cursor-pointer ${
                            done
                              ? 'bg-emerald-500/10 border-emerald-500/40'
                              : 'bg-slate-800/70 border-slate-700/70 hover:border-teal-500/50'
                          }`}
                        >
                          {done ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                          ) : (
                            <Circle className="w-5 h-5 text-slate-500 shrink-0 mt-0.5" />
                          )}
                          <div className="flex-1">
                            <p className={`text-sm font-semibold ${done ? 'line-through text-slate-400' : 'text-white'}`}>
                              {mission.title}
                            </p>
                            <div className="flex items-center gap-2 mt-1 text-[11px] text-slate-400">
                              <span>{mission.duration}</span>
                              <span>·</span>
                              <span className="text-teal-300">{mission.skill}</span>
                              <span>·</span>
                              <span className="text-amber-400 font-semibold">+25 XP</span>
                            </div>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* Zero Budget Free Resources */}
            <div className="p-5 sm:p-6 rounded-2xl bg-slate-900/85 border border-slate-800">
              <div className="flex items-center gap-2 mb-4">
                <BookOpen className="w-5 h-5 text-emerald-400" />
                <h3 className="text-lg font-bold text-white">Zero Budget Free Resources</h3>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
                {FREE_RESOURCES.map((res) => (
                  <a
                    key={res.name}
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group p-4 rounded-xl bg-slate-800/70 hover:bg-slate-800 border border-slate-700/70 hover:border-emerald-500/40 transition-all flex flex-col justify-between gap-2"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-sm text-white group-hover:text-emerald-300 transition-colors">
                          {res.name}
                        </span>
                        <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-emerald-400" />
                      </div>
                      <p className="text-xs text-slate-400 mt-1">{res.desc}</p>
                    </div>
                    <span className="self-start px-2 py-0.5 rounded bg-teal-500/15 text-teal-300 text-[10px] font-bold">
                      {res.tag}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================================================================ */}
        {/* TAB 4: CAREER RESCUE MODE (ADAPTIVE RECALCULATION)               */}
        {/* ================================================================ */}
        {activeTab === 'rescue' && (
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-extrabold text-white flex items-center gap-2">
                <LifeBuoy className="w-6 h-6 text-amber-400" />
                Career Rescue Mode
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Life happens. Pick what changed and our AI will recalculate Plan A and Plan B without erasing your progress.
              </p>
            </div>

            {/* Setback Selector Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {SETBACK_OPTIONS.map((item) => {
                const Icon = item.icon;
                const active = selectedSetback?.id === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleGenerateRescue(item)}
                    disabled={rescueLoading}
                    className={`p-4 rounded-2xl border text-left transition-all flex items-start gap-3.5 cursor-pointer ${
                      active
                        ? 'bg-amber-500/15 border-amber-400'
                        : 'bg-slate-900/85 border-slate-800 hover:border-teal-500/50'
                    }`}
                  >
                    <div className="p-2.5 rounded-xl bg-slate-800 text-amber-400 shrink-0">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="font-bold text-sm text-white">{item.label}</p>
                      <p className="text-xs text-slate-400 mt-0.5">{item.desc}</p>
                    </div>
                  </button>
                );
              })}
            </div>

            {/* Loading Indicator */}
            {rescueLoading && (
              <div className="p-8 rounded-2xl bg-slate-900/85 border border-slate-800 text-center space-y-3">
                <RefreshCw className="w-8 h-8 text-emerald-400 animate-spin mx-auto" />
                <p className="text-sm font-semibold text-white">Recalculating your Career GPS with Gemini AI...</p>
                <p className="text-xs text-slate-400">Preserving your {completedCount} completed missions and {xp} XP.</p>
              </div>
            )}

            {/* Side-by-Side Plan A & Plan B */}
            {rescuePlans && !rescueLoading && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-slate-400">
                    {rescueSource === 'gemini'
                      ? 'Generated live by Gemini AI'
                      : 'Offline Rescue Guidance (API unavailable — safe fallback active)'}
                  </span>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                  {[
                    { key: 'planA', label: 'Plan A · Revised Current Path', accent: 'emerald', data: rescuePlans.planA },
                    { key: 'planB', label: 'Plan B · Alternative Pathway', accent: 'amber', data: rescuePlans.planB }
                  ].map(({ key, label, accent, data }) => (
                    <div
                      key={key}
                      className="p-5 sm:p-6 rounded-2xl bg-slate-900/90 border border-slate-700/80 flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-4">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-xs font-bold ${
                            accent === 'emerald'
                              ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-500/30'
                              : 'bg-amber-500/15 text-amber-300 border border-amber-500/30'
                          }`}
                        >
                          {label}
                        </span>
                        <div>
                          <h3 className="text-lg font-bold text-white">{data.title}</h3>
                          <p className="text-sm text-slate-300 mt-1">{data.summary}</p>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-1.5">
                            Transferable Skills Kept
                          </p>
                          <div className="flex flex-wrap gap-1.5">
                            {data.transferableSkills.map((sk, i) => (
                              <span key={i} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-200 text-xs">
                                {sk}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <p className="text-xs font-bold uppercase tracking-wider text-teal-300 mb-1.5">
                            Realistic Next Actions
                          </p>
                          <ul className="space-y-1.5">
                            {data.nextActions.map((act, i) => (
                              <li key={i} className="text-xs sm:text-sm text-slate-300 flex items-start gap-2">
                                <ChevronRight className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                                <span>{act}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleApplyRescuePlan(data, label.split(' · ')[0])}
                        className="w-full py-3 rounded-xl bg-gradient-to-r from-[#0F766E] to-[#10B981] hover:opacity-95 text-white font-bold text-sm shadow-lg transition-all cursor-pointer"
                      >
                        Apply {label.split(' · ')[0]} to Career GPS
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Mobile Bottom Navigation */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-30 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800 flex justify-around py-2 px-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-semibold transition-colors cursor-pointer ${
                active ? 'text-emerald-400 bg-emerald-500/10' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* ================================================================== */}
      {/* FLOATING BACHAO COPILOT (BLOCK 8 - PERSONAL AI CAREER AGENT)       */}
      {/* ================================================================== */}
      <button
        type="button"
        onClick={() => setCopilotOpen(true)}
        className="fixed bottom-20 md:bottom-6 right-4 md:right-6 z-40 flex items-center gap-2.5 px-4 py-3.5 rounded-full bg-gradient-to-r from-[#0F766E] to-[#10B981] text-white font-bold text-sm shadow-2xl shadow-emerald-950/60 hover:scale-105 active:scale-95 transition-all cursor-pointer"
        aria-label="Open Bachao Copilot"
      >
        <MessageSquare className="w-5 h-5" />
        <span className="hidden sm:inline">Bachao Copilot</span>
      </button>

      {copilotOpen && (
        <div className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-xs flex justify-end">
          <div className="w-full max-w-md bg-slate-900 border-l border-slate-800 h-full flex flex-col shadow-2xl">
            {/* Drawer Header */}
            <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-900">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                  <Sparkles className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-bold text-white text-sm">Bachao Copilot</h3>
                  <p className="text-[11px] text-emerald-400">Context: {selectedCareer.title}</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1 bg-slate-800 px-2 py-1 rounded-lg border border-slate-700">
                  <Globe className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={copilotLang}
                    onChange={(e) => setCopilotLang(e.target.value)}
                    aria-label="Select Copilot Language"
                    className="bg-transparent text-xs font-semibold text-white focus:outline-none cursor-pointer"
                  >
                    <option value="English" className="bg-slate-900">English</option>
                    <option value="Hindi" className="bg-slate-900">Hindi</option>
                    <option value="Telugu" className="bg-slate-900">Telugu</option>
                  </select>
                </div>
                <button
                  type="button"
                  onClick={() => setCopilotOpen(false)}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Chat Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {copilotMessages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm whitespace-pre-line ${
                      msg.role === 'user'
                        ? 'bg-[#0F766E] text-white rounded-br-sm'
                        : 'bg-slate-800 text-slate-200 border border-slate-700/70 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              {copilotLoading && (
                <div className="flex justify-start">
                  <div className="bg-slate-800 border border-slate-700/70 rounded-2xl px-4 py-3 text-xs text-emerald-300 flex items-center gap-2">
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    Thinking with your Career DNA...
                  </div>
                </div>
              )}
              <div ref={chatEndRef} />
            </div>

            {/* Quick Prompt Chips */}
            <div className="px-4 py-2 flex gap-2 overflow-x-auto border-t border-slate-800/80">
              {[
                'What should I do today?',
                'Suggest a mini project',
                'How do I prepare with zero budget?'
              ].map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => handleSendCopilot(chip)}
                  className="shrink-0 px-3 py-1.5 rounded-full bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs text-emerald-300 font-medium cursor-pointer"
                >
                  {chip}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendCopilot();
              }}
              className="p-3 border-t border-slate-800 flex gap-2 bg-slate-900"
            >
              <input
                type="text"
                value={copilotInput}
                onChange={(e) => setCopilotInput(e.target.value)}
                placeholder={`Ask Bachao Copilot in ${copilotLang}...`}
                className="flex-1 px-4 py-2.5 rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-400 text-sm focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                disabled={copilotLoading || !copilotInput.trim()}
                className="p-2.5 rounded-xl bg-[#10B981] hover:bg-[#059669] disabled:opacity-50 text-slate-950 font-bold cursor-pointer"
                aria-label="Send message"
              >
                <Send className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}