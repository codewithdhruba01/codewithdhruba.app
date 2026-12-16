type Tone = 'neutral' | 'purple' | 'emerald' | 'amber';

const TONE_BOX: Record<Tone, string> = {
  neutral: 'fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]',
  purple: 'fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]',
  emerald: 'fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]',
  amber: 'fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]',
};

const TONE_TITLE: Record<Tone, string> = {
  neutral: 'fill-neutral-900 dark:fill-neutral-100',
  purple: 'fill-[#3C3489] dark:fill-[#E4E2FF]',
  emerald: 'fill-[#085041] dark:fill-[#C7F5E5]',
  amber: 'fill-[#712B13] dark:fill-[#FCDFD6]',
};

const TONE_SUBTITLE: Record<Tone, string> = {
  neutral: 'fill-neutral-500 dark:fill-neutral-400',
  purple: 'fill-[#534AB7] dark:fill-[#A8A1F5]',
  emerald: 'fill-[#0F6E56] dark:fill-[#6AD4B1]',
  amber: 'fill-[#993C1D] dark:fill-[#F2A082]',
};

interface NodeProps {
  x: number;
  y: number;
  w: number;
  h: number;
  title: string;
  subtitle?: string;
  tone: Tone;
}

const NodeBox = ({ x, y, w, h, title, subtitle, tone }: NodeProps) => {
  const cx = x + w / 2;
  const titleY = subtitle ? y + h / 2 - 8 : y + h / 2;
  const subY = y + h / 2 + 10;

  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="9" strokeWidth="1" className={TONE_BOX[tone]} />
      <text
        x={cx}
        y={titleY}
        textAnchor="middle"
        dominantBaseline="central"
        className={`${TONE_TITLE[tone]} text-[13px] font-semibold`}
      >
        {title}
      </text>
      {subtitle && (
        <text
          x={cx}
          y={subY}
          textAnchor="middle"
          dominantBaseline="central"
          className={`${TONE_SUBTITLE[tone]} text-[11px]`}
        >
          {subtitle}
        </text>
      )}
    </g>
  );
};

interface StageFrameProps {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  labelAlign?: 'left' | 'right';
}

const StageFrame = ({ x, y, w, h, label, labelAlign = 'right' }: StageFrameProps) => (
  <>
    <rect
      x={x}
      y={y}
      width={w}
      height={h}
      rx="12"
      fill="none"
      strokeWidth="1"
      strokeDasharray="4 4"
      className="stroke-neutral-900/15 dark:stroke-white/15"
    />
    <text
      x={labelAlign === 'right' ? x + w - 14 : x + 16}
      y={y + 18}
      textAnchor={labelAlign === 'right' ? 'end' : 'start'}
      dominantBaseline="central"
      className="fill-neutral-500 dark:fill-neutral-400 text-[11px] font-medium"
    >
      {label}
    </text>
  </>
);

const ArrowMarker = ({ id }: { id: string }) => (
  <defs>
    <marker
      id={id}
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
);

const ARROW_CLS = 'stroke-neutral-400 dark:stroke-neutral-500';

/**
 * Diagram 1: Core MCP Architecture Workflow (Host -> Client -> Transport -> Server Primitives -> Backends)
 */
export const McpArchitectureWorkflow = () => (
  <div className="w-full bg-transparent select-none font-hanken" style={{ opacity: 1 }}>
    {/* Desktop / Tablet View */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 620 564"
      role="img"
      aria-label="MCP architecture workflow: User prompt goes to AI Host and MCP Client, crosses JSON-RPC 2.0 over STDIO or Streamable HTTP to MCP Server primitives, and connects securely to databases, APIs, and auth policies."
      className="hidden sm:block w-full h-auto bg-transparent"
    >
      <ArrowMarker id="mcp-arch-arrow-d" />

      {/* Stage 1: Host & Client Layer */}
      <StageFrame x={10} y={10} w={600} h={102} label="Host & Client Layer" />
      <NodeBox x={24} y={44} w={172} h={52} title="User prompt" subtitle="Natural language intent" tone="neutral" />
      <NodeBox x={224} y={44} w={172} h={52} title="MCP Host" subtitle="Claude, IDE, Agent app" tone="purple" />
      <NodeBox x={424} y={44} w={172} h={52} title="MCP Client" subtitle="1:1 server session" tone="purple" />
      <line x1="196" y1="70" x2="220" y2="70" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />
      <line x1="396" y1="70" x2="420" y2="70" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />

      {/* Stage 1 -> Stage 2 */}
      <path
        d="M510 96 V122 H310 V168"
        fill="none"
        strokeWidth="1.5"
        markerEnd="url(#mcp-arch-arrow-d)"
        className={ARROW_CLS}
      />

      {/* Stage 2: JSON-RPC Protocol & Transport Bridge */}
      <StageFrame x={10} y={138} w={600} h={104} label="Protocol & Transport Bridge" />
      <NodeBox x={24} y={172} w={172} h={52} title="STDIO transport" subtitle="Local child process" tone="amber" />
      <NodeBox x={224} y={172} w={172} h={52} title="JSON-RPC 2.0" subtitle="Requests & schemas" tone="purple" />
      <NodeBox x={424} y={172} w={172} h={52} title="Streamable HTTP" subtitle="POST + SSE streaming" tone="amber" />
      <line x1="224" y1="198" x2="200" y2="198" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />
      <line x1="396" y1="198" x2="420" y2="198" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />

      {/* Stage 2 -> Stage 3 */}
      <path d="M110 224 V256 H510 V224" fill="none" strokeWidth="1.5" className={ARROW_CLS} />
      <line x1="310" y1="256" x2="310" y2="290" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />

      {/* Stage 3: MCP Server Primitives */}
      <StageFrame x={10} y={272} w={600} h={144} label="MCP Server Primitives" />
      <NodeBox x={215} y={294} w={190} h={36} title="MCP Server" tone="emerald" />
      <line x1="310" y1="330" x2="310" y2="342" strokeWidth="1.5" className={ARROW_CLS} />
      <path d="M310 342 H110 V350" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />
      <line x1="310" y1="342" x2="310" y2="350" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />
      <path d="M310 342 H510 V350" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />

      <NodeBox x={24} y={354} w={172} h={48} title="Tools" subtitle="Model-called actions" tone="emerald" />
      <NodeBox x={224} y={354} w={172} h={48} title="Resources" subtitle="App-read context data" tone="emerald" />
      <NodeBox x={424} y={354} w={172} h={48} title="Prompts" subtitle="User-picked templates" tone="emerald" />

      {/* Stage 3 -> Stage 4 */}
      <line x1="110" y1="402" x2="110" y2="474" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />
      <line x1="310" y1="402" x2="310" y2="474" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />
      <line x1="510" y1="402" x2="510" y2="474" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-d)" className={ARROW_CLS} />

      {/* Stage 4: Connected Systems & Guardrails */}
      <StageFrame x={10} y={444} w={600} h={108} label="Backend Systems & Governance" />
      <NodeBox x={24} y={478} w={172} h={52} title="Databases & Files" subtitle="PostgreSQL, local FS" tone="neutral" />
      <NodeBox x={224} y={478} w={172} h={52} title="APIs & SaaS" subtitle="GitHub, Slack, Stripe" tone="neutral" />
      <NodeBox x={424} y={478} w={172} h={52} title="Auth & Guardrails" subtitle="OAuth scopes, schemas" tone="amber" />
    </svg>

    {/* Mobile Stacked View */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 680"
      role="img"
      aria-label="MCP architecture workflow on mobile"
      className="block sm:hidden w-full h-auto bg-transparent"
    >
      <ArrowMarker id="mcp-arch-arrow-m" />

      <StageFrame x={10} y={10} w={300} h={172} label="Host & Client Layer" />
      <NodeBox x={32} y={46} w={256} h={44} title="User prompt -> MCP Host" subtitle="Claude, IDE, AI assistant" tone="neutral" />
      <line x1="160" y1="90" x2="160" y2="114" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={32} y={118} w={256} h={48} title="MCP Client" subtitle="1:1 JSON-RPC 2.0 session" tone="purple" />

      <line x1="160" y1="166" x2="160" y2="228" strokeWidth="1.5" className={ARROW_CLS} />
      <path d="M160 228 H90 V240" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-m)" className={ARROW_CLS} />
      <path d="M160 228 H230 V240" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-m)" className={ARROW_CLS} />

      <StageFrame x={10} y={196} w={300} h={116} label="Transport Bridge" />
      <NodeBox x={26} y={244} w={128} h={50} title="STDIO" subtitle="Local process" tone="amber" />
      <NodeBox x={166} y={244} w={128} h={50} title="HTTP + SSE" subtitle="Remote cloud" tone="amber" />

      <path d="M90 294 V320 H230 V294" fill="none" strokeWidth="1.5" className={ARROW_CLS} />
      <line x1="160" y1="320" x2="160" y2="364" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-m)" className={ARROW_CLS} />

      <StageFrame x={10} y={332} w={300} h={196} label="MCP Server Primitives" />
      <NodeBox x={32} y={368} w={256} h={42} title="Tools (Model actions)" tone="emerald" />
      <NodeBox x={32} y={420} w={256} h={42} title="Resources (Read-only context)" tone="emerald" />
      <NodeBox x={32} y={472} w={256} h={42} title="Prompts (Guided templates)" tone="emerald" />

      <line x1="160" y1="514" x2="160" y2="574" strokeWidth="1.5" className={ARROW_CLS} />
      <path d="M160 574 H90 V588" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-m)" className={ARROW_CLS} />
      <path d="M160 574 H230 V588" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-arch-arrow-m)" className={ARROW_CLS} />

      <StageFrame x={10} y={546} w={300} h={120} label="Backend Systems" />
      <NodeBox x={26} y={592} w={128} h={52} title="DB & APIs" subtitle="Data & actions" tone="neutral" />
      <NodeBox x={166} y={592} w={128} h={52} title="Governance" subtitle="Auth & schemas" tone="amber" />
    </svg>
  </div>
);

/**
 * Diagram 2: Transport Workflows (Local STDIO vs Remote Streamable HTTP)
 */
export const McpTransportsWorkflow = () => (
  <div className="w-full bg-transparent select-none font-hanken" style={{ opacity: 1 }}>
    {/* Desktop Side-by-Side */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="24 8 632 368"
      role="img"
      aria-label="MCP Transport workflows: Local STDIO uses child process stdin and stdout pipes for single-client apps; Streamable HTTP uses HTTPS POST and SSE behind a load balancer for scalable multi-agent production."
      className="hidden sm:block w-full h-auto bg-transparent"
    >
      <ArrowMarker id="mcp-tx-arrow-d" />

      {/* Left: STDIO */}
      <StageFrame x={40} y={20} w={290} h={344} label="Local STDIO workflow" labelAlign="left" />
      <NodeBox x={75} y={60} w={220} h={46} title="Host app (IDE / Desktop)" subtitle="Spawns local child process" tone="neutral" />
      <line x1="185" y1="106" x2="185" y2="134" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-d)" className={ARROW_CLS} />
      <NodeBox x={75} y={138} w={220} h={48} title="STDIN / STDOUT pipe" subtitle="JSON-RPC 2.0 stream" tone="purple" />
      <line x1="185" y1="186" x2="185" y2="212" strokeWidth="1.5" className={ARROW_CLS} />
      <path d="M185 212 H115 V240" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-d)" className={ARROW_CLS} />
      <path d="M185 212 H255 V240" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-d)" className={ARROW_CLS} />
      <NodeBox x={55} y={244} w={120} h={52} title="MCP Server" subtitle="Single-tenant" tone="emerald" />
      <NodeBox x={195} y={244} w={120} h={52} title="STDERR logs" subtitle="Safe debug output" tone="amber" />
      <text
        x="185"
        y="328"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-neutral-500 dark:fill-neutral-400 text-[11.5px]"
      >
        Zero network overhead • 1 client per process
      </text>

      {/* Right: Streamable HTTP */}
      <StageFrame x={350} y={20} w={290} h={344} label="Streamable HTTP workflow" labelAlign="left" />
      <NodeBox x={385} y={60} w={220} h={46} title="Remote AI clients" subtitle="Multiple hosts & agents" tone="neutral" />
      <line x1="495" y1="106" x2="495" y2="134" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-d)" className={ARROW_CLS} />
      <NodeBox x={385} y={138} w={220} h={48} title="HTTPS POST + SSE" subtitle="OAuth2 Bearer token auth" tone="purple" />
      <line x1="495" y1="186" x2="495" y2="212" strokeWidth="1.5" className={ARROW_CLS} />
      <path d="M495 212 H425 V240" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-d)" className={ARROW_CLS} />
      <path d="M495 212 H565 V240" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-d)" className={ARROW_CLS} />
      <NodeBox x={365} y={244} w={120} h={52} title="Scaled servers" subtitle="Docker / K8s pods" tone="emerald" />
      <NodeBox x={505} y={244} w={120} h={52} title="Cloud systems" subtitle="Postgres / SaaS APIs" tone="emerald" />
      <text
        x="495"
        y="328"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-neutral-500 dark:fill-neutral-400 text-[11.5px]"
      >
        Horizontally scalable • Production ready
      </text>
    </svg>

    {/* Mobile Stacked */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 718"
      role="img"
      aria-label="MCP Transport workflows on mobile"
      className="block sm:hidden w-full h-auto bg-transparent"
    >
      <ArrowMarker id="mcp-tx-arrow-m" />

      {/* Top: STDIO */}
      <StageFrame x={10} y={10} w={300} h={342} label="Local STDIO workflow" labelAlign="left" />
      <NodeBox x={50} y={50} w={220} h={46} title="Host app (IDE / Desktop)" subtitle="Spawns local child process" tone="neutral" />
      <line x1="160" y1="96" x2="160" y2="124" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={50} y={128} w={220} h={48} title="STDIN / STDOUT pipe" subtitle="JSON-RPC 2.0 stream" tone="purple" />
      <line x1="160" y1="176" x2="160" y2="202" strokeWidth="1.5" className={ARROW_CLS} />
      <path d="M160 202 H90 V230" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-m)" className={ARROW_CLS} />
      <path d="M160 202 H230 V230" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={26} y={234} w={128} h={52} title="MCP Server" subtitle="Single-tenant" tone="emerald" />
      <NodeBox x={166} y={234} w={128} h={52} title="STDERR logs" subtitle="Safe debug output" tone="amber" />
      <text
        x="160"
        y="318"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-neutral-500 dark:fill-neutral-400 text-[11px]"
      >
        Zero network overhead • 1 client per process
      </text>

      {/* Bottom: Streamable HTTP */}
      <StageFrame x={10} y={366} w={300} h={342} label="Streamable HTTP workflow" labelAlign="left" />
      <NodeBox x={50} y={406} w={220} h={46} title="Remote AI clients" subtitle="Multiple hosts & agents" tone="neutral" />
      <line x1="160" y1="452" x2="160" y2="480" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={50} y={484} w={220} h={48} title="HTTPS POST + SSE" subtitle="OAuth2 Bearer token auth" tone="purple" />
      <line x1="160" y1="532" x2="160" y2="558" strokeWidth="1.5" className={ARROW_CLS} />
      <path d="M160 558 H90 V586" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-m)" className={ARROW_CLS} />
      <path d="M160 558 H230 V586" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-tx-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={26} y={590} w={128} h={52} title="Scaled servers" subtitle="Docker / K8s pods" tone="emerald" />
      <NodeBox x={166} y={590} w={128} h={52} title="Cloud systems" subtitle="Postgres / SaaS APIs" tone="emerald" />
      <text
        x="160"
        y="674"
        textAnchor="middle"
        dominantBaseline="central"
        className="fill-neutral-500 dark:fill-neutral-400 text-[11px]"
      >
        Horizontally scalable • Production ready
      </text>
    </svg>
  </div>
);

/**
 * Diagram 3: End-to-End Execution & Sequence Workflow (Handshake -> Selection -> Execution -> Response)
 */
export const McpRequestLifecycleWorkflow = () => (
  <div className="w-full bg-transparent select-none font-hanken" style={{ opacity: 1 }}>
    {/* Desktop View */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 620 582"
      role="img"
      aria-label="End-to-end MCP request lifecycle: initialize handshake, tools/list discovery, LLM tool selection with tools/call, schema and auth checks, database query, and grounded final answer."
      className="hidden sm:block w-full h-auto bg-transparent"
    >
      <ArrowMarker id="mcp-seq-arrow-d" />

      {/* Stage 1: Handshake & Discovery */}
      <StageFrame x={10} y={10} w={600} h={104} label="1. Handshake & Capability Discovery" />
      <NodeBox x={24} y={44} w={172} h={52} title="initialize" subtitle="Version & capabilities" tone="purple" />
      <NodeBox x={224} y={44} w={172} h={52} title="initialized" subtitle="Session ready signal" tone="purple" />
      <NodeBox x={424} y={44} w={172} h={52} title="tools/list" subtitle="Load JSON tool schemas" tone="purple" />
      <line x1="196" y1="70" x2="220" y2="70" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />
      <line x1="396" y1="70" x2="420" y2="70" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />

      <path d="M510 96 V122 H110 V168" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />

      {/* Stage 2: Query & Tool Call */}
      <StageFrame x={10} y={138} w={600} h={104} label="2. Prompt & Model Tool Selection" />
      <NodeBox x={24} y={172} w={172} h={52} title="User asks question" subtitle={`"Where is order #12345?"`} tone="neutral" />
      <NodeBox x={224} y={172} w={172} h={52} title="LLM picks tool" subtitle="get_order_status(12345)" tone="amber" />
      <NodeBox x={424} y={172} w={172} h={52} title="Client sends tools/call" subtitle="JSON-RPC request" tone="purple" />
      <line x1="196" y1="198" x2="220" y2="198" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />
      <line x1="396" y1="198" x2="420" y2="198" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />

      <path d="M510 224 V252 H160 V296" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />

      {/* Stage 3: Server Execution & Guardrails */}
      <StageFrame x={10} y={266} w={600} h={172} label="3. Server Guardrails & Execution" />
      <NodeBox x={55} y={300} w={210} h={50} title="Validate schema & auth" subtitle="OAuth scope + Pydantic check" tone="emerald" />
      <line x1="265" y1="325" x2="351" y2="325" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />
      <NodeBox x={355} y={300} w={210} h={50} title="Execute tool handler" subtitle="SELECT status FROM orders" tone="emerald" />
      <path d="M460 350 V364 H310 V374" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />
      <NodeBox x={175} y={378} w={270} h={46} title="Structured JSON result" subtitle={`{ "status": "Shipped", "eta": "2 days" }`} tone="emerald" />

      <path d="M310 424 V452 H110 V494" fill="none" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />

      {/* Stage 4: Grounded Response Delivery */}
      <StageFrame x={10} y={464} w={600} h={108} label="4. Grounded Answer Delivery" />
      <NodeBox x={24} y={498} w={172} h={52} title="JSON-RPC response" subtitle="Returned to MCP Client" tone="purple" />
      <NodeBox x={224} y={498} w={172} h={52} title="LLM reads tool output" subtitle="Synthesizes verified reply" tone="amber" />
      <NodeBox x={424} y={498} w={172} h={52} title="Streamed to user" subtitle={`"Order #12345 is shipped"`} tone="neutral" />
      <line x1="196" y1="524" x2="220" y2="524" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />
      <line x1="396" y1="524" x2="420" y2="524" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-d)" className={ARROW_CLS} />
    </svg>

    {/* Mobile View */}
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 320 778"
      role="img"
      aria-label="MCP request lifecycle workflow on mobile"
      className="block sm:hidden w-full h-auto bg-transparent"
    >
      <ArrowMarker id="mcp-seq-arrow-m" />

      <StageFrame x={10} y={10} w={300} h={142} label="1. Handshake & Discovery" />
      <NodeBox x={32} y={44} w={256} h={38} title="initialize -> initialized" tone="purple" />
      <line x1="160" y1="82" x2="160" y2="96" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={32} y={100} w={256} h={40} title="tools/list (Load JSON schemas)" tone="purple" />

      <line x1="160" y1="140" x2="160" y2="196" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />

      <StageFrame x={10} y={166} w={300} h={168} label="2. Prompt & Tool Call" />
      <NodeBox x={32} y={200} w={256} h={40} title={`User: "Where is order #12345?"`} tone="neutral" />
      <line x1="160" y1="240" x2="160" y2="260" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={32} y={264} w={256} h={54} title="LLM picks tool -> tools/call" subtitle={`get_order_status({ order_id: 12345 })`} tone="amber" />

      <line x1="160" y1="318" x2="160" y2="378" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />

      <StageFrame x={10} y={348} w={300} h={218} label="3. Server Guardrails & DB" />
      <NodeBox x={32} y={382} w={256} h={44} title="Validate schema & auth scope" tone="emerald" />
      <line x1="160" y1="426" x2="160" y2="444" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={32} y={448} w={256} h={44} title="Run DB handler -> JSON result" tone="emerald" />
      <line x1="160" y1="492" x2="160" y2="508" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={32} y={512} w={256} h={40} title={`{"status": "Shipped", "eta": "2 days"}`} tone="emerald" />

      <line x1="160" y1="552" x2="160" y2="610" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />

      <StageFrame x={10} y={580} w={300} h={184} label="4. Grounded Answer Delivery" />
      <NodeBox x={32} y={614} w={256} h={44} title="JSON-RPC result -> Client" tone="purple" />
      <line x1="160" y1="658" x2="160" y2="676" strokeWidth="1.5" markerEnd="url(#mcp-seq-arrow-m)" className={ARROW_CLS} />
      <NodeBox x={32} y={680} w={256} h={68} title="LLM synthesizes & streams reply" subtitle={`"Your order #12345 has shipped"`} tone="neutral" />
    </svg>
  </div>
);
