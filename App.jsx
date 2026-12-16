import React, { useState, useEffect, useRef } from 'react';
import { 
  Terminal as TerminalIcon, Search, Code, Server, Database, Layers, Shield, 
  Cpu, Rocket, Play, ChevronRight, X, ExternalLink, Activity, 
  MessageSquare, Copy, Check, Github, Mail, Globe, LayoutDashboard, ShoppingCart, 
  Key, Sparkles, Filter, Menu, User, Facebook, MessageCircle, PenTool, Coffee, Flame
} from 'lucide-react';

// --- CONSTANTS & DATA ---
const SYSTEM_PERSONA = `You are a Principal Software Architect answering for Constantine at Eulogic Studios. Your tone is authoritative, technical, and concise. You engineer full-stack systems, relational DBs, and fintech pipelines.`;

const ICON_MAP = {
  TerminalIcon, Search, Code, Server, Database, Layers, Shield, Cpu, Rocket, Play, ChevronRight, X, ExternalLink, Activity, MessageSquare, Copy, Check, Github, Mail, Globe, LayoutDashboard, ShoppingCart, Key, Sparkles, Filter, Menu, User, PenTool, Coffee, Flame
};

const FALLBACK_PROJECTS = [
  {
    id: "opsbridge",
    name: "OpsBridge",
    category: "Enterprise ITSM & NOC",
    icon: Server,
    link: "https://opsbridge-mauve.vercel.app/",
    tagline: "\"One platform for IT support, infrastructure visibility and incident response.\" Full-stack IT helpdesk ticketing, SLA governance, and automated network operations center.",
    techStack: ["Django 5.2", "React 19", "TypeScript", "PostgreSQL", "Vercel Services", "Redis", "Celery", "Vercel Blob"],
    highlights: [
      "Polyglot Vercel Services Architecture: Unifies a React 19 + TypeScript SPA with a Django 5.2 REST & WSGI backend, Neon PostgreSQL, and Vercel Blob attachment storage under a single origin.",
      "Automated ITSM & SLA Governance: Rule-based ticket priority engine, business-hours SLA tracking, weighted engineer auto-allocation, TOTP MFA, and immutable audit logging.",
      "Network Monitoring & Incident Correlation: Scheduled 15-minute infrastructure probes (Simulation Mode + allowlisted ICMP/TCP), automated incident deduplication, and a guided outage walkthrough."
    ],
    lifecycle: "TICKET_OR_ALERT ➔ SLA_TRIAGE ➔ AUTO_ALLOCATION ➔ INCIDENT_CORRELATION ➔ RESOLVED_AUDITED",
    entities: ["SupportTicket", "SLAPolicy", "NetworkDevice", "IncidentCorrelation", "AttachmentBlob", "AuditLog"],
    aiSuggestions: [
      "How are the React frontend and Django backend unified via Vercel Services?",
      "Explain the weighted engineer auto-allocation and business-hours SLA engine",
      "How does incident correlation deduplicate cascading network alerts?"
    ]
  },
  {
    id: "errandrun",
    name: "ErrandRun",
    category: "Fintech & Logistics",
    icon: Activity,
    link: "https://errandrun-1-0.vercel.app/",
    tagline: "Mission-critical peer-to-peer campus logistics marketplace with double-entry financial accounting, escrow payouts, and live MapLibre tracking.",
    techStack: ["Next.js 15", "React 19", "Supabase", "PostgreSQL", "Paystack", "MapLibre GL", "Tailwind CSS"],
    highlights: [
      "Institutional Double-Entry Ledger & Escrow: Atomic PostgreSQL RPCs (SUM(DEBITS) = SUM(CREDITS)), immutable POSTED ledgers, global circuit breakers, arrival-gated PIN escrow release, and Paystack NUBAN bank payout flows.",
      "Live Tracking & Verification Pipeline: Real-time campus routing powered by OpenFreeMap & MapLibre GL, strict student/runner KYC verification, and token-secured guest tracking links.",
      "Transactional Outbox & Realtime Comms: PostgreSQL trigger-backed outbox worker with idempotent cron dispatch and Supabase Realtime notifications."
    ],
    lifecycle: "FUNDED_ESCROW ➔ VERIFIED_CLAIMED ➔ LIVE_TRACKED ➔ PIN_RELEASED ➔ NUBAN_SETTLED",
    entities: ["FinancialLedger", "ErrandOrder", "EscrowHold", "RunnerKYCProfile", "OutboxNotification", "CircuitBreaker"],
    aiSuggestions: [
      "How does the double-entry PostgreSQL ledger enforce SUM(DEBITS) = SUM(CREDITS)?",
      "Explain the arrival-gated PIN escrow release and Paystack NUBAN payout flow",
      "How does the transactional outbox pattern guarantee reliable notifications?"
    ]
  },
  {
    id: "referral-monitor",
    name: "Claude Finder",
    category: "Serverless Automation & Telemetry",
    icon: Cpu,
    link: "https://realtime-claude-referral-monitor.vercel.app/",
    tagline: "Real-time multi-source referral scanner and live telemetry dashboard monitoring Reddit RSS and Hacker News with instant Telegram inline push alerts.",
    techStack: ["Node.js", "Vercel Functions", "Vercel Schedules", "Upstash Redis", "Telegram Bot API"],
    highlights: [
      "Event-Driven Cloud & Live Polling: Powered by Vercel Schedules (15-minute cloud scans with idempotent executionId tracking) alongside a 30-second Live Watch browser scanner.",
      "Atomic Deduplication & Rate Safety: Upstash Redis deduplication sets, 15s/60s cooldown locks, HTTP ETag/Last-Modified caching, and 48-hour freshness filtering across feeds.",
      "Instant Push Delivery: Parses Atom/RSS and JSON streams with regex extraction to fire Telegram MarkdownV2 alerts with one-tap claim buttons."
    ],
    lifecycle: "SCHEDULED_TRIGGER ➔ ETAG_POLL ➔ REGEX_EXTRACT ➔ REDIS_DEDUPE ➔ TELEGRAM_DISPATCH",
    entities: ["ReferralRecord", "SourceTelemetry", "RedisCooldownLock", "ETagCacheEntry", "ScheduledExecution"],
    aiSuggestions: [
      "How does Upstash Redis prevent duplicate Telegram alerts across concurrent scans?",
      "Explain the ETag/Last-Modified caching and cooldown lock strategy",
      "How do Vercel Schedules guarantee idempotent 15-minute polling?"
    ]
  },
  {
    id: "influensa",
    name: "Ava Saint — Digital Muse",
    category: "Generative AI & Media",
    icon: Play,
    link: "https://influensa-neon.vercel.app/",
    tagline: "Luxury editorial AI digital persona platform featuring on-demand cinematic video scene generation via the Vercel AI SDK.",
    techStack: ["Next.js 16", "React 19", "Vercel AI SDK", "Tailwind CSS v4", "TypeScript"],
    highlights: [
      "Server-Side Generative Video Pipeline: Long-running Next.js API route (300s maxDuration) orchestrating experimental_generateVideo prompts with consistent character identity preservation.",
      "Editorial Luxury Art Direction: Magazine-grade typography, asymmetric journal grids, grayscale-to-color hover treatments, and multi-scene interactive film selector.",
      "Modern React 19 & Turbopack Delivery: Prerendered static shell with streaming client interactivity and Vercel Analytics instrumentation."
    ],
    lifecycle: "SCENE_SELECT ➔ PROMPT_HYDRATION ➔ AI_VIDEO_SYNTHESIS ➔ STREAM_PLAYBACK",
    entities: ["PersonaProfile", "ScenePromptSpec", "GeneratedMediaAsset", "JournalEntry"],
    aiSuggestions: [
      "How does the /api/generate-video route handle long-running video generation safely?",
      "How is character consistency preserved across multi-scene generative prompts?",
      "Explain the Next.js 16 prerendering and client interactivity split"
    ]
  },
  {
    id: "flavours",
    name: "24/7 Flavours",
    category: "E-Commerce / Food Tech",
    icon: Flame,
    link: "https://24-7-ecru.vercel.app/",
    image: "/24-7-flavours.png",
    tagline: "\"Cravings don't clock out. Neither do we.\" A premium, mobile-first fast-casual urban food and lifestyle ordering platform based in Uyo.",
    techStack: ["Next.js", "React", "Tailwind CSS", "PWA", "Vercel"],
    highlights: [
      "Installable Progressive Web App (PWA): Engineered with a complete web manifest for a native-app-like home screen ordering experience.",
      "Integrated Order Lifecycle Management: Dedicated real-time Live Order Tracker paired with an Admin Command Center for kitchen and dispatch operations.",
      "Optimized E-Commerce UI/UX: High-performance delivery of rich assets, interactive auto-scrolling snack carousels, and localized conversion touchpoints."
    ],
    lifecycle: "MENU_DISCOVERY ➔ BAG_CHECKOUT ➔ KITCHEN_DISPATCH ➔ LIVE_TRACKING ➔ FULFILLED",
    entities: ["MenuCatalog", "OrderRecord", "LiveTrackerPayload", "KitchenQueue", "CustomerSession"],
    aiSuggestions: ["How is the PWA manifest and caching configured?", "Explain the Live Order Tracker synchronization", "How does the Admin Command Center manage dispatch queues?"]
  },
  {
    id: "big-stone-luxury",
    name: "Big Stone Luxury",
    category: "Luxury Fashion / Editorial Web",
    icon: Sparkles,
    link: "https://big-stone-luxury.vercel.app/",
    tagline: "Editorial luxury-fashion storefront for Big Stone Luxury in Uyo, blending modern African elegance with choreographed scroll interactions.",
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    highlights: [
      "Choreographed Scroll Interactions: Opposite-direction scroll-linked lookbook rows with NGN pricing, scroll-driven character reveals, and sticky stacking collection cards.",
      "Config-Driven Editorial Architecture: Typed TypeScript asset and content manifests decouple seasonal photography, pricing, and brand copy from presentation components.",
      "High-Craft Typography & Motion: Pairs Cormorant Garamond and Kanit with GPU-accelerated Framer Motion transitions and SPA edge routing on Vercel."
    ],
    lifecycle: "CAMPAIGN_HERO ➔ SCROLL_LOOKBOOK ➔ BRAND_STORY ➔ STICKY_COLLECTIONS ➔ BESPOKE_INQUIRY",
    entities: ["AssetManifest", "LookbookItem", "CollectionCard", "BrandContentConfig"],
    aiSuggestions: [
      "How are the opposite-direction scroll-linked lookbook rows built with Framer Motion?",
      "Explain the typed config architecture for swapping collections and prices",
      "How do you keep scroll-heavy animations smooth on mobile devices?"
    ]
  },
  {
    id: "wof",
    name: "Word of Faith Portal",
    category: "Enterprise Software",
    icon: LayoutDashboard,
    link: "https://wofs.vercel.app/",
    tagline: "Institutional academic records & multi-role management portal.",
    techStack: ["Next.js", "PostgreSQL", "Supabase", "Tailwind", "Prisma"],
    highlights: [
      "Automated gradebook computation engine handling weighted scores.",
      "Relational database schema with cascading integrity constraints.",
      "4-tier permission model isolating Super Admins, Teachers, Students, and Parents."
    ],
    lifecycle: "ENROLLMENT ➔ TERM_ASSESSMENT ➔ GRADE_ENTRY ➔ AUDIT_LOCK ➔ REPORT_DISPATCH",
    entities: ["AcademicSession", "StudentProfile", "TermRecord", "SubjectGrade", "StaffAccessPolicy"],
    aiSuggestions: ["Explain the 4-tier permission model", "How do you optimize CGPA computation?", "Describe the cascading integrity constraints"]
  },
  {
    id: "demanchy",
    name: "De Manchy's Place",
    category: "E-Commerce",
    icon: ShoppingCart,
    link: "https://de-manchys-place.vercel.app/",
    tagline: "Mobile-first digital food ordering application with conversational checkout routing.",
    techStack: ["Next.js", "React", "Tailwind", "WhatsApp API", "Vercel Edge"],
    highlights: [
      "Zero-signup barrier eliminating user account drop-offs.",
      "Structured URI serialization formatting complex cart selections into WhatsApp slips.",
      "Sub-second mobile load times and instant cart computation."
    ],
    lifecycle: "MENU_BROWSE ➔ CLIENT_CART_SYNC ➔ PAYLOAD_ENCODING ➔ WHATSAPP_DISPATCH",
    entities: ["MenuItemCatalog", "AddonSchema", "CartPayloadState"],
    aiSuggestions: ["How is URI serialization formatted?", "Explain the local-storage cart persistence"]
  },
  {
    id: "mays",
    name: "May's Bites",
    category: "E-Commerce",
    icon: Coffee,
    link: "https://constantine1-web.github.io/mays-bites-/",
    tagline: "High-performance frontend showcase for local culinary enterprise.",
    techStack: ["HTML5", "CSS3", "JavaScript", "GitHub Pages"],
    highlights: [
      "Zero heavy runtime dependencies guaranteeing rapid First Contentful Paint.",
      "Mobile-first responsive grid adapting up to 4K displays with zero layout shift."
    ],
    lifecycle: "REQUEST ➔ EDGE_CACHE_HIT ➔ SUB-SECOND_FCP ➔ DIRECT_INQUIRY",
    entities: ["StaticCatalogIndex", "StructuredRecipeMetadata"],
    aiSuggestions: ["How do you achieve FCP < 0.8s?", "Explain the responsive grid strategy"]
  }
];

const TEMPLATES = [
  "Campus P2P Delivery Marketplace with Paystack",
  "Multi-Tenant Healthcare Clinic Booking Portal",
  "Conversational WhatsApp Ordering Engine"
];

const BENTO_CARDS = [
  {
    icon: Database,
    title: "Schema-First Data Modeling",
    description: "Robust relational foreign keys, cascading safety, and Prisma ORM ensure absolute data integrity across complex historical datasets.",
    color: "bg-sage",
    textColor: "text-ink"
  },
  {
    icon: Shield,
    title: "Role-Based Access Control",
    description: "Strict multi-tenant route guards and permission isolation, preventing unauthorized access across overlapping user cohorts.",
    color: "bg-maroon",
    textColor: "text-white"
  },
  {
    icon: Activity,
    title: "Fintech & Webhook Pipelines",
    description: "Cryptographic HMAC SHA-512 signature validation and idempotent escrow settlement for flawless, secure financial transactions.",
    color: "bg-ink",
    textColor: "text-white"
  }
];

const RATE_CARD = [
  {
    name: "Digital Presence & Landing Pages",
    icon: Globe,
    deliverables: "Next.js frontend, mobile-first Tailwind UI, basic SEO, contact form routing, and fast load optimization. Ideal for local businesses needing a modern storefront.",
    price: "₦150,000"
  },
  {
    name: "E-Commerce & Ordering Platforms",
    icon: ShoppingCart,
    deliverables: "Dynamic product catalogs, shopping cart logic, Paystack checkout integration, and an administrative dashboard for order management.",
    price: "₦350,000"
  },
  {
    name: "Custom Full-Stack Applications",
    icon: Server,
    deliverables: "Complex workflows (like logistics or escrow), Supabase/Neon PostgreSQL architecture, role-based user authentication, and custom data models.",
    price: "₦600,000"
  },
  {
    name: "UI/UX Prototyping",
    icon: PenTool,
    deliverables: "High-fidelity interactive design systems and user journey mapping prior to code execution.",
    price: "₦90,000"
  }
];

// --- SVGs for Hand-Drawn aesthetic ---
const TapeSVG = ({ className }) => (
  <svg className={className} viewBox="0 0 100 30" preserveAspectRatio="none" fill="currentColor">
    <path d="M0 5 Q 5 0, 10 5 T 20 2 T 30 5 T 40 2 T 50 6 T 60 2 T 70 5 T 80 1 T 90 4 T 100 2 L 100 28 Q 95 30, 90 28 T 80 30 T 70 27 T 60 30 T 50 27 T 40 30 T 30 27 T 20 29 T 10 26 T 0 29 Z" />
  </svg>
);

const ScribbleUnderline = ({ className }) => (
  <svg className={className} viewBox="0 0 200 20" preserveAspectRatio="none" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
    <path d="M5 15 Q 50 5, 100 12 T 195 10" />
  </svg>
);

// --- UTILS ---
// Calls the serverless proxy (/api/gemini) so the Gemini key never reaches the browser.
const callGeminiAPI = async (prompt, systemInstruction, retries = 3) => {
  const payload = { prompt, systemInstruction };

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      const response = await fetch('/api/gemini', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (response.status === 429) {
        if (attempt === retries) throw new Error("Rate limit exceeded.");
        await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
        continue;
      }
      if (!response.ok) {
        const err = await response.json().catch(() => ({}));
        throw new Error(err.error || `API Error: ${response.status}`);
      }
      const data = await response.json();
      return data.text;
    } catch (error) {
      if (attempt === retries) throw error;
      await new Promise(r => setTimeout(r, Math.pow(2, attempt) * 1000));
    }
  }
};

// --- COMPONENTS ---

const ArchitectureModal = ({ project, onClose }) => {
  const [question, setQuestion] = useState("");
  const [chat, setChat] = useState([]);
  const [loading, setLoading] = useState(false);
  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chat]);

  const askQuestion = async (q) => {
    if (!q.trim() || loading) return;
    const newChat = [...chat, { type: 'user', text: q }];
    setChat(newChat);
    setQuestion("");
    setLoading(true);

    const context = `Context: Analyzing project '${project.name}'. Highlights: ${project.highlights.join(', ')}. Tech Stack: ${project.techStack.join(', ')}. DB Entities: ${project.entities.join(', ')}. Lifecycle: ${project.lifecycle}.`;
    const prompt = `${context}\n\nQuestion: ${q}`;

    try {
      const response = await callGeminiAPI(prompt, SYSTEM_PERSONA);
      setChat([...newChat, { type: 'ai', text: response }]);
    } catch (error) {
      setChat([...newChat, { type: 'error', text: error.message }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-2 sm:p-4 md:p-6 backdrop-blur-sm bg-ink/40">
      <div className="relative w-full max-w-5xl max-h-[95vh] bg-paper border-4 border-ink rough-border shadow-drawn-lg flex flex-col md:flex-row bg-paper-texture overflow-y-auto md:overflow-hidden">
        {/* Tape decoration */}
        <TapeSVG className="absolute -top-3 left-1/2 -translate-x-1/2 w-32 h-8 text-mustard z-20 drop-shadow-md rotate-2 hidden md:block" />
        
        <button onClick={onClose} className="absolute top-2 right-2 md:top-4 md:right-4 text-ink hover:text-rust z-10 p-2 bg-white rounded-full border-2 border-ink shadow-drawn transition-transform hover:-translate-y-1 sticky md:fixed">
          <X className="w-5 h-5" />
        </button>

        {/* Left: Architecture Details */}
        <div className="flex-1 md:overflow-y-auto p-5 md:p-8 border-b-4 md:border-b-0 md:border-r-4 border-ink shrink-0">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded bg-mustard border-2 border-ink text-ink font-handwriting text-lg font-bold mb-6 rotate-[-2deg] shadow-drawn">
            {project.category}
          </div>
          <h2 className="text-4xl font-display font-bold text-ink mb-2">{project.name}</h2>
          <p className="text-ink/70 font-semibold mb-6">{project.tagline}</p>
          
          {project.link && (
            <a href={project.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-5 py-2.5 bg-rust text-white font-bold rounded-lg border-2 border-ink hover:bg-rust/90 transition-transform shadow-drawn hover:translate-x-1 hover:translate-y-1 hover:shadow-none mb-8 text-sm">
              <ExternalLink className="w-4 h-4" /> Visit Live Site
            </a>
          )}
          
          <div className="space-y-8 font-sans">
            <section>
              <h3 className="text-xl font-display font-bold text-ink mb-4 flex items-center gap-2">
                <Layers className="w-6 h-6 text-rust" /> State Machine & Lifecycle
              </h3>
              <div className="bg-white p-4 rounded-xl border-2 border-ink shadow-drawn text-sm text-ink/80 font-mono">
                {project.lifecycle.split(' ➔ ').map((step, i, arr) => (
                  <span key={i}>
                    {step}
                    {i < arr.length - 1 && <span className="text-mustard mx-2 font-bold text-lg">➔</span>}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-display font-bold text-ink mb-4 flex items-center gap-2">
                <Database className="w-6 h-6 text-coral" /> Core Data Entities
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.entities.map(ent => (
                  <span key={ent} className="px-3 py-1 bg-sage border-2 border-ink rounded font-handwriting text-lg text-ink shadow-drawn">
                    {ent}
                  </span>
                ))}
              </div>
            </section>

            <section>
              <h3 className="text-xl font-display font-bold text-ink mb-4 flex items-center gap-2">
                <Shield className="w-6 h-6 text-rust" /> Engineering Highlights
              </h3>
              <ul className="space-y-3">
                {project.highlights.map((highlight, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-ink/80 font-medium text-sm">
                    <Check className="w-5 h-5 text-mustard shrink-0 stroke-[3px]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>

        {/* Right: Embedded Ask Gemini */}
        <div className="w-full md:w-[450px] flex flex-col bg-white shrink-0 min-h-[500px] md:min-h-0">
          <div className="p-4 md:p-5 border-b-4 border-ink bg-sage flex items-center gap-3">
            <div className="w-8 h-8 md:w-10 md:h-10 rounded-full bg-white border-2 border-ink flex items-center justify-center shadow-drawn shrink-0">
              <PenTool className="w-4 h-4 md:w-5 md:h-5 text-ink" />
            </div>
            <div>
              <h3 className="text-lg md:text-xl font-handwriting font-bold text-ink leading-tight">Architect's Notepad</h3>
              <p className="text-xs md:text-sm text-ink/60 font-sans font-semibold">Gemini AI Connected</p>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 md:p-5 space-y-4 md:space-y-5 bg-paper-texture">
            {chat.length === 0 && (
              <div className="space-y-3">
                <p className="text-sm font-bold text-ink/70 mb-4">Select a question or ask anything about this system's architecture.</p>
                {project.aiSuggestions.map((sug, i) => (
                  <button 
                    key={i} 
                    onClick={() => askQuestion(sug)}
                    className="w-full text-left px-4 py-3 rounded bg-white border-2 border-ink shadow-drawn hover:-translate-y-1 transition-transform text-sm font-semibold text-ink"
                  >
                    {sug}
                  </button>
                ))}
              </div>
            )}
            {chat.map((msg, i) => (
              <div key={i} className={`flex ${msg.type === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] rounded-lg p-3 text-sm font-semibold border-2 border-ink shadow-drawn ${
                  msg.type === 'user' ? 'bg-mustard text-ink' : 
                  msg.type === 'error' ? 'bg-red-200 text-red-900' : 
                  'bg-white text-ink'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {loading && (
              <div className="flex justify-start">
                <div className="bg-white border-2 border-ink shadow-drawn rounded-lg p-3 text-sm font-bold text-ink flex items-center gap-2">
                  <Sparkles className="w-4 h-4 animate-spin text-mustard" /> Drafting response...
                </div>
              </div>
            )}
            <div ref={chatEndRef} />
          </div>

          <div className="p-4 border-t-4 border-ink bg-white">
            <form onSubmit={(e) => { e.preventDefault(); askQuestion(question); }} className="relative">
              <input 
                type="text" 
                value={question}
                onChange={e => setQuestion(e.target.value)}
                placeholder="Jot down a question..."
                disabled={loading}
                className="w-full bg-paper border-2 border-ink rounded py-3 pl-4 pr-12 font-handwriting text-xl text-ink placeholder-ink/40 focus:outline-none focus:bg-white shadow-drawn disabled:opacity-50 transition-colors"
              />
              <button 
                type="submit" 
                disabled={loading || !question.trim()}
                className="absolute right-2 top-2 p-2 bg-rust hover:bg-rust/90 text-white rounded disabled:opacity-50 transition-colors border-2 border-ink"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

// --- MAIN APP COMPONENT ---
export default function App() {
  const [activeModalProject, setActiveModalProject] = useState(null);

  const [scoperInput, setScoperInput] = useState('');
  const [scoperResult, setScoperResult] = useState('');
  const [scoperLoading, setScoperLoading] = useState(false);

  const [projects, setProjects] = useState([]);
  const [appStatus, setAppStatus] = useState('booting'); 
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const fetchContentfulProjects = async () => {
      const SPACE_ID = import.meta.env?.VITE_CONTENTFUL_SPACE_ID || '';
      const ACCESS_TOKEN = import.meta.env?.VITE_CONTENTFUL_ACCESS_TOKEN || '';
      
      if (!SPACE_ID || !ACCESS_TOKEN) {
        setProjects(FALLBACK_PROJECTS);
        setTimeout(() => setAppStatus('ready'), 800);
        return;
      }

      try {
        const res = await fetch(`https://cdn.contentful.com/spaces/${SPACE_ID}/environments/master/entries?content_type=project`, {
          headers: { Authorization: `Bearer ${ACCESS_TOKEN}` }
        });
        if (!res.ok) throw new Error("Contentful fetch failed");
        
        const data = await res.json();
        
        const mappedProjects = data.items.map(item => {
          const fields = item.fields;
          return {
            id: fields.id || item.sys.id,
            name: fields.name,
            category: fields.category,
            icon: ICON_MAP[fields.icon] || Activity,
            link: fields.link,
            image: fields.image,
            tagline: fields.tagline,
            techStack: fields.techStack || [],
            highlights: fields.highlights || [],
            lifecycle: fields.lifecycle,
            entities: fields.entities || [],
            aiSuggestions: fields.aiSuggestions || []
          };
        });
        setProjects(mappedProjects.length ? mappedProjects : FALLBACK_PROJECTS);
      } catch (err) {
        console.error("Failed fetching Contentful projects:", err);
        setProjects(FALLBACK_PROJECTS);
      } finally {
        setTimeout(() => setAppStatus('ready'), 800);
      }
    };
    
    fetchContentfulProjects();
  }, []);

  const generateTechSpec = async () => {
    if (!scoperInput.trim() || scoperLoading) return;
    setScoperLoading(true);
    setScoperResult('');
    
    const prompt = `You are a Principal Software Architect at Eulogic Studios. A potential client wants to build the following project:
"${scoperInput}"

Generate a high-level, impressive 4-part architectural blueprint that demonstrates expertise, but DO NOT give them every single detail needed to build it themselves. The goal is to impress them so they hire you. Keep the 'secret sauce' hidden. 
Make sure you emphasize that they need an expert architect to pull this off securely and efficiently. All roads must lead back to hiring you.

Required sections:
1. High-Level Architecture Strategy (Impressive but high-level).
2. Core Database Entities (Give a taste of the complexity).
3. Critical Edge Cases (Highlight severe risks if they don't hire an expert).
4. Estimated Timeline & Next Steps (Call to action to contact Eulogic Studios).

Format the output cleanly in Markdown.`;

    try {
      const result = await callGeminiAPI(prompt, SYSTEM_PERSONA);
      setScoperResult(result);
    } catch (err) {
      setScoperResult(`Error: ${err.message}`);
    } finally {
      setScoperLoading(false);
    }
  };

  if (appStatus === 'booting') {
    return (
      <div className="min-h-screen bg-paper flex flex-col items-center justify-center relative overflow-hidden bg-paper-texture">
        <div className="flex flex-col items-center gap-6 z-10 p-12 bg-white border-4 border-ink shadow-drawn-lg rough-border rotate-2">
          <TerminalIcon className="w-12 h-12 text-rust animate-bounce" strokeWidth={3} />
          <span className="text-ink text-4xl font-display font-black tracking-widest">EULOGIC<br/>STUDIOS</span>
          <div className="text-ink/60 font-handwriting text-2xl mt-4 flex items-center gap-2">
            Sketching blueprints... <PenTool className="w-5 h-5 animate-pulse" />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-paper text-ink selection:bg-mustard selection:text-white relative overflow-x-hidden pb-12">
      
      {/* Navbar */}
      <header className="fixed inset-x-0 top-0 z-40 bg-paper/95 border-b-4 border-ink backdrop-blur-sm pt-4 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between relative">
          <a href="#" className="relative inline-flex items-center gap-3 group">
            <div className="w-12 h-12 bg-ink border-2 border-ink rounded-lg overflow-hidden shadow-drawn group-hover:translate-y-1 transition-transform flex items-center justify-center p-1.5">
              <img src="/logo.png" alt="Eulogic Studios" className="w-full h-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-display font-black text-2xl text-ink leading-none">Eulogic</span>
              <span className="font-handwriting text-rust text-lg leading-none mt-1">Studios</span>
            </div>
          </a>

          <div className="hidden md:flex gap-10 text-lg font-bold font-sans items-center mt-2">
            <a href="#hero" className="hover:text-rust transition-colors relative group">
              Home
              <ScribbleUnderline className="absolute -bottom-2 left-0 w-full h-3 text-mustard opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="#systems" className="hover:text-rust transition-colors relative group">
              Systems
              <ScribbleUnderline className="absolute -bottom-2 left-0 w-full h-3 text-mustard opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="#capabilities" className="hover:text-rust transition-colors relative group">
              Capabilities
              <ScribbleUnderline className="absolute -bottom-2 left-0 w-full h-3 text-mustard opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
            <a href="#rates" className="hover:text-rust transition-colors relative group">
              Rates
              <ScribbleUnderline className="absolute -bottom-2 left-0 w-full h-3 text-mustard opacity-0 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>

          <div className="flex gap-4 items-center">
            {/* User mentioned: "Will have to link a calendy account for this 'Book a call' section to work for me." So using a placeholder link for now */}
            <a href="https://calendly.com/edidiongakpan1420/30min" target="_blank" rel="noreferrer" className="hidden sm:flex relative items-center justify-center px-6 py-2.5 font-display font-bold text-lg bg-mustard text-ink border-2 border-ink hover:bg-amber-400 transition-colors shadow-drawn">
              Book A Call
              <TapeSVG className="absolute -top-3 -left-4 w-12 h-6 text-coral opacity-80 -rotate-12" />
              <TapeSVG className="absolute -bottom-3 -right-4 w-12 h-6 text-coral opacity-80 rotate-12" />
            </a>
            <button onClick={() => setMenuOpen(!menuOpen)} className="md:hidden p-2 text-ink">
              {menuOpen ? <X className="w-8 h-8"/> : <Menu className="w-8 h-8"/>}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="fixed inset-0 z-30 bg-paper pt-32 px-6 flex flex-col gap-8">
          <a href="#hero" onClick={() => setMenuOpen(false)} className="text-4xl font-display font-black text-ink">Home</a>
          <a href="#systems" onClick={() => setMenuOpen(false)} className="text-4xl font-display font-black text-ink">Systems</a>
          <a href="#capabilities" onClick={() => setMenuOpen(false)} className="text-4xl font-display font-black text-ink">Capabilities</a>
          <a href="#rates" onClick={() => setMenuOpen(false)} className="text-4xl font-display font-black text-ink">Rates</a>
          <a href="https://calendly.com/edidiongakpan1420/30min" target="_blank" rel="noreferrer" onClick={() => setMenuOpen(false)} className="mt-8 text-2xl font-handwriting bg-mustard px-6 py-4 border-4 border-ink shadow-drawn text-center w-fit">
            Book A Call (Calendly)
          </a>
        </div>
      )}

      {/* Hero Section */}
      <section id="hero" className="pt-32 md:pt-48 pb-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-16 items-center">
        <div className="relative order-2 lg:order-1">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-rust border-2 border-ink text-white font-handwriting text-base md:text-xl font-bold mb-6 md:mb-8 shadow-drawn rotate-[-2deg]">
            Available for software engineering contracts <PenTool className="w-4 h-4"/>
          </div>
          <h1 className="text-5xl md:text-7xl font-display font-black text-ink leading-[1.1] mb-6">
            Architecting <br/>
            <span className="relative inline-block mt-2 text-rust">
              Resilient Systems.
              <ScribbleUnderline className="absolute -bottom-4 left-0 w-full h-6 text-mustard/80" />
            </span>
          </h1>
          <p className="text-lg md:text-xl font-semibold font-sans text-ink/90 mb-10 max-w-xl leading-relaxed mt-8">
            Full-stack engineer and systems architect specializing in production Next.js applications, high-integrity PostgreSQL schemas, and secure Fintech pipelines. Turning complex logic into fast, resilient software.
          </p>
          <div className="flex flex-col sm:flex-row flex-wrap gap-4 md:gap-6 font-display font-bold">
            <a href="#systems" className="px-6 py-3 md:px-8 md:py-4 text-center bg-rust text-white rounded-lg border-2 border-ink hover:bg-rust/90 transition-transform shadow-drawn hover:translate-x-1 hover:translate-y-1 hover:shadow-none text-base md:text-lg">
              View My Work
            </a>
            <a href="#ai-scoper" className="px-6 py-3 md:px-8 md:py-4 justify-center bg-white text-ink rounded-lg border-2 border-ink hover:bg-gray-50 transition-transform shadow-drawn hover:translate-x-1 hover:translate-y-1 hover:shadow-none text-base md:text-lg flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-mustard" /> Project Scoper
            </a>
          </div>
        </div>

        {/* Profile Photo Frame */}
        <div className="relative order-1 lg:order-2 flex justify-center">
          <div className="relative bg-white p-4 pb-12 border-2 border-ink shadow-drawn-lg w-full max-w-md rotate-3 transition-transform hover:rotate-1">
            <TapeSVG className="absolute -top-4 left-1/2 -translate-x-1/2 w-32 h-8 text-sage z-10" />
            <div className="bg-paper border-2 border-ink w-full aspect-[4/5] overflow-hidden">
               <img src="/profile.png" alt="Edidiong Akpan" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-3 w-full left-0 text-center">
              <p className="font-handwriting text-2xl text-ink font-bold">Full-Stack Maestro</p>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities (Bento) */}
      <section id="capabilities" className="py-24 border-y-4 border-ink bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-black text-ink mb-4 relative inline-block">
              Core Architectural Pillars
              <ScribbleUnderline className="absolute -bottom-3 left-0 w-full h-4 text-rust" />
            </h2>
            <p className="text-xl font-handwriting text-ink/80 mt-6 max-w-2xl">Engineering principles that guarantee performance, security, and absolute reliability.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            {BENTO_CARDS.map((card, i) => (
              <div key={i} className={`p-8 border-4 border-ink shadow-drawn-lg relative transition-transform hover:-translate-y-2 ${card.color} ${card.textColor} rough-border ${i%2===0 ? 'rotate-[-1deg]' : 'rotate-[2deg]'}`}>
                <TapeSVG className={`absolute -top-4 left-6 w-16 h-6 ${i%2===0 ? 'text-mustard' : 'text-sage'}`} />
                <div className={`w-14 h-14 ${card.textColor === 'text-white' ? 'bg-white/20' : 'bg-white'} border-2 border-ink rounded-full flex items-center justify-center mb-6 shadow-drawn`}>
                  <card.icon className={`w-7 h-7 ${card.textColor === 'text-white' ? 'text-white' : 'text-ink'}`} />
                </div>
                <h3 className="text-2xl font-display font-bold mb-4">{card.title}</h3>
                <p className="font-semibold font-sans text-sm md:text-base leading-relaxed opacity-95">{card.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Systems Grid */}
      <section id="systems" className="py-24 bg-paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-20">
            <h2 className="text-4xl md:text-5xl font-display font-black text-ink mb-4 relative inline-block">
              Verified Systems
              <TapeSVG className="absolute -bottom-2 -right-12 w-20 h-6 text-mustard rotate-6" />
            </h2>
            <p className="text-xl font-handwriting text-ink/80 mt-6 max-w-2xl">A roster of deployed platforms showcasing complex state management and secure pipelines.</p>
          </div>

          <div className="space-y-24">
            {projects.map((project, index) => (
              <div key={project.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center`}>
                
                {/* Project Card with Screenshot */}
                <div className="w-full lg:w-1/2 relative">
                  <div className={`bg-white p-5 border-4 border-ink shadow-drawn-lg relative ${index % 2 === 0 ? 'rotate-[-1deg]' : 'rotate-[1deg]'}`}>
                    <TapeSVG className="absolute -top-4 left-1/2 -translate-x-1/2 w-24 h-8 text-coral opacity-90" />
                    
                    {/* Top bar: Project info */}
                    <div className="flex items-start gap-4 mb-4">
                      <project.icon className="w-10 h-10 text-rust shrink-0" strokeWidth={1.5} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between">
                          <h3 className="text-2xl font-display font-black text-ink leading-tight">{project.name}</h3>
                          <span className="text-ink font-display font-black text-4xl opacity-10">{String(index + 1).padStart(2, '0')}</span>
                        </div>
                        <div className="text-sm font-bold text-rust font-handwriting uppercase tracking-wider">{project.category}</div>
                      </div>
                    </div>

                    {/* Browser Frame with Screenshot */}
                    <div className="border-2 border-ink rounded-lg overflow-hidden">
                      {/* Browser Chrome */}
                      <div className="bg-ink px-3 py-2 flex items-center gap-2">
                        <div className="flex gap-1.5">
                          <div className="w-2.5 h-2.5 rounded-full bg-rust"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-mustard"></div>
                          <div className="w-2.5 h-2.5 rounded-full bg-green-500"></div>
                        </div>
                        <div className="flex-1 bg-white/10 rounded px-3 py-0.5 text-white/50 text-xs font-mono truncate ml-2">
                          {project.link}
                        </div>
                      </div>
                      {/* Screenshot */}
                      <div className="aspect-[16/10] bg-paper overflow-hidden">
                        <img 
                          src={project.image || `https://image.thum.io/get/width/800/crop/500/${project.link}`} 
                          alt={`${project.name} preview`}
                          className={`w-full h-full ${project.image ? 'object-cover object-center' : 'object-cover object-top'}`}
                          loading="lazy"
                        />
                      </div>
                    </div>

                    {/* Tech Stack */}
                    <div className="mt-4 flex flex-wrap gap-2">
                      {project.techStack.slice(0, 4).map(tech => (
                        <span key={tech} className="px-3 py-1 bg-paper border-2 border-ink shadow-[2px_2px_0_0_#1a1210] text-xs font-bold text-ink">
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Details */}
                <div className="w-full lg:w-1/2 space-y-4 md:space-y-6">
                  <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-rust border-2 border-ink text-white font-handwriting text-lg md:text-xl font-bold shadow-drawn rotate-[-1deg]">
                    Project Case Study
                  </div>
                  <h3 className="text-4xl md:text-5xl font-display font-black text-ink">{project.name}</h3>
                  <p className="text-base md:text-lg font-semibold font-sans text-ink/90 leading-relaxed">{project.tagline}</p>
                  
                  <ul className="space-y-3 md:space-y-4 my-6 md:my-8">
                    {project.highlights.slice(0, 2).map((h, i) => (
                      <li key={i} className="flex items-start gap-3 font-bold text-ink text-sm md:text-base">
                        <Check className="w-5 h-5 md:w-6 md:h-6 text-rust shrink-0 stroke-[3px]" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-col sm:flex-row gap-4 pt-2 md:pt-4">
                    <button 
                      onClick={() => setActiveModalProject(project)}
                      className="justify-center px-4 py-3 md:px-6 md:py-3 bg-rust text-white font-display font-bold text-base md:text-lg border-2 border-ink shadow-drawn hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2"
                    >
                      <Layers className="w-5 h-5"/> Read Blueprint
                    </button>
                    {project.link && (
                      <a href={project.link} target="_blank" rel="noreferrer" className="justify-center px-4 py-3 md:px-6 md:py-3 bg-white text-ink font-display font-bold text-base md:text-lg border-2 border-ink shadow-drawn hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-2">
                        Live Site <ExternalLink className="w-5 h-5"/>
                      </a>
                    )}
                  </div>
                </div>

              </div>
            ))}
          </div>

        </div>
      </section>

      {/* Rate Card */}
      <section id="rates" className="py-24 bg-paper-texture">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-16">
            <h2 className="text-4xl md:text-5xl font-display font-black text-ink mb-4 relative inline-block">
              Rate Card
              <ScribbleUnderline className="absolute -bottom-3 left-0 w-full h-4 text-rust" />
            </h2>
            <p className="text-xl font-handwriting text-ink/80 mt-6 max-w-2xl">
              Web &amp; Software Engineering. For web builds, pricing is based on the complexity of the database architecture and third-party integrations (like Paystack or custom admin panels).
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {RATE_CARD.map((tier, i) => (
              <div key={tier.name} className={`relative flex flex-col bg-white p-6 border-4 border-ink shadow-drawn-lg rough-border transition-transform hover:-translate-y-2 ${i % 2 === 0 ? 'rotate-[-1deg]' : 'rotate-[1deg]'}`}>
                <TapeSVG className={`absolute -top-4 left-6 w-16 h-6 ${i % 2 === 0 ? 'text-mustard' : 'text-sage'}`} />
                <div className="w-12 h-12 bg-paper border-2 border-ink rounded-full flex items-center justify-center mb-4 shadow-drawn">
                  <tier.icon className="w-6 h-6 text-rust" />
                </div>
                <h3 className="text-2xl font-display font-black text-ink mb-3">{tier.name}</h3>
                <p className="font-sans font-semibold text-sm text-ink/80 leading-relaxed flex-1">{tier.deliverables}</p>
                <div className="mt-6 pt-4 border-t-4 border-ink">
                  <div className="font-handwriting text-lg text-ink/60">{tier.price ? 'Starting from' : 'Pricing'}</div>
                  <div className="text-3xl font-display font-black text-rust">{tier.price || 'Custom Quote'}</div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <a href="https://calendly.com/edidiongakpan1420/30min" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 px-8 py-4 bg-mustard text-ink font-display font-bold text-lg border-2 border-ink shadow-drawn hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
              Get a Custom Quote <ChevronRight className="w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* AI Scoper - Drafting Notebook Style */}
      <section id="ai-scoper" className="py-24 border-y-4 border-ink bg-cream relative">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cream-paper.png')] opacity-30 pointer-events-none"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-display font-black text-ink mb-6">
              AI Blueprint Scoper
            </h2>
            <p className="text-2xl font-handwriting text-ink/90 max-w-2xl mx-auto">
              Got an idea? Describe your business problem below, and I'll sketch a high-level architectural blueprint right on this notepad.
            </p>
          </div>

          <div className="bg-white border-4 border-ink shadow-drawn-lg p-6 md:p-10 relative rough-border">
            <TapeSVG className="absolute -top-4 left-1/2 -translate-x-1/2 w-48 h-8 text-sage" />
            
            <div className="mb-6 flex flex-wrap gap-2 items-center">
              <span className="font-handwriting text-xl text-ink font-bold mr-2">Try a preset:</span>
              {TEMPLATES.map((tmpl, i) => (
                <button 
                  key={i} 
                  onClick={() => setScoperInput(tmpl)}
                  className="px-3 py-1 bg-paper border-2 border-ink text-sm font-bold text-ink hover:bg-mustard transition-colors shadow-[2px_2px_0_0_#292524] rounded-sm"
                >
                  {tmpl}
                </button>
              ))}
            </div>

            <textarea 
              value={scoperInput}
              onChange={e => setScoperInput(e.target.value)}
              placeholder="Jot down your project requirements, target audience, and key features..."
              className="w-full h-40 md:h-48 bg-paper border-2 border-ink p-4 md:p-6 font-handwriting text-xl md:text-2xl text-ink placeholder-ink/40 focus:outline-none focus:bg-white transition-colors resize-none shadow-inner leading-relaxed mb-6 bg-[url('https://www.transparenttextures.com/patterns/lined-paper.png')]"
              style={{ lineHeight: '2rem' }}
            />

            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <span className="hidden sm:inline"></span>
              <button 
                onClick={generateTechSpec}
                disabled={!scoperInput.trim() || scoperLoading}
                className="w-full sm:w-auto justify-center px-6 py-3 md:px-8 md:py-4 bg-rust text-white font-display font-bold text-lg md:text-xl border-2 border-ink shadow-drawn hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all disabled:opacity-50 flex items-center gap-2"
              >
                {scoperLoading ? <PenTool className="w-6 h-6 animate-pulse" /> : <Sparkles className="w-6 h-6" />}
                {scoperLoading ? 'Drafting...' : 'Generate Blueprint'}
              </button>
            </div>
          </div>

          {scoperResult && (
            <div className="mt-12 bg-[#fefce8] border-4 border-ink p-8 md:p-12 shadow-drawn-lg relative rough-border transform rotate-1">
              <TapeSVG className="absolute -top-4 -right-4 w-32 h-8 text-coral rotate-[25deg]" />
              
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-10 gap-4 border-b-4 border-ink pb-6">
                <h3 className="text-3xl font-display font-black text-ink">Architect's Notes</h3>
                <div className="flex flex-wrap gap-3">
                  <button onClick={() => navigator.clipboard.writeText(scoperResult)} className="flex items-center gap-2 font-bold font-sans text-sm bg-white border-2 border-ink px-4 py-2 shadow-drawn hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
                    <Copy className="w-4 h-4" /> Copy Text
                  </button>
                  <a href={`https://wa.me/2347044732970?text=${encodeURIComponent("Hey Constantine, let's discuss this blueprint!\n\n" + scoperResult)}`} target="_blank" rel="noreferrer" className="flex items-center gap-2 font-bold font-sans text-sm bg-[#25D366] text-ink border-2 border-ink px-4 py-2 shadow-drawn hover:translate-x-0.5 hover:translate-y-0.5 hover:shadow-none">
                    <MessageCircle className="w-4 h-4" /> WhatsApp
                  </a>
                </div>
              </div>
              
              {/* Markdown Content styling for notebook */}
              <div className="prose prose-lg prose-headings:font-display prose-headings:font-black prose-p:font-sans prose-p:font-bold prose-p:leading-relaxed prose-li:font-sans prose-li:font-bold text-ink max-w-none whitespace-pre-wrap">
                {scoperResult}
              </div>
            </div>
          )}

        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="py-20 bg-maroon border-t-4 border-ink relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 relative z-10 text-center">
          <h2 className="text-4xl md:text-5xl font-display font-black text-white mb-10">
            Let's build something brilliant.
          </h2>
          <div className="flex justify-center gap-6 mb-16 flex-wrap">
            <a href="https://mail.google.com/mail/?view=cm&to=eulogicstudiosltd@gmail.com&su=Let's%20Work%20Together" target="_blank" rel="noreferrer" className="px-8 py-4 bg-mustard text-ink font-display font-bold text-xl border-4 border-ink shadow-[6px_6px_0_0_#1a1210] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-3">
              <Mail className="w-6 h-6" /> Email Me
            </a>
            <a href="https://wa.me/2347044732970" target="_blank" rel="noreferrer" className="px-8 py-4 bg-[#25D366] text-ink font-display font-bold text-xl border-4 border-ink shadow-[6px_6px_0_0_#1a1210] hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all flex items-center gap-3">
              <MessageCircle className="w-6 h-6" /> WhatsApp
            </a>
          </div>

          <div className="flex justify-center items-center gap-6 md:gap-10 text-white/90 font-handwriting text-xl md:text-2xl flex-wrap mb-10">
            <a href="https://github.com/Constantine1-web" target="_blank" rel="noreferrer" className="hover:text-mustard transition-colors flex items-center gap-2"><Github className="w-6 h-6"/> GitHub</a>
            <a href="https://www.facebook.com/profile.php?id=61582485633812" target="_blank" rel="noreferrer" className="hover:text-mustard transition-colors flex items-center gap-2"><Facebook className="w-6 h-6"/> Facebook</a>
            <a href="#hero" className="hover:text-mustard transition-colors flex items-center gap-2"><Globe className="w-6 h-6"/> eulogic.studios</a>
          </div>
          
          <div className="border-t-4 border-white/10 pt-10 mt-10">
            <p className="font-sans font-bold text-white/60 text-sm">
              &copy; {new Date().getFullYear()} Eulogic Studios. All rights reserved. <br/>
              Handcrafted with React, Tailwind & Gemini API.
            </p>
          </div>
        </div>
      </footer>

      {/* Modal Render */}
      {activeModalProject && (
        <ArchitectureModal 
          project={activeModalProject} 
          onClose={() => setActiveModalProject(null)} 
        />
      )}
    </div>
  );
}
