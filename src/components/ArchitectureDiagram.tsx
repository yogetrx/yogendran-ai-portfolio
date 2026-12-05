import type { ProjectCaseStudy } from '../data/portfolio';

interface ArchitectureDiagramProps {
  projectId: ProjectCaseStudy['id'];
  compact?: boolean;
}

export function ArchitectureDiagram({
  projectId,
  compact = false,
}: ArchitectureDiagramProps) {
  const heightClass = compact ? 'h-48 sm:h-52' : 'h-60 sm:h-72';

  if (projectId === 'cloudops-swarm') {
    return (
      <div
        className={`w-full overflow-hidden rounded-lg border border-white/[0.07] bg-[#070B14] p-4 ${heightClass}`}
      >
        <svg
          viewBox="0 0 760 220"
          role="img"
          aria-label="CloudOps Swarm system architecture: Azure Monitor telemetry feeds LangGraph multi-agent orchestration with Azure AI Foundry and FastAPI services deployed on Azure Container Apps."
          className="h-full w-full"
        >
          <defs>
            <marker
              id="arrowBlue1"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
            </marker>
            <marker
              id="arrowViolet1"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#8B5CF6" />
            </marker>
          </defs>

          {/* Telemetry Source */}
          <rect x="16" y="54" width="152" height="106" rx="8" fill="#0E1526" stroke="#1E293B" strokeWidth="1.2" />
          <text x="30" y="80" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">TELEMETRY LAYER</text>
          <text x="30" y="102" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Azure Monitor</text>
          <text x="30" y="122" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Infra Metrics &amp; Logs</text>
          <text x="30" y="140" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Azure Identity / RBAC</text>

          {/* Arrow 1 -> 2 */}
          <line x1="168" y1="107" x2="212" y2="107" stroke="#3B82F6" strokeWidth="1.5" markerEnd="url(#arrowBlue1)" />

          {/* LangGraph Orchestrator */}
          <rect x="218" y="24" width="236" height="168" rx="8" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.55" strokeWidth="1.3" />
          <text x="234" y="48" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">LANGGRAPH MULTI-AGENT SWARM</text>

          <rect x="234" y="60" width="204" height="32" rx="6" fill="#131E35" stroke="#1E293B" />
          <text x="246" y="80" fill="#E2E8F0" fontSize="11.5" fontFamily="DM Sans, sans-serif">1. Telemetry Collector Agent</text>

          <rect x="234" y="100" width="204" height="32" rx="6" fill="#131E35" stroke="#1E293B" />
          <text x="246" y="120" fill="#E2E8F0" fontSize="11.5" fontFamily="DM Sans, sans-serif">2. Operational Analysis Agent</text>

          <rect x="234" y="140" width="204" height="32" rx="6" fill="#131E35" stroke="#1E293B" />
          <text x="246" y="160" fill="#E2E8F0" fontSize="11.5" fontFamily="DM Sans, sans-serif">3. Insight Synthesis Agent</text>

          {/* Arrow 2 -> Foundry (top right) */}
          <line x1="454" y1="68" x2="508" y2="68" stroke="#8B5CF6" strokeWidth="1.5" markerEnd="url(#arrowViolet1)" />

          {/* Azure AI Foundry */}
          <rect x="514" y="28" width="228" height="74" rx="8" fill="#121226" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="1.2" />
          <text x="530" y="52" fill="#A78BFA" fontSize="10" fontFamily="JetBrains Mono, monospace">MODEL REASONING</text>
          <text x="530" y="73" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Azure AI Foundry</text>
          <text x="530" y="90" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Managed LLM Endpoints</text>

          {/* Arrow 2 -> Container Apps (bottom right) */}
          <line x1="454" y1="146" x2="508" y2="146" stroke="#3B82F6" strokeWidth="1.5" markerEnd="url(#arrowBlue1)" />

          {/* Azure Container Apps */}
          <rect x="514" y="116" width="228" height="76" rx="8" fill="#0E1526" stroke="#1E293B" strokeWidth="1.2" />
          <text x="530" y="140" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">CLOUD RUNTIME</text>
          <text x="530" y="161" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Azure Container Apps</text>
          <text x="530" y="178" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Backend APIs &amp; Operational UI</text>
        </svg>
      </div>
    );
  }

  if (projectId === 'multi-rag-helpdesk') {
    return (
      <div
        className={`w-full overflow-hidden rounded-lg border border-white/[0.07] bg-[#070B14] p-4 ${heightClass}`}
      >
        <svg
          viewBox="0 0 760 220"
          role="img"
          aria-label="Multi-RAG-Helpdesk system architecture: FastAPI routes queries across domain-specific FAISS indices, retrieves semantic chunks for Azure OpenAI grounded answers with citations, verified by automated evaluation tests."
          className="h-full w-full"
        >
          <defs>
            <marker
              id="arrowBlue2"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
            </marker>
            <marker
              id="arrowViolet2"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#8B5CF6" />
            </marker>
          </defs>

          {/* FastAPI Router */}
          <rect x="16" y="42" width="160" height="100" rx="8" fill="#0E1526" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="1.2" />
          <text x="30" y="66" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">API &amp; ROUTING</text>
          <text x="30" y="88" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">FastAPI Router</text>
          <text x="30" y="108" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Intent Classification &amp;</text>
          <text x="30" y="124" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">KB Domain Selection</text>

          {/* Arrow 1 -> 2 */}
          <line x1="176" y1="92" x2="216" y2="92" stroke="#3B82F6" strokeWidth="1.5" markerEnd="url(#arrowBlue2)" />

          {/* Multi-KB FAISS */}
          <rect x="222" y="22" width="220" height="140" rx="8" fill="#0F172A" stroke="#1E293B" strokeWidth="1.2" />
          <text x="238" y="45" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">FAISS MULTI-KB INDICES</text>

          <rect x="238" y="56" width="188" height="28" rx="5" fill="#131E35" stroke="#1E293B" />
          <text x="248" y="74" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">Knowledge Base A (Vectors)</text>

          <rect x="238" y="90" width="188" height="28" rx="5" fill="#131E35" stroke="#1E293B" />
          <text x="248" y="108" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">Knowledge Base B (Vectors)</text>

          <rect x="238" y="124" width="188" height="28" rx="5" fill="#131E35" stroke="#1E293B" />
          <text x="248" y="142" fill="#E2E8F0" fontSize="11" fontFamily="DM Sans, sans-serif">Semantic Embeddings Search</text>

          {/* Arrow 2 -> 3 */}
          <line x1="442" y1="92" x2="486" y2="92" stroke="#8B5CF6" strokeWidth="1.5" markerEnd="url(#arrowViolet2)" />

          {/* Azure OpenAI Synthesis */}
          <rect x="492" y="34" width="250" height="116" rx="8" fill="#121226" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="1.2" />
          <text x="508" y="58" fill="#A78BFA" fontSize="10" fontFamily="JetBrains Mono, monospace">GROUNDED GENERATION</text>
          <text x="508" y="80" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Azure OpenAI</text>
          <text x="508" y="100" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Context-Constrained Response</text>
          <text x="508" y="118" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">+ Verifiable Source Citations</text>
          <text x="508" y="137" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Azure Static Web Frontend</text>

          {/* Automated Evaluation Bar */}
          <rect x="16" y="174" width="726" height="34" rx="6" fill="#0B1322" stroke="#1E293B" strokeDasharray="4 4" />
          <text x="30" y="195" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">AUTOMATED EVALUATION</text>
          <text x="194" y="195" fill="#94A3B8" fontSize="10.5" fontFamily="DM Sans, sans-serif">
            Test-case suite validating retrieval relevance, KB routing accuracy &amp; citation grounding
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`w-full overflow-hidden rounded-lg border border-white/[0.07] bg-[#070B14] p-4 ${heightClass}`}
    >
      <svg
        viewBox="0 0 760 220"
        role="img"
        aria-label="YogeAI Document Assistant architecture: Streamlit interface sends PDF uploads to FastAPI for text extraction, chunking, embeddings, FAISS indexing, and Azure OpenAI cited Q&A."
        className="h-full w-full"
      >
        <defs>
          <marker
            id="arrowBlue3"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#3B82F6" />
          </marker>
          <marker
            id="arrowViolet3"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="6"
            markerHeight="6"
            orient="auto-start-reverse"
          >
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#8B5CF6" />
          </marker>
        </defs>

        {/* Step 1: UI */}
        <rect x="16" y="48" width="144" height="122" rx="8" fill="#0E1526" stroke="#1E293B" strokeWidth="1.2" />
        <text x="30" y="72" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">CLIENT UI</text>
        <text x="30" y="94" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Streamlit / Web</text>
        <text x="30" y="114" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">PDF Upload &amp;</text>
        <text x="30" y="130" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Interactive Q&amp;A</text>
        <text x="30" y="152" fill="#64748B" fontSize="10" fontFamily="JetBrains Mono, monospace">Vercel Hosted</text>

        <line x1="160" y1="109" x2="196" y2="109" stroke="#3B82F6" strokeWidth="1.5" markerEnd="url(#arrowBlue3)" />

        {/* Step 2: Ingestion */}
        <rect x="202" y="48" width="166" height="122" rx="8" fill="#0F172A" stroke="#3B82F6" strokeOpacity="0.5" strokeWidth="1.2" />
        <text x="216" y="72" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">FASTAPI INGESTION</text>
        <text x="216" y="94" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Parse &amp; Chunk</text>
        <text x="216" y="114" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">PDF Text Extraction</text>
        <text x="216" y="132" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Metadata Chunking</text>
        <text x="216" y="150" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Dense Embeddings</text>

        <line x1="368" y1="109" x2="404" y2="109" stroke="#3B82F6" strokeWidth="1.5" markerEnd="url(#arrowBlue3)" />

        {/* Step 3: FAISS */}
        <rect x="410" y="48" width="142" height="122" rx="8" fill="#0E1526" stroke="#1E293B" strokeWidth="1.2" />
        <text x="424" y="72" fill="#60A5FA" fontSize="10" fontFamily="JetBrains Mono, monospace">VECTOR STORE</text>
        <text x="424" y="94" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">FAISS Index</text>
        <text x="424" y="114" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Top-K Similarity</text>
        <text x="424" y="132" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Chunk Retrieval</text>

        <line x1="552" y1="109" x2="588" y2="109" stroke="#8B5CF6" strokeWidth="1.5" markerEnd="url(#arrowViolet3)" />

        {/* Step 4: Azure OpenAI */}
        <rect x="594" y="48" width="150" height="122" rx="8" fill="#121226" stroke="#8B5CF6" strokeOpacity="0.5" strokeWidth="1.2" />
        <text x="608" y="72" fill="#A78BFA" fontSize="10" fontFamily="JetBrains Mono, monospace">ANSWER ENGINE</text>
        <text x="608" y="94" fill="#F8FAFC" fontSize="13" fontWeight="600" fontFamily="Plus Jakarta Sans, sans-serif">Azure OpenAI</text>
        <text x="608" y="114" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">Contextual Answer</text>
        <text x="608" y="132" fill="#94A3B8" fontSize="11" fontFamily="DM Sans, sans-serif">+ Source Citations</text>
      </svg>
    </div>
  );
}
