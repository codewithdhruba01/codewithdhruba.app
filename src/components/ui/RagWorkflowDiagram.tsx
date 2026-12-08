const RagWorkflowDiagram = () => {
  return (
    <div className="w-full bg-transparent select-none font-hanken">
      {/* Desktop / Tablet ViewBox (Symmetrical 620x790) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 620 790"
        role="img"
        aria-label="RAG pipeline workflow: Document ingestion, hybrid indexing, hybrid retrieval with fusion and reranking, then LLM generation with citations streamed to a React chat interface."
        className="hidden sm:block w-full h-auto bg-transparent"
      >
        <defs>
          <marker
            id="rag-arrow-desktop"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5.5"
            markerHeight="5.5"
            orient="auto-start-reverse"
          >
            <path
              d="M2 1L8 5L2 9"
              fill="none"
              className="stroke-neutral-400 dark:stroke-neutral-500"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* Stage 1: Ingestion */}
        <rect
          x="10"
          y="10"
          width="600"
          height="100"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="596"
          y="26"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-medium"
        >
          Ingestion
        </text>

        <g>
          <rect
            x="24"
            y="44"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
          />
          <text
            x="110"
            y="63"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-neutral-900 dark:fill-neutral-100 text-[13.5px] font-semibold"
          >
            User documents
          </text>
          <text
            x="110"
            y="81"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-neutral-500 dark:fill-neutral-400 text-[11.5px]"
          >
            Files, URLs, Drive
          </text>
        </g>

        <g>
          <rect
            x="224"
            y="44"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="310"
            y="63"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            Content extraction
          </text>
          <text
            x="310"
            y="81"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[11.5px]"
          >
            Text from sources
          </text>
        </g>

        <g>
          <rect
            x="424"
            y="44"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="510"
            y="63"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            Recursive chunking
          </text>
          <text
            x="510"
            y="81"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[11.5px]"
          >
            Split into passages
          </text>
        </g>

        <line
          x1="198"
          y1="70"
          x2="220"
          y2="70"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="398"
          y1="70"
          x2="420"
          y2="70"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        {/* Stage 2: Indexing */}
        <rect
          x="10"
          y="142"
          width="600"
          height="100"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="596"
          y="158"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-medium"
        >
          Indexing
        </text>

        <g>
          <rect
            x="24"
            y="176"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="110"
            y="195"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            Embeddings
          </text>
          <text
            x="110"
            y="213"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[11.5px]"
          >
            Vector per chunk
          </text>
        </g>

        <g>
          <rect
            x="224"
            y="176"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="310"
            y="195"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            ChromaDB
          </text>
          <text
            x="310"
            y="213"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[11.5px]"
          >
            Vector store
          </text>
        </g>

        <g>
          <rect
            x="424"
            y="176"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="510"
            y="195"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            BM25 index
          </text>
          <text
            x="510"
            y="213"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[11.5px]"
          >
            Keyword scoring
          </text>
        </g>

        {/* Connectors Stage 1 -> Stage 2 */}
        <line
          x1="510"
          y1="96"
          x2="510"
          y2="172"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M510 124 H110 V172"
          fill="none"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="198"
          y1="202"
          x2="220"
          y2="202"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        {/* Stage 3: Retrieval */}
        <rect
          x="10"
          y="274"
          width="600"
          height="282"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="596"
          y="290"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-medium"
        >
          Retrieval
        </text>

        <g>
          <rect
            x="230"
            y="302"
            width="160"
            height="38"
            rx="9"
            strokeWidth="1"
            className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
          />
          <text
            x="310"
            y="321"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-neutral-900 dark:fill-neutral-100 text-[13.5px] font-semibold"
          >
            User question
          </text>
        </g>

        <g>
          <rect
            x="110"
            y="368"
            width="176"
            height="50"
            rx="9"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="198"
            y="386"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            Dense search
          </text>
          <text
            x="198"
            y="404"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Semantic match
          </text>
        </g>

        <g>
          <rect
            x="334"
            y="368"
            width="176"
            height="50"
            rx="9"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="422"
            y="386"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            Keyword search
          </text>
          <text
            x="422"
            y="404"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            BM25 lookup
          </text>
        </g>

        <g>
          <rect
            x="190"
            y="438"
            width="240"
            height="48"
            rx="9"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="310"
            y="455"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            Reciprocal rank fusion
          </text>
          <text
            x="310"
            y="472"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Merge both rankings
          </text>
        </g>

        <g>
          <rect
            x="190"
            y="500"
            width="240"
            height="46"
            rx="9"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="310"
            y="516"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            Cross-encoder reranking
          </text>
          <text
            x="310"
            y="532"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Re-score top results
          </text>
        </g>

        {/* Connectors Stage 2 -> Stage 3 */}
        <path
          d="M310 228 V256 H148 V364"
          fill="none"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M510 228 V342 H480 V364"
          fill="none"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="275"
          y1="340"
          x2="230"
          y2="365"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="345"
          y1="340"
          x2="390"
          y2="365"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="198"
          y1="418"
          x2="255"
          y2="435"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="422"
          y1="418"
          x2="365"
          y2="435"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="310"
          y1="486"
          x2="310"
          y2="496"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        {/* Stage 4: Generation and delivery */}
        <rect
          x="10"
          y="588"
          width="600"
          height="192"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="596"
          y="604"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-medium"
        >
          Generation and delivery
        </text>

        <g>
          <rect
            x="24"
            y="622"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
          />
          <text
            x="110"
            y="641"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#712B13] dark:fill-[#FCDFD6] text-[13.5px] font-semibold"
          >
            Context assembly
          </text>
          <text
            x="110"
            y="659"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#993C1D] dark:fill-[#F2A082] text-[11.5px]"
          >
            Build the prompt
          </text>
        </g>

        <g>
          <rect
            x="224"
            y="622"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
          />
          <text
            x="310"
            y="641"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#712B13] dark:fill-[#FCDFD6] text-[13.5px] font-semibold"
          >
            LLM generation
          </text>
          <text
            x="310"
            y="659"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#993C1D] dark:fill-[#F2A082] text-[11.5px]"
          >
            Grounded answer
          </text>
        </g>

        <g>
          <rect
            x="424"
            y="622"
            width="172"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
          />
          <text
            x="510"
            y="641"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#712B13] dark:fill-[#FCDFD6] text-[13.5px] font-semibold"
          >
            Citations
          </text>
          <text
            x="510"
            y="659"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#993C1D] dark:fill-[#F2A082] text-[11.5px]"
          >
            Source references
          </text>
        </g>

        <g>
          <rect
            x="64"
            y="710"
            width="224"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
          />
          <text
            x="176"
            y="729"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#712B13] dark:fill-[#FCDFD6] text-[13.5px] font-semibold"
          >
            Token streaming
          </text>
          <text
            x="176"
            y="747"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#993C1D] dark:fill-[#F2A082] text-[11.5px]"
          >
            Server-sent events
          </text>
        </g>

        <g>
          <rect
            x="332"
            y="710"
            width="224"
            height="52"
            rx="9"
            strokeWidth="1"
            className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
          />
          <text
            x="444"
            y="729"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#712B13] dark:fill-[#FCDFD6] text-[13.5px] font-semibold"
          >
            React chat interface
          </text>
          <text
            x="444"
            y="747"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#993C1D] dark:fill-[#F2A082] text-[11.5px]"
          >
            Live cited answer
          </text>
        </g>

        {/* Connectors Stage 3 -> Stage 4 */}
        <path
          d="M310 546 V570 H110 V618"
          fill="none"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="198"
          y1="648"
          x2="220"
          y2="648"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="398"
          y1="648"
          x2="420"
          y2="648"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M510 674 V692 H176 V706"
          fill="none"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <line
          x1="290"
          y1="736"
          x2="328"
          y2="736"
          markerEnd="url(#rag-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
      </svg>

      {/* Mobile ViewBox (Native 340px width -> crystal clear readable text) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 340 706"
        role="img"
        aria-label="RAG pipeline workflow mobile diagram"
        className="block sm:hidden w-full h-auto bg-transparent"
      >
        <defs>
          <marker
            id="rag-arrow-mobile"
            viewBox="0 0 10 10"
            refX="8"
            refY="5"
            markerWidth="5"
            markerHeight="5"
            orient="auto-start-reverse"
          >
            <path
              d="M2 1L8 5L2 9"
              fill="none"
              className="stroke-neutral-400 dark:stroke-neutral-500"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </marker>
        </defs>

        {/* Stage 1: Ingestion */}
        <rect
          x="6"
          y="6"
          width="328"
          height="136"
          rx="10"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="322"
          y="20"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[10.5px] font-medium"
        >
          Ingestion
        </text>

        <rect
          x="16"
          y="34"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
        />
        <text x="88" y="50" textAnchor="middle" dominantBaseline="central" className="fill-neutral-900 dark:fill-neutral-100 text-[11.5px] font-semibold">
          User documents
        </text>
        <text x="88" y="65" textAnchor="middle" dominantBaseline="central" className="fill-neutral-500 dark:fill-neutral-400 text-[10px]">
          Files, URLs, Drive
        </text>

        <rect
          x="180"
          y="34"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
        />
        <text x="252" y="50" textAnchor="middle" dominantBaseline="central" className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[11.5px] font-semibold">
          Content extraction
        </text>
        <text x="252" y="65" textAnchor="middle" dominantBaseline="central" className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[10px]">
          Text &amp; OCR
        </text>

        <rect
          x="65"
          y="90"
          width="210"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
        />
        <text x="170" y="106" textAnchor="middle" dominantBaseline="central" className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[11.5px] font-semibold">
          Recursive chunking
        </text>
        <text x="170" y="121" textAnchor="middle" dominantBaseline="central" className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[10px]">
          Split into passages
        </text>

        <line x1="162" y1="55" x2="176" y2="55" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <path d="M252 76 V82 H170 V87" fill="none" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />

        {/* Stage 2: Indexing */}
        <rect
          x="6"
          y="160"
          width="328"
          height="136"
          rx="10"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="322"
          y="174"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[10.5px] font-medium"
        >
          Indexing
        </text>

        <rect
          x="16"
          y="188"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
        />
        <text x="88" y="204" textAnchor="middle" dominantBaseline="central" className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[11.5px] font-semibold">
          Embeddings
        </text>
        <text x="88" y="219" textAnchor="middle" dominantBaseline="central" className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[10px]">
          Vector per chunk
        </text>

        <rect
          x="180"
          y="188"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
        />
        <text x="252" y="204" textAnchor="middle" dominantBaseline="central" className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[11.5px] font-semibold">
          ChromaDB
        </text>
        <text x="252" y="219" textAnchor="middle" dominantBaseline="central" className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[10px]">
          Vector store
        </text>

        <rect
          x="65"
          y="244"
          width="210"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
        />
        <text x="170" y="260" textAnchor="middle" dominantBaseline="central" className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[11.5px] font-semibold">
          BM25 index
        </text>
        <text x="170" y="275" textAnchor="middle" dominantBaseline="central" className="fill-[#534AB7] dark:fill-[#A8A1F5] text-[10px]">
          Keyword scoring
        </text>

        <path d="M170 132 V148 H88 V184" fill="none" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <line x1="162" y1="209" x2="176" y2="209" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />

        {/* Stage 3: Retrieval */}
        <rect
          x="6"
          y="314"
          width="328"
          height="210"
          rx="10"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="322"
          y="328"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[10.5px] font-medium"
        >
          Retrieval
        </text>

        <rect
          x="100"
          y="336"
          width="140"
          height="32"
          rx="8"
          strokeWidth="1"
          className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
        />
        <text x="170" y="352" textAnchor="middle" dominantBaseline="central" className="fill-neutral-900 dark:fill-neutral-100 text-[11.5px] font-semibold">
          User question
        </text>

        <rect
          x="16"
          y="384"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
        />
        <text x="88" y="400" textAnchor="middle" dominantBaseline="central" className="fill-[#085041] dark:fill-[#C7F5E5] text-[11.5px] font-semibold">
          Dense search
        </text>
        <text x="88" y="415" textAnchor="middle" dominantBaseline="central" className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[10px]">
          Semantic match
        </text>

        <rect
          x="180"
          y="384"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
        />
        <text x="252" y="400" textAnchor="middle" dominantBaseline="central" className="fill-[#085041] dark:fill-[#C7F5E5] text-[11.5px] font-semibold">
          Keyword search
        </text>
        <text x="252" y="415" textAnchor="middle" dominantBaseline="central" className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[10px]">
          BM25 lookup
        </text>

        <rect
          x="16"
          y="442"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
        />
        <text x="88" y="458" textAnchor="middle" dominantBaseline="central" className="fill-[#085041] dark:fill-[#C7F5E5] text-[11.5px] font-semibold">
          Reciprocal rank fusion
        </text>
        <text x="88" y="473" textAnchor="middle" dominantBaseline="central" className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[10px]">
          Merge rankings
        </text>

        <rect
          x="180"
          y="442"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
        />
        <text x="252" y="458" textAnchor="middle" dominantBaseline="central" className="fill-[#085041] dark:fill-[#C7F5E5] text-[11.5px] font-semibold">
          Cross-encoder
        </text>
        <text x="252" y="473" textAnchor="middle" dominantBaseline="central" className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[10px]">
          Re-score results
        </text>

        <line x1="140" y1="368" x2="105" y2="381" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <line x1="200" y1="368" x2="235" y2="381" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <line x1="88" y1="426" x2="88" y2="439" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <line x1="252" y1="426" x2="145" y2="439" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <line x1="162" y1="463" x2="176" y2="463" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />

        {/* Stage 4: Generation and delivery */}
        <rect
          x="6"
          y="542"
          width="328"
          height="156"
          rx="10"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="322"
          y="556"
          textAnchor="end"
          dominantBaseline="central"
          className="fill-neutral-500 dark:fill-neutral-400 text-[10.5px] font-medium"
        >
          Generation and delivery
        </text>

        <rect
          x="16"
          y="570"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
        />
        <text x="88" y="586" textAnchor="middle" dominantBaseline="central" className="fill-[#712B13] dark:fill-[#FCDFD6] text-[11.5px] font-semibold">
          Context assembly
        </text>
        <text x="88" y="601" textAnchor="middle" dominantBaseline="central" className="fill-[#993C1D] dark:fill-[#F2A082] text-[10px]">
          Build the prompt
        </text>

        <rect
          x="180"
          y="570"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
        />
        <text x="252" y="586" textAnchor="middle" dominantBaseline="central" className="fill-[#712B13] dark:fill-[#FCDFD6] text-[11.5px] font-semibold">
          LLM &amp; Citations
        </text>
        <text x="252" y="601" textAnchor="middle" dominantBaseline="central" className="fill-[#993C1D] dark:fill-[#F2A082] text-[10px]">
          Grounded answer
        </text>

        <rect
          x="16"
          y="634"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
        />
        <text x="88" y="650" textAnchor="middle" dominantBaseline="central" className="fill-[#712B13] dark:fill-[#FCDFD6] text-[11.5px] font-semibold">
          Token streaming
        </text>
        <text x="88" y="665" textAnchor="middle" dominantBaseline="central" className="fill-[#993C1D] dark:fill-[#F2A082] text-[10px]">
          Server-sent events
        </text>

        <rect
          x="180"
          y="634"
          width="144"
          height="42"
          rx="8"
          strokeWidth="1"
          className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
        />
        <text x="252" y="650" textAnchor="middle" dominantBaseline="central" className="fill-[#712B13] dark:fill-[#FCDFD6] text-[11.5px] font-semibold">
          React chat UI
        </text>
        <text x="252" y="665" textAnchor="middle" dominantBaseline="central" className="fill-[#993C1D] dark:fill-[#F2A082] text-[10px]">
          Live cited answer
        </text>

        <path d="M252 484 V530 H88 V566" fill="none" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <line x1="162" y1="591" x2="176" y2="591" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <path d="M252 612 V622 H88 V630" fill="none" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
        <line x1="162" y1="655" x2="176" y2="655" markerEnd="url(#rag-arrow-mobile)" strokeWidth="1.4" className="stroke-neutral-400 dark:stroke-neutral-500" />
      </svg>
    </div>
  );
};

export default RagWorkflowDiagram;
