export interface SkillCategory {
  id: string;
  title: string;
  context: string;
  items: string[];
}

export interface ProjectCaseStudy {
  id: 'cloudops-swarm' | 'multi-rag-helpdesk' | 'yogeai-document-assistant';
  index: string;
  title: string;
  subtitle: string;
  category: string;
  summary: string;
  highlights: string[];
  problemStatement: string;
  architectureOverview: string;
  technologies: string[];
  engineeringDecisions: {
    title: string;
    detail: string;
  }[];
  implementationDetails: string[];
  deploymentInfo: {
    platform: string;
    summary: string;
    components: string[];
  };
  githubUrl: string;
  liveDemoUrl: string | null;
}

export interface WorkflowStage {
  step: string;
  title: string;
  shortLabel: string;
  summary: string;
  practices: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  client: string;
  period: string;
  location: string;
  summary: string;
  responsibilities: string[];
}

export interface AchievementItem {
  title: string;
  issuer: string;
  classification: string;
  description: string;
}

export type CertificationCategory =
  | 'All'
  | 'Microsoft & AI'
  | 'Cloud & AWS'
  | 'Software Development'
  | 'Networking & Cybersecurity'
  | 'Other Technical';

export interface CertificationItem {
  title: string;
  issuer: string;
  category: Exclude<CertificationCategory, 'All'>;
}

export interface EducationItem {
  institution: string;
  qualification: string;
  note?: string;
  period: string;
  score: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
  levelNote: string;
}

export const PROFILE = {
  name: 'Yogendran N',
  roleLine: 'Project Engineer at Wipro',
  focusAreas: ['AI Engineering', 'Forward Deployed Engineering', 'Cloud Automation'],
  location: 'Puducherry, India',
  email: 'yogetrx3422@gmail.com',
  githubUrl: 'https://github.com/yogetrx',
  linkedinUrl: 'https://www.linkedin.com/in/yogendran-n-aa9933258',
  resumeUrl: '/assets/aistudio/YOGENDRAN_RESUME_ab777e29.pdf',
  resumeFilename: 'Yogendran_N_Resume.pdf',
  /**
   * Replaceable profile portrait path.
   * Drop your portrait image in /public/profile.jpg and set this value to '/profile.jpg'.
   * When null (or if loading fails), the Hero renders a clean typographic engineering frame.
   */
  profileImageUrl: null as string | null,
  heroHeading: 'Building Intelligent Systems. Engineering Real-World AI.',
  heroSupporting:
    "I'm Yogendran N, a Project Engineer focused on AI engineering, multi-agent systems, RAG architectures, cloud automation, and intelligent application development.",
};

export const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
] as const;

export const ABOUT_CONTENT = {
  lead: 'Project Engineer at Wipro (Client: HP), focusing on practical AI engineering, automation scripting, and cloud-deployed intelligent systems.',
  paragraphs: [
    'In my current role as a Project Engineer at Wipro working with HP, I develop automation scripts, integrate AI capabilities into engineering workflows, build automated test suites, and collaborate across teams to improve application reliability and workflow efficiency.',
    'Outside of my day-to-day engineering work, I design and deploy end-to-end AI applications—spanning multi-agent orchestration with LangGraph, multi-knowledge-base RAG services backed by FastAPI and FAISS, and cloud deployments on Microsoft Azure.',
    'My goal is to transition deeper into AI Engineering and Forward Deployed Engineering (FDE) roles—bridging modern LLM capabilities with structured backend APIs, automated evaluation, and dependable cloud infrastructure that solves real operational problems.',
  ],
  pillars: [
    {
      label: 'Current Role',
      value: 'Project Engineer, Wipro (Client: HP)',
      detail: 'Automation development, AI workflow integration, and test automation since March 2026.',
    },
    {
      label: 'Target Focus',
      value: 'AI & Forward Deployed Engineering',
      detail: 'Translating ambiguous operational bottlenecks into deployable agentic and RAG systems.',
    },
    {
      label: 'Core Stack',
      value: 'Python · LangGraph · FastAPI · Azure',
      detail: 'End-to-end ownership from document/telemetry ingestion through containerized cloud deployment.',
    },
  ],
};

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    title: 'Programming',
    context: 'Core application, automation scripting & data querying',
    items: ['Python', 'Java', 'SQL', 'C', 'C++'],
  },
  {
    id: 'ai-genai',
    title: 'AI & Generative AI',
    context: 'Applied LLM workflows & grounded retrieval systems',
    items: [
      'Large Language Models (LLMs)',
      'RAG',
      'Embeddings',
      'Semantic Search',
      'Multi-Agent Systems',
      'Prompt Engineering',
    ],
  },
  {
    id: 'ai-frameworks',
    title: 'AI Frameworks & Libraries',
    context: 'Orchestration graphs, vector indexing & ML utilities',
    items: ['LangGraph', 'FAISS', 'Sentence Transformers', 'Scikit-learn'],
  },
  {
    id: 'backend',
    title: 'Backend Development',
    context: 'Typed API services & relational data persistence',
    items: ['FastAPI', 'Flask', 'REST APIs', 'PostgreSQL', 'MySQL', 'SQLite'],
  },
  {
    id: 'cloud',
    title: 'Cloud & Infrastructure',
    context: 'Containerized deployments, monitoring & identity controls',
    items: [
      'Microsoft Azure AI Foundry',
      'Azure Container Apps',
      'Azure Monitor',
      'Azure Identity',
      'Azure RBAC',
      'Azure CLI',
      'AWS EC2',
      'AWS IAM',
      'AWS Cloud Foundations',
    ],
  },
  {
    id: 'automation',
    title: 'Automation & Testing',
    context: 'Automated validation, RAG evaluation & reliability',
    items: ['Pytest', 'Selenium', 'API Testing', 'Test Automation'],
  },
  {
    id: 'tools',
    title: 'Engineering Tools',
    context: 'Source control, containerization & local environments',
    items: ['Git', 'GitHub', 'GitLab', 'VS Code', 'Linux', 'Docker'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'cloudops-swarm',
    index: '01',
    title: 'CloudOps Swarm',
    subtitle: 'Autonomous Cloud Operations Engineer',
    category: 'Multi-Agent Systems · Azure Cloud',
    summary:
      'A multi-agent AI system designed to automate cloud infrastructure monitoring and operational analysis across Microsoft Azure environments.',
    highlights: [
      'Multi-agent orchestration and stateful workflows built with LangGraph',
      'Microsoft Azure AI Foundry model integration for operational reasoning',
      'Azure infrastructure metrics collection via Azure Monitor and backend APIs',
      'Containerized deployment on Azure Container Apps with cloud observability',
    ],
    problemStatement:
      'Cloud operations teams routinely inspect scattered infrastructure telemetry, service health signals, and configuration metrics across multiple dashboards before diagnosing operational anomalies. Manual triage slows down root-cause analysis and repeats investigative steps across incidents. CloudOps Swarm explores how specialized AI agents can coordinate telemetry collection and operational synthesis through structured workflows.',
    architectureOverview:
      'CloudOps Swarm separates monitoring ingestion, agentic reasoning, and operational API delivery into decoupled layers. Infrastructure metrics flow from Azure services and Azure Monitor through authenticated backend services into a LangGraph state graph. Specialized agents invoke model endpoints hosted on Microsoft Azure AI Foundry to inspect telemetry, correlate operational signals, and synthesize actionable summaries exposed via backend APIs running on Azure Container Apps.',
    technologies: [
      'Python',
      'LangGraph',
      'Microsoft Azure AI Foundry',
      'Azure Container Apps',
      'Azure Monitor',
      'Azure Identity',
      'Azure RBAC',
      'REST APIs',
      'Docker',
    ],
    engineeringDecisions: [
      {
        title: 'Graph-Based Agent Orchestration over Ad-Hoc Prompt Chains',
        detail:
          'Adopted LangGraph to define explicit agent states, transitions, and tool boundaries so multi-step infrastructure analysis remains inspectable and deterministic rather than relying on unconstrained prompt loops.',
      },
      {
        title: 'Azure-Native Identity & Observability Alignment',
        detail:
          'Designed service integration around Microsoft Azure AI Foundry, Azure Monitor, and Azure Container Apps to keep authentication, telemetry access, and container hosting aligned within a single cloud ecosystem.',
      },
      {
        title: 'Decoupled Backend API Layer for Operational Insights',
        detail:
          'Isolated cloud metric retrieval behind structured backend APIs so agents operate on validated infrastructure snapshots instead of raw unmanaged queries.',
      },
    ],
    implementationDetails: [
      'Built stateful multi-agent orchestration workflows using LangGraph to coordinate telemetry inspection and operational analysis tasks.',
      'Integrated Microsoft Azure AI Foundry endpoints to power structured reasoning across collected cloud metrics.',
      'Connected Azure services, backend APIs, and monitoring capabilities to gather infrastructure metrics and surface operational insights.',
      'Packaged the service for cloud execution on Azure Container Apps with integrated cloud monitoring.',
    ],
    deploymentInfo: {
      platform: 'Microsoft Azure Container Apps (Central India)',
      summary:
        'Deployed as a containerized cloud application on Azure Container Apps with Azure Monitor telemetry and Azure AI Foundry model connectivity.',
      components: [
        'Containerized application runtime on Azure Container Apps',
        'Model inference integration via Microsoft Azure AI Foundry',
        'Cloud metrics and operational diagnostics via Azure Monitor',
      ],
    },
    githubUrl: 'https://github.com/yogetrx/CloudOps-Swarm',
    liveDemoUrl:
      'https://cloudops-demo-app.ambitiousbeach-243b4700.centralindia.azurecontainerapps.io/',
  },
  {
    id: 'multi-rag-helpdesk',
    index: '02',
    title: 'Multi-RAG-Helpdesk',
    subtitle: 'Multi-Knowledge-Base AI Helpdesk',
    category: 'Multi-RAG · FastAPI · Evaluation',
    summary:
      'An AI-powered helpdesk application that routes user inquiries across multiple isolated knowledge bases and generates grounded, citation-backed responses.',
    highlights: [
      'Multi-RAG architecture with dedicated knowledge-base routing',
      'FastAPI backend paired with FAISS vector similarity search',
      'Azure OpenAI grounded answer synthesis with explicit source citations',
      'Automated evaluation test suite measuring retrieval quality and response accuracy',
    ],
    problemStatement:
      'Enterprise support queries rarely map cleanly to a single monolithic document store—IT policies, technical runbooks, and domain FAQs often live in separate knowledge repositories. Indexing everything into one flat vector store increases cross-domain noise and degrades citation accuracy. Multi-RAG-Helpdesk addresses this by routing queries to the relevant knowledge base before performing semantic retrieval and grounded generation.',
    architectureOverview:
      'Incoming helpdesk queries hit a FastAPI backend where a knowledge-base router determines which domain index should serve the request. The query is embedded into a dense vector and matched against the selected FAISS vector index. Retrieved context passages are passed alongside grounding instructions to Azure OpenAI, which synthesizes a response paired with verifiable source citations. An automated test suite validates retrieval relevance and response grounding across curated test cases.',
    technologies: [
      'Python',
      'FastAPI',
      'FAISS',
      'Azure OpenAI',
      'Embeddings',
      'Semantic Search',
      'REST APIs',
      'Pytest',
    ],
    engineeringDecisions: [
      {
        title: 'Domain-Scoped Vector Indices with Query Routing',
        detail:
          'Partitioned knowledge sources into separate FAISS indices with an explicit routing stage to reduce irrelevant passage collisions across distinct helpdesk domains.',
      },
      {
        title: 'Citation-First Grounded Generation',
        detail:
          'Constrained Azure OpenAI generation prompts to synthesize answers strictly from retrieved passages and attach source citations so users can verify every claim.',
      },
      {
        title: 'Automated Test-Case Evaluation Pipeline',
        detail:
          'Created automated evaluation tests against predefined helpdesk scenarios to systematically check retrieval quality and answer faithfulness during iterations rather than relying solely on ad-hoc manual spot checks.',
      },
    ],
    implementationDetails: [
      'Implemented REST API endpoints in FastAPI for query intake, routing, semantic retrieval, and response formatting.',
      'Generated vector embeddings and indexed multi-domain knowledge bases with FAISS for low-latency similarity search.',
      'Integrated Azure OpenAI to generate context-aware responses grounded strictly in retrieved documents with source citations.',
      'Built automated evaluation test cases to validate retrieval quality and response accuracy across knowledge domains.',
    ],
    deploymentInfo: {
      platform: 'Microsoft Azure Static Web Storage & API Backend',
      summary:
        'Published interactive helpdesk web interface hosted on Azure Storage static website hosting, backed by FastAPI retrieval and Azure OpenAI services.',
      components: [
        'Frontend hosted on Azure Static Web endpoint',
        'FastAPI multi-knowledge-base retrieval and routing API',
        'FAISS local vector indices + Azure OpenAI generation endpoint',
      ],
    },
    githubUrl: 'https://github.com/yogetrx/Multi-RAG-Helpdesk',
    liveDemoUrl: 'https://stmultiraghelpdesk01.z30.web.core.windows.net/',
  },
  {
    id: 'yogeai-document-assistant',
    index: '03',
    title: 'YogeAI Document Assistant',
    subtitle: 'AI-Powered Document Intelligence',
    category: 'Document RAG · FastAPI · Streamlit',
    summary:
      'An AI document question-answering assistant that ingests user-uploaded PDFs, indexes semantic chunks in FAISS, and answers questions with traceable citations.',
    highlights: [
      'End-to-end PDF ingestion, text extraction, and configurable chunking pipeline',
      'Embedding generation and FAISS vector retrieval for document-scoped Q&A',
      'Azure OpenAI contextual answer generation with source citations',
      'FastAPI backend services paired with an interactive Streamlit user interface',
    ],
    problemStatement:
      'Extracting specific answers from lengthy technical specifications, manuals, or PDF reports manually is time-consuming and error-prone. Standard keyword search misses paraphrased concepts, while pasting raw documents into generic chat interfaces lacks repeatable indexing and transparent source traceability. YogeAI Document Assistant provides a clean pipeline for uploading documents and querying them with grounded citations.',
    architectureOverview:
      'Users upload PDF documents and submit natural-language questions through the interface, which communicates with a FastAPI backend. During ingestion, the backend extracts text from PDF pages, segments content into overlapping chunks, computes vector embeddings, and indexes them in FAISS. At query time, top-matching document chunks are retrieved via vector similarity and provided to Azure OpenAI to produce a contextual answer accompanied by source citations.',
    technologies: [
      'Python',
      'FastAPI',
      'Streamlit',
      'FAISS',
      'Azure OpenAI',
      'Embeddings',
      'PDF Ingestion',
      'REST APIs',
    ],
    engineeringDecisions: [
      {
        title: 'Separated Ingestion API from Interactive UI',
        detail:
          'Kept PDF parsing, chunking, FAISS indexing, and LLM orchestration inside FastAPI endpoints rather than embedding everything inside the Streamlit UI layer, enabling independent API testing and reuse.',
      },
      {
        title: 'Chunk Metadata Preservation for Citations',
        detail:
          'Tracked source metadata alongside extracted document chunks through the embedding and FAISS retrieval stages so final answers can point back to the exact supporting excerpts.',
      },
      {
        title: 'Focused Single-Session Document Indexing',
        detail:
          'Used FAISS for fast in-memory/local vector similarity indexing, keeping document upload-to-query turnaround responsive without requiring heavy external vector database infrastructure.',
      },
    ],
    implementationDetails: [
      'Built PDF ingestion and text extraction workflows with chunking logic tuned for semantic coherence.',
      'Implemented embedding generation and FAISS-based vector retrieval to surface relevant document passages.',
      'Integrated Azure OpenAI to synthesize contextual answers with traceable source citations.',
      'Developed backend APIs with FastAPI and an interactive Streamlit frontend for document upload and querying.',
    ],
    deploymentInfo: {
      platform: 'Vercel Web Deployment & FastAPI Backend',
      summary:
        'Deployed web interface on Vercel with backend document ingestion, FAISS retrieval, and Azure OpenAI question-answering services.',
      components: [
        'Web interface deployed at yogeai-document-assistant.vercel.app',
        'FastAPI backend handling PDF extraction, chunking, and query APIs',
        'FAISS vector search + Azure OpenAI grounded response synthesis',
      ],
    },
    githubUrl: 'https://github.com/yogetrx/YogeAI-Document-Assistant',
    liveDemoUrl: 'https://yogeai-document-assistant.vercel.app',
  },
];

export const ENGINEERING_WORKFLOW: WorkflowStage[] = [
  {
    step: '01',
    title: 'Problem Discovery',
    shortLabel: 'Discovery',
    summary:
      'Deconstruct the operational workflow, identify where deterministic code suffices vs. where LLMs add genuine leverage, and define clear failure boundaries before writing code.',
    practices: [
      'Clarify user tasks, input formats, and latency/reliability constraints',
      'Separate rule-based automation from generative reasoning steps',
      'Define concrete acceptance criteria and edge cases up front',
    ],
  },
  {
    step: '02',
    title: 'System Architecture',
    shortLabel: 'Architecture',
    summary:
      'Design modular boundaries between ingestion pipelines, retrieval/agent orchestration, backend APIs, and cloud infrastructure so every layer can be tested and evolved independently.',
    practices: [
      'Map data flows, state transitions, and service interfaces clearly',
      'Select single-agent, multi-agent (LangGraph), or Multi-RAG topologies intentionally',
      'Plan authentication, RBAC, and secret isolation early',
    ],
  },
  {
    step: '03',
    title: 'Data Processing',
    shortLabel: 'Data Pipeline',
    summary:
      'Build clean ingestion pipelines for documents, knowledge bases, or infrastructure telemetry—because retrieval accuracy depends directly on extraction and chunking quality.',
    practices: [
      'Normalize PDF/text extraction and preserve source citation metadata',
      'Tune chunking strategy and build domain-separated FAISS indices',
      'Validate embedding consistency across ingestion and query paths',
    ],
  },
  {
    step: '04',
    title: 'AI Integration',
    shortLabel: 'AI Layer',
    summary:
      'Connect LLM endpoints (Azure OpenAI, Azure AI Foundry) with structured prompts, grounding rules, and explicit agent graphs that minimize hallucination risk.',
    practices: [
      'Enforce grounded generation with verifiable source citations',
      'Structure multi-agent orchestration via LangGraph state graphs',
      'Keep prompts versioned, testable, and decoupled from transport code',
    ],
  },
  {
    step: '05',
    title: 'Backend Development',
    shortLabel: 'Backend APIs',
    summary:
      'Wrap AI workflows inside reliable FastAPI/Flask REST services with clear request/response schemas, error handling, and clean persistence where needed.',
    practices: [
      'Build typed REST endpoints with FastAPI and input validation',
      'Separate orchestration logic from API routing and UI components',
      'Handle upstream model errors and timeouts gracefully',
    ],
  },
  {
    step: '06',
    title: 'Testing & Evaluation',
    shortLabel: 'Evaluation',
    summary:
      'Treat AI outputs as testable engineering artifacts—pairing standard unit/API tests with automated RAG retrieval and response-accuracy test cases.',
    practices: [
      'Write Pytest suites for API contracts and automation scripts',
      'Run automated evaluation tests on retrieval relevance and grounding',
      'Debug edge cases systematically before shipping changes',
    ],
  },
  {
    step: '07',
    title: 'Cloud Deployment',
    shortLabel: 'Deployment',
    summary:
      'Package applications with Docker and deploy to cloud-native targets such as Azure Container Apps with environment-based configuration and least-privilege access.',
    practices: [
      'Containerize backend services cleanly with Docker',
      'Deploy using Azure Container Apps, Azure CLI, and Azure RBAC',
      'Manage secrets through environment variables—never hardcoded',
    ],
  },
  {
    step: '08',
    title: 'Monitoring & Improvement',
    shortLabel: 'Observability',
    summary:
      'Use cloud telemetry and operational feedback loops to spot regressions, refine retrieval quality, and continuously harden reliability in practical environments.',
    practices: [
      'Collect infrastructure and service metrics via Azure Monitor',
      'Inspect failure patterns to tighten chunking, routing, or prompts',
      'Iterate incrementally backed by regression test suites',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Project Engineer',
    company: 'Wipro',
    client: 'HP',
    period: '06 March 2026 – Present',
    location: 'India',
    summary:
      'Engineering automation workflows, integrating AI capabilities into project processes, and maintaining automated test validation suites in collaboration with cross-functional teams.',
    responsibilities: [
      'Developing automation code and scripts to streamline engineering workflows and improve application efficiency.',
      'Integrating AI capabilities into project workflows to enhance automation, optimize processes, and support intelligent engineering solutions.',
      'Designing, developing, and maintaining automated test cases to validate application functionality and improve software quality.',
      'Debugging automation scripts, executing test scenarios, and identifying issues to improve reliability and performance.',
      'Collaborating with cross-functional teams to support automation development, AI integration, and continuous engineering improvements.',
    ],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title: 'Wipro FDE Championship',
    issuer: 'Wipro',
    classification: 'Engineering Recognition',
    description:
      'Achieved recognition through the Forward Deployed Engineer (FDE) Championship for applied engineering and solution delivery.',
  },
  {
    title: 'Microsoft Frontier Transformation Engineer — TITAN Badge',
    issuer: 'Microsoft Frontier Transformation Program',
    classification: 'Program Badge (Non-Certification Credential)',
    description:
      "Earned the TITAN badge through Microsoft's Frontier Transformation program recognizing hands-on transformation and AI engineering engagement.",
  },
];

export const CERTIFICATION_CATEGORIES: CertificationCategory[] = [
  'All',
  'Microsoft & AI',
  'Cloud & AWS',
  'Software Development',
  'Networking & Cybersecurity',
  'Other Technical',
];

export const CERTIFICATIONS: CertificationItem[] = [
  // Microsoft & AI
  {
    title: 'Microsoft Certified: Multi-Agent AI Solutions Expert',
    issuer: 'Microsoft',
    category: 'Microsoft & AI',
  },
  {
    title: 'Microsoft Certified: Agentic AI Business Solutions Architect Expert',
    issuer: 'Microsoft',
    category: 'Microsoft & AI',
  },
  {
    title: 'Microsoft Azure AI Apps and Agents Developer Associate',
    issuer: 'Microsoft',
    category: 'Microsoft & AI',
  },
  {
    title: 'GitHub Copilot – Microsoft',
    issuer: 'Microsoft',
    category: 'Microsoft & AI',
  },
  // Cloud & AWS
  {
    title: 'AWS Academy Graduate – Cloud Foundations',
    issuer: 'Amazon Web Services (AWS)',
    category: 'Cloud & AWS',
  },
  {
    title: 'AWS AI-ML Virtual Internship',
    issuer: 'AWS / EduSkills',
    category: 'Cloud & AWS',
  },
  {
    title: 'AWS Data Engineering Virtual Internship',
    issuer: 'AWS / EduSkills',
    category: 'Cloud & AWS',
  },
  // Software Development
  {
    title: 'Wipro TalentNext – Java Full Stack',
    issuer: 'Wipro TalentNext',
    category: 'Software Development',
  },
  // Networking & Cybersecurity
  {
    title: 'Google Cybersecurity Certificate',
    issuer: 'Google',
    category: 'Networking & Cybersecurity',
  },
  {
    title: 'Cisco – CCNA: Introduction to Networks',
    issuer: 'Cisco Networking Academy',
    category: 'Networking & Cybersecurity',
  },
  {
    title: 'Cisco – Switching, Routing, and Wireless Essentials',
    issuer: 'Cisco Networking Academy',
    category: 'Networking & Cybersecurity',
  },
  {
    title: 'Cisco – Cybersecurity Essentials',
    issuer: 'Cisco Networking Academy',
    category: 'Networking & Cybersecurity',
  },
  // Other Technical Certifications
  {
    title: 'NPTEL – Database Management Systems',
    issuer: 'NPTEL',
    category: 'Other Technical',
  },
  {
    title: 'NPTEL – Internet of Things',
    issuer: 'NPTEL',
    category: 'Other Technical',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sri Manakula Vinayagar Engineering College',
    qualification: 'B.Tech – Computer Science and Engineering',
    note: 'Lateral Entry',
    period: '2022 – 2025',
    score: 'CGPA: 7.4',
  },
  {
    institution: 'Motilal Nehru Government Polytechnic College',
    qualification: 'Polytechnic Education',
    period: '2020 – 2022',
    score: 'Percentage: 86%',
  },
  {
    institution: 'Government Industrial Training Institute for Men',
    qualification: 'Industrial Training',
    period: '2017 – 2019',
    score: 'Percentage: 81%',
  },
  {
    institution: 'Blessed Mother Teresa Model Higher Secondary School',
    qualification: 'Higher Secondary Education',
    period: '2016 – 2017',
    score: 'Percentage: 81%',
  },
];

export const LANGUAGES: LanguageItem[] = [
  {
    language: 'Tamil',
    proficiency: 'Native Proficiency',
    levelNote: 'First language — full professional and conversational fluency',
  },
  {
    language: 'English',
    proficiency: 'Upper-Intermediate Proficiency',
    levelNote: 'Technical documentation, engineering collaboration, and presentations',
  },
  {
    language: 'Portuguese',
    proficiency: 'Elementary Proficiency',
    levelNote: 'Foundational reading and everyday communication',
  },
];
