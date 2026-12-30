// import { useState } from 'react';
// import Navbar from '@/components/Navbar';
// import Footer from '@/components/Footer';
// import { ExternalLink, Bot, FileText, Mail, Calculator, MessageSquare, Brain, BarChart3, BookOpen, Shield, Eye } from 'lucide-react';
// import { Button } from '@/components/ui/button';

// const categories = ['All', 'Agentic AI', 'Chatbots', 'NLP', 'Data Analysis', 'Automation'];

// const projects = [
//   {
//     title: 'User Activity Tracking & Productivity Analysis',
//     category: 'Agentic AI',
//     icon: BarChart3,
//     description: 'Autonomous AI agent that integrates and analyzes user activity data from TimeDoctor and Jira to evaluate task productivity across projects and users.',
//     details: [
//       'Designed data pipeline to merge multi-source activity logs into SQL storage',
//       'Employed DeepSeek Distill Llama 70B for contextual understanding',
//       'Agent autonomously computes daily usage metrics and generates PDF summary reports',
//     ],
//     tags: ['DeepSeek', 'SQL', 'PDF Generation', 'Agentic AI'],
//   },
//   {
//     title: 'RAG Chatbot with Multi-Source Document Intelligence',
//     category: 'Agentic AI',
//     icon: Bot,
//     description: 'Retrieval-Augmented Generation AI agent leveraging GPT-3.5-turbo to autonomously answer user queries using multiple data sources.',
//     details: [
//       'Integrated FAISS for efficient document embedding and retrieval',
//       'Implemented real-time cost-monitoring mechanism to track API token consumption',
//       'Scalable, domain-adaptive system for synthesizing high-accuracy answers',
//     ],
//     tags: ['GPT-3.5', 'FAISS', 'RAG', 'LangChain'],
//   },
//   {
//     title: 'Multi-Document Conversational Agent',
//     category: 'Chatbots',
//     icon: FileText,
//     description: 'Interactive AI document agent using Streamlit, enabling users to engage in natural conversation with PDFs, DOCX, and Excel files through GPT-4o.',
//     details: [
//       'Integrated LangChain, PyPDF2, and Google Generative AI',
//       'Implemented chat history tracking for persistent context',
//       'Multi-modal document intelligence across multiple formats',
//     ],
//     tags: ['GPT-4o', 'Streamlit', 'LangChain', 'PyPDF2'],
//   },
//   {
//     title: 'Context-Aware Email Response Generator',
//     category: 'NLP',
//     icon: Mail,
//     description: 'Goal-directed AI agent that generates personalized email response suggestions by retrieving and analyzing historical email exchanges.',
//     details: [
//       'Retrieval-based system for contextual continuity',
//       'Dynamically adapts replies based on prior interactions and tone',
//       'Ensures coherent, human-like responses reflecting personalized context',
//     ],
//     tags: ['NLP', 'Email Automation', 'Context-Aware'],
//   },
//   {
//     title: 'Excel Formula Automation App',
//     category: 'Automation',
//     icon: Calculator,
//     description: 'Intelligent Excel automation agent using Llama 3.2, capable of interpreting natural language instructions and generating appropriate Excel formulas.',
//     details: [
//       'Processes user prompts and formulates accurate Excel logic',
//       'Modifies spreadsheets in real-time',
//       'End-to-end task automation with updated file returns',
//     ],
//     tags: ['Llama 3.2', 'Excel', 'Automation'],
//   },
//   {
//     title: 'Domain-Specific Chatbot via LLM Fine-Tuning',
//     category: 'Chatbots',
//     icon: MessageSquare,
//     description: 'Fine-tuned LLama-based conversational model using Low-Rank Adaptation (LoRA) to inject domain-specific intelligence.',
//     details: [
//       'Applied LoRA to target key transformer layers',
//       'Significantly reduced training time and compute requirements',
//       'Preserved model performance while preventing overfitting',
//     ],
//     tags: ['LLama', 'LoRA', 'Fine-tuning'],
//   },
//   {
//     title: 'Multi-Product Chatbot Deployment',
//     category: 'Chatbots',
//     icon: Bot,
//     description: 'Built and deployed chatbots for 4-5 different products using ChatGPT and custom data from various platforms.',
//     details: [
//       'Engineered high-quality prompts and fine-tuned parameters',
//       'Created unified vector store for RAG across multiple products',
//       'Deployed via Flask-based REST API with live endpoints',
//     ],
//     tags: ['ChatGPT', 'Flask', 'Vector Store', 'RAG'],
//   },
//   {
//     title: 'Book Recommendation System',
//     category: 'NLP',
//     icon: BookOpen,
//     description: 'Neural Collaborative Filtering-based recommendation system with BERT Clustering and Flask API Integration.',
//     details: [
//       'Implemented collaborative filtering with neural networks',
//       'Used BERT for book clustering and similarity matching',
//       'Deployed with Flask REST API',
//     ],
//     tags: ['BERT', 'Neural Networks', 'Flask', 'Recommendations'],
//   },
//   {
//     title: 'Sentiment Analysis Application',
//     category: 'NLP',
//     icon: Brain,
//     description: 'Advanced sentiment analysis application using LSTM neural networks for text classification.',
//     details: [
//       'Built LSTM-based deep learning model',
//       'Processed and analyzed large text datasets',
//       'Achieved high accuracy in sentiment classification',
//     ],
//     tags: ['LSTM', 'Deep Learning', 'Sentiment Analysis'],
//   },
//   {
//     title: 'Malware Detection System',
//     category: 'Data Analysis',
//     icon: Shield,
//     description: 'Assembly language opcodes classification using LSTM and DistilBERT to detect malware.',
//     details: [
//       'Classified assembly opcodes for malware detection',
//       'Combined LSTM with DistilBERT for improved accuracy',
//       'Security-focused AI application',
//     ],
//     tags: ['LSTM', 'DistilBERT', 'Security', 'Classification'],
//   },
//   {
//     title: 'OCR Application with Llama 3.2',
//     category: 'Automation',
//     icon: Eye,
//     description: 'Developed an OCR application utilizing Llama 3.2 405B to extract and process text with high accuracy.',
//     details: [
//       'High-accuracy text extraction from images',
//       'Leveraged Llama 3.2 405B capabilities',
//       'Automated document digitization',
//     ],
//     tags: ['Llama 3.2', 'OCR', 'Vision AI'],
//   },
//   {
//     title: 'Urdu Memes Classification',
//     category: 'NLP',
//     icon: Brain,
//     description: 'Urdu language memes classification using ML algorithms and FastText embeddings.',
//     details: [
//       'Processed Urdu language text data',
//       'Applied FastText for word embeddings',
//       'Multi-class classification of meme content',
//     ],
//     tags: ['FastText', 'Urdu NLP', 'Classification'],
//   },
// ];

// const Projects = () => {
//   const [activeCategory, setActiveCategory] = useState('All');

//   const filteredProjects = projects.filter(
//     (project) => activeCategory === 'All' || project.category === activeCategory
//   );

//   return (
//     <div className="min-h-screen bg-background">
//       <Navbar />
      
//       <section className="py-24 pt-32 relative bg-secondary/30">
//         <div className="container mx-auto px-6">
//           <div className="max-w-6xl mx-auto">
//             {/* Header */}
//             <div className="text-center mb-12">
//               <span className="text-primary font-mono text-sm tracking-wider uppercase">My Work</span>
//               <h1 className="text-4xl md:text-5xl font-bold mt-2">
//                 Featured <span className="text-gradient">Projects</span>
//               </h1>
//               <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
//                 A collection of AI-powered solutions I've built for clients across various industries.
//               </p>
//             </div>

//             {/* Category Filter */}
//             <div className="flex flex-wrap justify-center gap-2 mb-12">
//               {categories.map((category) => (
//                 <Button
//                   key={category}
//                   variant={activeCategory === category ? 'default' : 'outline'}
//                   size="sm"
//                   onClick={() => setActiveCategory(category)}
//                   className={activeCategory === category ? 'bg-primary text-primary-foreground' : ''}
//                 >
//                   {category}
//                 </Button>
//               ))}
//             </div>

//             {/* Projects Grid */}
//             <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
//               {filteredProjects.map((project, index) => (
//                 <div
//                   key={index}
//                   className="glass rounded-2xl p-6 border-glow card-glow hover:border-primary/30 transition-all duration-300 group flex flex-col"
//                 >
//                   {/* Icon */}
//                   <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
//                     <project.icon className="w-6 h-6 text-primary" />
//                   </div>

//                   {/* Category Badge */}
//                   <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full w-fit mb-3">
//                     {project.category}
//                   </span>

//                   {/* Title & Description */}
//                   <h3 className="text-lg font-semibold mb-2 group-hover:text-primary transition-colors">
//                     {project.title}
//                   </h3>
//                   <p className="text-muted-foreground text-sm mb-4 flex-grow">
//                     {project.description}
//                   </p>

//                   {/* Details */}
//                   <ul className="space-y-2 mb-4">
//                     {project.details.map((detail, i) => (
//                       <li key={i} className="flex items-start gap-2 text-xs text-muted-foreground">
//                         <span className="w-1 h-1 bg-primary rounded-full mt-1.5 shrink-0" />
//                         {detail}
//                       </li>
//                     ))}
//                   </ul>

//                   {/* Tags */}
//                   <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border/50">
//                     {project.tags.map((tag) => (
//                       <span
//                         key={tag}
//                         className="px-2 py-1 text-xs bg-secondary rounded-md text-muted-foreground"
//                       >
//                         {tag}
//                       </span>
//                     ))}
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </section>

//       <Footer />
//     </div>
//   );
// };

// export default Projects;

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { 
  ExternalLink, Bot, FileText, Mail, Calculator, MessageSquare, 
  Brain, BarChart3, BookOpen, Shield, Eye, Video, Mic2, Layers, Languages, Sprout, ScanSearch,
  ShieldCheck, Radio, Tv, Tag, Network, Users, ClipboardCheck, NotebookPen, Database, Cloud, GraduationCap,
  type LucideIcon
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const categories = ['All', 'Full-Stack AI', 'Speech & Audio', 'Agentic AI', 'Chatbots', 'NLP', 'Data Analysis', 'Automation', 'Computer Vision'];

type Project = {
  title: string;
  image?: string;
  category: string;
  icon: LucideIcon;
  description: string;
  details: string[];
  tags: string[];
};

const projects: Project[] = [
  // --- FLAGSHIP PRODUCTION PROJECTS ---
  {
    title: 'SalesGuard AI',
    image: 'salesguard-ai',
    category: 'Full-Stack AI',
    icon: ShieldCheck,
    description: 'Field sales monitoring and fraud prevention for Bombay Sweets, a national sales force of ~1,700 routes in Bangladesh.',
    details: [
      'Gemini scores 1M+ Bengali shop-visit recordings a month against each rep\'s products',
      'Fraud controls: shop selfie, GPS at start and end, movement and gap flags, silent-recording detection',
      'Offline-first React Native app; native Kotlin Bluetooth LE module records joint visits on the manager\'s phone',
      'Flask/MySQL backend (240+ endpoints) and React + TypeScript portal (15+ dashboards)',
    ],
    tags: ['Gemini', 'GCP', 'Flask', 'React Native', 'Kotlin', 'Docker'],
  },
  {
    title: 'Valecta AI: Multi-Agent Compliance Auditor',
    image: 'valecta-ai',
    category: 'Agentic AI',
    icon: ScanSearch,
    description: 'Checks company policies and evidence against 9 standards and shows every gap and how to fix it. Built for Valecta, Netherlands.',
    details: [
      'Covers ISO 27001, 9001, 14001, 45001, 22301, 42001 and 20000-1, NIST CSF 2.0 and GDPR: 610 requirements',
      'Seven AI agents plan, examine, challenge each other\'s findings and write the report',
      'Code checks every AI quote against the documents and flags any it cannot find',
      'React and FastAPI web app with user accounts, private audits, and PDF and Excel reports',
    ],
    tags: ['LangChain', 'OpenAI', 'FastAPI', 'React', 'SQLite', 'Tesseract OCR'],
  },
  {
    title: 'Multilingual TV News Transcription & Media Intelligence',
    image: 'multilingual-tv-news',
    category: 'Speech & Audio',
    icon: Radio,
    description: 'On-premises media monitoring in English and 22 Indian languages for Media Planet.',
    details: [
      'Multi-GPU speech-to-text (NVIDIA NeMo) for dozens of channels: ~71,000 segments a day, peak 200,000',
      'Cross-lingual search: English queries find mentions across Indian scripts (embeddings, transliteration, FAISS)',
      'Real-time keyword alerts for brands, people and topics with timestamp-accurate playback and clip extraction',
      'Open-source models benchmarked across two GPUs: no recurring cloud inference cost',
    ],
    tags: ['NVIDIA NeMo', 'PyTorch', 'FAISS', 'Flask', 'PostgreSQL', 'Multi-GPU'],
  },
  {
    title: 'Multi-Channel Live TV Recording & Archive Platform',
    image: 'live-tv-recording',
    category: 'Automation',
    icon: Tv,
    description: '24/7 broadcast ingestion that feeds AI transcription, built for Media Planet.',
    details: [
      '200+ TV channels, 120+ recording at once, on one server with 15 TB of storage',
      'UDP and YouTube Live sources; self-healing watchdog reconnects streams and resumes recording',
      'Hourly archives finalized in ~2 s; HLS for smooth in-browser seeking',
      'Flask dashboard for live viewing, playback, scheduling and clip export',
    ],
    tags: ['FFmpeg', 'Flask', 'yt-dlp', 'HLS', 'SQLite', 'Linux'],
  },
  {
    title: 'TV Commercial Detection ("Shazam for TV ads")',
    image: 'tv-commercial-detection',
    category: 'Speech & Audio',
    icon: Video,
    description: 'Did my ad air, when, how often and for how long: automated ad monitoring across hours of broadcast.',
    details: [
      'Noise- and volume-tolerant audio fingerprints with start and end times for every airing',
      'Each airing labelled full or partial, with a confidence score',
      'Parallel multi-channel scanning: detection time cut by 50%, fingerprint lookups 10–20× faster',
      'Flask job API plus a React dashboard with brand and channel analytics',
    ],
    tags: ['Audio Fingerprinting', 'librosa', 'SciPy', 'Flask', 'React'],
  },
  {
    title: 'Broadcast Logo & Ad Detection (CLIP)',
    category: 'Computer Vision',
    icon: Tag,
    description: 'Zero-shot brand exposure measurement: finds any on-screen logo or ad from a single template image.',
    details: [
      'CLIP (ViT-B/32) embedding similarity, so new brands need no retraining',
      'GPU pipeline with fp16 inference, batching and fast PyAV decoding',
      'Reports brand, channel, start/end timestamps and total on-screen duration',
    ],
    tags: ['CLIP', 'PyTorch', 'OpenCV', 'FFmpeg'],
  },
  {
    title: 'Multi-Agent Department Routing',
    category: 'Agentic AI',
    icon: Network,
    description: 'CrewAI multi-agent system that routes each user query to the right department\'s agent.',
    details: [
      'GPT-4 intent classification and agent hand-off',
      'Department-specific knowledge and tools per agent',
      'Built for enterprise clients at ConsultancyOutfit',
    ],
    tags: ['CrewAI', 'GPT-4', 'Multi-Agent'],
  },
  {
    title: 'RAG Agentic Chatbot Suite',
    category: 'Chatbots',
    icon: Bot,
    description: 'Retrieval-augmented chatbots for enterprise clients (Creed, BuzzHR, IG, CS).',
    details: [
      'Role-based access to company knowledge',
      'Agentic tool use on top of RAG retrieval',
      'Delivered end to end at ConsultancyOutfit',
    ],
    tags: ['RAG', 'LangChain', 'GPT-4', 'Vector DB'],
  },
  {
    title: 'Sales Workforce Assessment Platform',
    image: 'sales-workforce-assessment',
    category: 'Speech & Audio',
    icon: Users,
    description: 'Hiring, training and field-audit scoring for Bombay Sweets.',
    details: [
      'Gemini transcribes Bengali interviews, training sessions, sales calls and voice notes into English',
      'Five rubrics (e.g. a 34-question interview, a 38-point sales-call audit), every score backed by a quote',
      'Google Drive import, parallel processing and merged Excel and HTML reports',
    ],
    tags: ['Gemini (Vertex AI)', 'GCS', 'Google Drive API', 'Flask'],
  },
  {
    title: 'Weekly Sales Meeting Audit',
    image: 'weekly-sales-meeting-audit',
    category: 'Speech & Audio',
    icon: ClipboardCheck,
    description: 'Turns one team meeting recording into a performance and commitment report for every sales rep.',
    details: [
      'Auto-detects which of five audit phases a meeting covers',
      'Scores in-charge training item by item on 22- and 43-point checklists',
      'Excel and HTML reports with the exact quotes behind every finding',
    ],
    tags: ['Gemini (Vertex AI)', 'pandas', 'Flask', 'Docker'],
  },
  {
    title: 'MS Teams AI Notetaker',
    category: 'Automation',
    icon: NotebookPen,
    description: 'AI meeting assistant for Microsoft Teams that captures and summarizes meetings.',
    details: [
      'Built on the MS Teams SDK',
      'Automatic meeting notes and action items',
    ],
    tags: ['MS Teams SDK', 'LLMs', 'Python'],
  },
  {
    title: 'SQL Bot: Natural Language to SQL',
    category: 'Data Analysis',
    icon: Database,
    description: 'Conversational analytics bot that lets non-technical users query databases in plain English.',
    details: [
      'GPT-4 generates SQL from natural-language questions',
      'Built with LangChain',
    ],
    tags: ['GPT-4', 'LangChain', 'SQL'],
  },
  {
    title: 'AWS Billing & Services Dashboard',
    category: 'Data Analysis',
    icon: Cloud,
    description: 'Full-stack cloud cost and services dashboard.',
    details: [
      'FastAPI backend with a React front end',
      'Tracks AWS spend and service usage',
    ],
    tags: ['AWS', 'FastAPI', 'React'],
  },
  {
    title: 'EdTech Course Content Pipeline',
    image: 'course-content-platform',
    category: 'Automation',
    icon: GraduationCap,
    description: 'Turns course PDFs into a complete multimedia learning suite.',
    details: [
      'Generates AI course content, mind maps, avatar videos and narration',
      'End-to-end pipeline from source PDF to learning materials',
    ],
    tags: ['Generative AI', 'TTS', 'Python'],
  },
  {
    title: 'Multi-Agent AI Assistant for HR Platform',
    image: 'hr-assistant',
    category: 'Agentic AI',
    icon: Network,
    description: 'Gives 80+ employees instant, context-aware answers on work, leave and onboarding.',
    details: [
      'CrewAI orchestrator routes each query to a search, RAG, OCR or HR agent',
      'In-browser copilot with suggestions based on the open tab and Jira and Confluence data',
      'Role-based permissions limit each user to the data their role allows',
    ],
    tags: ['CrewAI', 'LangChain', 'GPT-5', 'FAISS', 'Azure'],
  },
  {
    title: 'Agentic Multimodal RAG System',
    image: 'multimodal-rag',
    category: 'Agentic AI',
    icon: Layers,
    description: 'One assistant for documents, spreadsheets, images, audio, databases and the web, with sources cited. A personal project.',
    details: [
      'LangGraph orchestrator plans each question and runs specialist agents in parallel',
      'Verifier agent checks every sentence against its source and removes claims it cannot confirm',
      'Semantic cache answers similar questions without calling the LLM again',
    ],
    tags: ['LangGraph', 'LlamaIndex', 'Cohere Embed 4', 'FAISS', 'DuckDB'],
  },
  {
    title: 'Company Data Automation & Reporting Platform',
    image: 'data-automation',
    category: 'Data Analysis',
    icon: BarChart3,
    description: 'Consolidates productivity, engineering and cloud data into executive-level reporting.',
    details: [
      'Automated extraction from Time Doctor, Jira, GitHub, Azure and AWS through their REST APIs',
      'Scheduled Python scripts and n8n workflows keep data current without manual exports',
      'Power BI dashboards give leadership a single view across teams and projects',
    ],
    tags: ['Python', 'n8n', 'Power BI', 'REST APIs'],
  },
  {
    title: 'AI Topic Discovery & Text Analytics',
    image: 'topic-discovery',
    category: 'NLP',
    icon: Brain,
    description: 'Condensed 650+ long interview transcripts (5M+ words) into 220 readable, named topics.',
    details: [
      'Full BERTopic workflow: embeddings, UMAP and HDBSCAN clustering',
      'GPT-4o mini names every topic in plain language',
      'Interactive Plotly charts of topic frequency and sentiment',
    ],
    tags: ['BERTopic', 'UMAP', 'HDBSCAN', 'GPT-4o mini', 'Plotly'],
  },
  // --- MORE PROJECTS ---
  {
    title: 'Structured Multi-Lingual OCR',
    category: 'Computer Vision',
    icon: Layers,
    description: 'OCR system designed to extract structured data from Hindi and English documents.',
    details: [
      'Integrated Surya OCR and Tesseract for hybrid recognition',
      'Custom logic for table and structural element extraction',
      'Automated conversion of scans into editable JSON/Excel',
    ],
    tags: ['Surya OCR', 'Tesseract', 'Document AI'],
  },

  // --- NEW MULTILINGUAL & AGENTIC PROJECTS ---
  {
    title: 'Ultra-Fast Transcription (Hindi/English)',
    category: 'Automation',
    icon: Mic2,
    description: 'Offline transcription engine converting 1 hour of audio to text in under 20 seconds.',
    details: [
      'Implemented optimized Whisper variants for bilingual support',
      'Achieved massive throughput using GPU acceleration',
      'Privacy-first offline architecture for sensitive data',
    ],
    tags: ['Whisper', 'CUDA', 'Hindi NLP'],
  },
  {
    title: 'Bengali Transcription & Translation Suite',
    category: 'Agentic AI',
    icon: Languages,
    description: 'Pipeline using Gemini 2.0 Pro for mass processing of Bengali audio into multi-format reports.',
    details: [
      'Utilized Gemini 2.0 Pro for high-fidelity transcription',
      'Automated transformation: Audio ➔ JSON ➔ Excel/HTML',
      'Batch processing architecture with a React frontend',
    ],
    tags: ['Gemini 2.0 Pro', 'JSON/Excel', 'Batch Processing'],
  },

  // --- ORIGINAL PROJECTS ---
  {
    title: 'User Activity & Productivity Analysis',
    category: 'Agentic AI',
    icon: BarChart3,
    description: 'Autonomous AI agent analyzing user activity from TimeDoctor and Jira.',
    details: [
      'Data pipeline merging multi-source logs into SQL',
      'Employed DeepSeek Distill Llama 70B for reasoning',
      'Agent generates autonomous PDF summary reports',
    ],
    tags: ['DeepSeek', 'SQL', 'Agentic AI'],
  },
  {
    title: 'RAG Chatbot with Document Intelligence',
    category: 'Agentic AI',
    icon: Bot,
    description: 'RAG AI agent leveraging GPT-3.5-turbo to answer queries using multiple data sources.',
    details: [
      'Integrated FAISS for efficient embedding retrieval',
      'Real-time cost-monitoring for API consumption',
      'Domain-adaptive system for high-accuracy answers',
    ],
    tags: ['GPT-3.5', 'FAISS', 'LangChain'],
  },
  {
    title: 'Multi-Document Conversational Agent',
    category: 'Chatbots',
    icon: FileText,
    description: 'Interactive agent using Streamlit for natural conversation with PDFs, DOCX, and Excel.',
    details: [
      'Integrated LangChain and Google Generative AI',
      'Chat history tracking for persistent context',
      'Multi-modal document intelligence',
    ],
    tags: ['GPT-4o', 'Streamlit', 'LangChain'],
  },
  {
    title: 'Excel Formula Automation App',
    image: 'excel-assistant',
    category: 'Automation',
    icon: Calculator,
    description: 'Intelligent automation agent using Llama 3.2 for generating Excel formulas from natural language.',
    details: [
      'Processes prompts and formulates accurate Excel logic',
      'Modifies spreadsheets in real-time',
      'End-to-end task automation with file returns',
    ],
    tags: ['Llama 3.2', 'Automation', 'Excel'],
  },
  {
    title: 'Context-Aware Email Generator',
    category: 'NLP',
    icon: Mail,
    description: 'Goal-directed AI agent that generates personalized email responses based on history.',
    details: [
      'Retrieval-based system for contextual continuity',
      'Dynamically adapts tone based on prior interactions',
      'Ensures coherent, human-like responses',
    ],
    tags: ['NLP', 'Email Automation', 'RAG'],
  },
  {
    title: 'LLM Fine-Tuning (LoRA)',
    category: 'Chatbots',
    icon: MessageSquare,
    description: 'Fine-tuned LLama model using LoRA to inject domain-specific intelligence.',
    details: [
      'Applied LoRA to target key transformer layers',
      'Reduced training time and compute significantly',
      'Preserved model performance while preventing overfitting',
    ],
    tags: ['LLama', 'LoRA', 'Fine-tuning'],
  },
  {
    title: 'Malware Detection System',
    category: 'Data Analysis',
    icon: Shield,
    description: 'Assembly language opcodes classification using LSTM and DistilBERT.',
    details: [
      'Classified assembly opcodes for malware detection',
      'Combined LSTM with DistilBERT for accuracy',
      'Security-focused AI application',
    ],
    tags: ['LSTM', 'DistilBERT', 'Security'],
  },
  {
    title: 'Book Recommendation System',
    category: 'NLP',
    icon: BookOpen,
    description: 'Neural Collaborative Filtering-based system with BERT Clustering.',
    details: [
      'Implemented collaborative filtering with neural networks',
      'Used BERT for book clustering and similarity',
      'Deployed with Flask REST API',
    ],
    tags: ['BERT', 'Neural Networks', 'Flask'],
  },
];

const Projects = () => {
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredProjects = projects.filter(
    (project) => activeCategory === 'All' || project.category === activeCategory
  );

  // Projects with an image go first so every row of cards lines up
  const orderedProjects = [...filteredProjects].sort((a, b) => Number(!!b.image) - Number(!!a.image));

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      <section className="py-24 pt-32 relative bg-secondary/30">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="text-center mb-12">
              <span className="text-primary font-mono text-sm tracking-wider uppercase">Portfolio</span>
              <h1 className="text-4xl md:text-5xl font-bold mt-2">
                Proven <span className="text-gradient">AI Solutions</span>
              </h1>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                A full range of Vision, NLP, and Agentic solutions deployed for global clients.
              </p>
            </div>

            {/* Category Filter */}
            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {categories.map((category) => (
                <Button
                  key={category}
                  variant={activeCategory === category ? 'default' : 'outline'}
                  size="sm"
                  onClick={() => setActiveCategory(category)}
                  className={activeCategory === category ? 'bg-primary text-primary-foreground shadow-lg' : ''}
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Projects Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {orderedProjects.map((project, index) => (
                <div
                  key={index}
                  className="glass rounded-2xl p-6 border-glow card-glow hover:border-primary/40 transition-all duration-300 group flex flex-col"
                >
                  {project.image && (
                    <a
                      href={`${import.meta.env.BASE_URL}projects/${project.image}.jpg`}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open the ${project.title} image`}
                      className="block -mx-6 -mt-6 mb-5 overflow-hidden rounded-t-2xl border-b border-border/50"
                    >
                      <img
                        src={`${import.meta.env.BASE_URL}projects/${project.image}.jpg`}
                        alt={`${project.title} screen`}
                        loading="lazy"
                        width={1200}
                        height={900}
                        className="w-full h-auto group-hover:scale-105 transition-transform duration-500"
                      />
                    </a>
                  )}
                  <div className="flex justify-between items-start mb-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center group-hover:bg-primary/20 transition-colors">
                      <project.icon className="w-6 h-6 text-primary" />
                    </div>
                    <span className="text-[10px] font-bold uppercase tracking-widest text-primary bg-primary/10 px-2 py-1 rounded-md">
                      {project.category}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold mb-2 group-hover:text-primary transition-colors leading-tight">
                    {project.title}
                  </h3>
                  
                  <p className="text-muted-foreground text-xs mb-4 flex-grow">
                    {project.description}
                  </p>

                  <ul className="space-y-1 mb-6 border-l border-primary/20 pl-4">
                    {project.details.map((detail, i) => (
                      <li key={i} className="text-[10px] text-muted-foreground leading-tight">
                        • {detail}
                      </li>
                    ))}
                  </ul>

                  <div className="flex flex-wrap gap-2 mt-auto pt-4 border-t border-border/50">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 text-[9px] font-medium bg-secondary text-secondary-foreground rounded border border-border/50"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-muted-foreground text-xs text-center mt-10 max-w-3xl mx-auto">
              Screens use demo data to protect client confidentiality. Visuals are design previews and may differ from
              the live product. The TV Commercial Detection, RAG and Topic Discovery images show real results, with
              client names removed.
            </p>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Projects;