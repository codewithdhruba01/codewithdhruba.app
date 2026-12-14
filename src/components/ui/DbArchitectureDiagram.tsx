const DbArchitectureDiagram = () => {
  return (
    <div className="w-full bg-transparent select-none font-hanken">
      {/* Desktop / Tablet ViewBox (Side-by-side 632x344) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="24 8 632 344"
        role="img"
        aria-label="Storage architecture: Application data goes through SQLAlchemy ORM into PostgreSQL or SQLite for local development. Document chunks go through an embedding model into ChromaDB and also into a BM25 index."
        className="hidden sm:block w-full h-auto bg-transparent"
      >
        <defs>
          <marker
            id="db-arrow-desktop"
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

        {/* Left Panel: Relational storage */}
        <rect
          x="40"
          y="20"
          width="290"
          height="320"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="60"
          y="40"
          dominantBaseline="central"
          className="fill-neutral-700 dark:fill-neutral-300 text-[13px] font-medium"
        >
          Relational storage
        </text>

        <g>
          <rect
            x="95"
            y="62"
            width="180"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
          />
          <text
            x="185"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-neutral-900 dark:fill-neutral-100 text-[13.5px] font-semibold"
          >
            Application data
          </text>
        </g>

        <line
          x1="185"
          y1="106"
          x2="185"
          y2="134"
          markerEnd="url(#db-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        <g>
          <rect
            x="95"
            y="138"
            width="180"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="185"
            y="160"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            SQLAlchemy ORM
          </text>
        </g>

        <line
          x1="185"
          y1="182"
          x2="185"
          y2="206"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M185 206 H115 V236"
          fill="none"
          markerEnd="url(#db-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M185 206 H255 V236"
          fill="none"
          markerEnd="url(#db-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        {/* PostgreSQL Cylinder */}
        <g>
          <path
            d="M55 248 A60 8 0 0 1 175 248 V312 A60 8 0 0 1 55 312 Z"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <ellipse
            cx="115"
            cy="248"
            rx="60"
            ry="8"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="115"
            y="278"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            PostgreSQL
          </text>
          <text
            x="115"
            y="296"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Production
          </text>
        </g>

        {/* SQLite Cylinder */}
        <g>
          <path
            d="M195 248 A60 8 0 0 1 315 248 V312 A60 8 0 0 1 195 312 Z"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <ellipse
            cx="255"
            cy="248"
            rx="60"
            ry="8"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="255"
            y="278"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            SQLite
          </text>
          <text
            x="255"
            y="296"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Local development
          </text>
        </g>

        {/* Right Panel: Search storage */}
        <rect
          x="350"
          y="20"
          width="290"
          height="320"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="370"
          y="40"
          dominantBaseline="central"
          className="fill-neutral-700 dark:fill-neutral-300 text-[13px] font-medium"
        >
          Search storage
        </text>

        <g>
          <rect
            x="410"
            y="62"
            width="180"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
          />
          <text
            x="500"
            y="84"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-neutral-900 dark:fill-neutral-100 text-[13.5px] font-semibold"
          >
            Document chunks
          </text>
        </g>

        <line
          x1="500"
          y1="106"
          x2="500"
          y2="130"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M500 130 H430 V156"
          fill="none"
          markerEnd="url(#db-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M500 130 H570 V156"
          fill="none"
          markerEnd="url(#db-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        <g>
          <rect
            x="365"
            y="160"
            width="130"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="430"
            y="182"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            Embedding model
          </text>
        </g>

        <g>
          <rect
            x="515"
            y="160"
            width="110"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
          />
          <text
            x="570"
            y="182"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#712B13] dark:fill-[#FCDFD6] text-[13.5px] font-semibold"
          >
            BM25 index
          </text>
        </g>

        <line
          x1="430"
          y1="204"
          x2="430"
          y2="236"
          markerEnd="url(#db-arrow-desktop)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        {/* ChromaDB Cylinder */}
        <g>
          <path
            d="M370 248 A60 8 0 0 1 490 248 V312 A60 8 0 0 1 370 312 Z"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <ellipse
            cx="430"
            cy="248"
            rx="60"
            ry="8"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="430"
            y="278"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            ChromaDB
          </text>
          <text
            x="430"
            y="296"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Vector store
          </text>
        </g>
      </svg>

      {/* Mobile Stacked ViewBox (320x670) */}
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 320 670"
        role="img"
        aria-label="Storage architecture: Application data goes through SQLAlchemy ORM into PostgreSQL or SQLite for local development. Document chunks go through an embedding model into ChromaDB and also into a BM25 index."
        className="block sm:hidden w-full h-auto bg-transparent"
      >
        <defs>
          <marker
            id="db-arrow-mobile"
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

        {/* Top Panel: Relational storage */}
        <rect
          x="10"
          y="10"
          width="300"
          height="318"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="26"
          y="30"
          dominantBaseline="central"
          className="fill-neutral-700 dark:fill-neutral-300 text-[13px] font-medium"
        >
          Relational storage
        </text>

        <g>
          <rect
            x="70"
            y="50"
            width="180"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
          />
          <text
            x="160"
            y="72"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-neutral-900 dark:fill-neutral-100 text-[13.5px] font-semibold"
          >
            Application data
          </text>
        </g>

        <line
          x1="160"
          y1="94"
          x2="160"
          y2="122"
          markerEnd="url(#db-arrow-mobile)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        <g>
          <rect
            x="70"
            y="126"
            width="180"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="160"
            y="148"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13.5px] font-semibold"
          >
            SQLAlchemy ORM
          </text>
        </g>

        <line
          x1="160"
          y1="170"
          x2="160"
          y2="194"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M160 194 H90 V224"
          fill="none"
          markerEnd="url(#db-arrow-mobile)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M160 194 H230 V224"
          fill="none"
          markerEnd="url(#db-arrow-mobile)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        {/* PostgreSQL Cylinder */}
        <g>
          <path
            d="M30 236 A60 8 0 0 1 150 236 V300 A60 8 0 0 1 30 300 Z"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <ellipse
            cx="90"
            cy="236"
            rx="60"
            ry="8"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="90"
            y="266"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            PostgreSQL
          </text>
          <text
            x="90"
            y="284"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Production
          </text>
        </g>

        {/* SQLite Cylinder */}
        <g>
          <path
            d="M170 236 A60 8 0 0 1 290 236 V300 A60 8 0 0 1 170 300 Z"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <ellipse
            cx="230"
            cy="236"
            rx="60"
            ry="8"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="230"
            y="266"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            SQLite
          </text>
          <text
            x="230"
            y="284"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Local development
          </text>
        </g>

        {/* Bottom Panel: Search storage */}
        <rect
          x="10"
          y="342"
          width="300"
          height="318"
          rx="12"
          fill="none"
          strokeWidth="1"
          strokeDasharray="4 4"
          className="stroke-neutral-900/15 dark:stroke-white/15"
        />
        <text
          x="26"
          y="362"
          dominantBaseline="central"
          className="fill-neutral-700 dark:fill-neutral-300 text-[13px] font-medium"
        >
          Search storage
        </text>

        <g>
          <rect
            x="70"
            y="382"
            width="180"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#F4F4F5] stroke-[#A1A1AA] dark:fill-[#18181B] dark:stroke-[#3F3F46]"
          />
          <text
            x="160"
            y="404"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-neutral-900 dark:fill-neutral-100 text-[13.5px] font-semibold"
          >
            Document chunks
          </text>
        </g>

        <line
          x1="160"
          y1="426"
          x2="160"
          y2="450"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M160 450 H92 V476"
          fill="none"
          markerEnd="url(#db-arrow-mobile)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />
        <path
          d="M160 450 H232 V476"
          fill="none"
          markerEnd="url(#db-arrow-mobile)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        <g>
          <rect
            x="24"
            y="480"
            width="136"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#EEEDFE] stroke-[#6359C7] dark:fill-[#1B1830] dark:stroke-[#6D64D3]"
          />
          <text
            x="92"
            y="502"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#3C3489] dark:fill-[#E4E2FF] text-[13px] font-semibold"
          >
            Embedding model
          </text>
        </g>

        <g>
          <rect
            x="174"
            y="480"
            width="116"
            height="44"
            rx="9"
            strokeWidth="1"
            className="fill-[#FAECE7] stroke-[#B8502C] dark:fill-[#2A1813] dark:stroke-[#C86442]"
          />
          <text
            x="232"
            y="502"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#712B13] dark:fill-[#FCDFD6] text-[13px] font-semibold"
          >
            BM25 index
          </text>
        </g>

        <line
          x1="92"
          y1="524"
          x2="92"
          y2="556"
          markerEnd="url(#db-arrow-mobile)"
          strokeWidth="1.5"
          className="stroke-neutral-400 dark:stroke-neutral-500"
        />

        {/* ChromaDB Cylinder */}
        <g>
          <path
            d="M32 568 A60 8 0 0 1 152 568 V632 A60 8 0 0 1 32 632 Z"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <ellipse
            cx="92"
            cy="568"
            rx="60"
            ry="8"
            strokeWidth="1"
            className="fill-[#E1F5EE] stroke-[#168567] dark:fill-[#102820] dark:stroke-[#1F8A68]"
          />
          <text
            x="92"
            y="598"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#085041] dark:fill-[#C7F5E5] text-[13.5px] font-semibold"
          >
            ChromaDB
          </text>
          <text
            x="92"
            y="616"
            textAnchor="middle"
            dominantBaseline="central"
            className="fill-[#0F6E56] dark:fill-[#6AD4B1] text-[11.5px]"
          >
            Vector store
          </text>
        </g>
      </svg>
    </div>
  );
};

export default DbArchitectureDiagram;
