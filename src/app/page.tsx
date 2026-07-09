const navItems = ["Home", "Exhibits", "Blueprints", "About", "Contact"];

const featuredExhibits = [
  {
    index: "01",
    title: "Authentication System",
    description:
      "Session auth, protected routes, role policy, recovery flows, and audit-ready event trails.",
    metric: "12.4K",
    status: "LIVE",
  },
  {
    index: "02",
    title: "AI Agent Framework",
    description:
      "Tool calling, memory, streaming responses, job handoff, and resilient agent execution.",
    metric: "9.7K",
    status: "LIVE",
  },
  {
    index: "03",
    title: "RAG Knowledge System",
    description:
      "Upload, chunk, embed, retrieve, cite, and observe answers across private data stores.",
    metric: "8.2K",
    status: "LIVE",
  },
];

const collection = [
  ["01", "Auth", "LIVE"],
  ["02", "Access Control", "LIVE"],
  ["03", "File Uploads", "IN PROGRESS"],
  ["04", "Payments", "IN PROGRESS"],
  ["05", "Realtime Chat", "PLANNED"],
  ["06", "Team Graph", "PLANNED"],
  ["07", "AI Agents", "LIVE"],
  ["08", "RAG System", "LIVE"],
  ["09", "Monitoring", "IN PROGRESS"],
  ["10", "Security Suite", "PLANNED"],
];

function LogoMark() {
  return (
    <div className="logo-mark" aria-hidden="true">
      <span>M</span>
    </div>
  );
}

function SystemBlueprint() {
  return (
    <svg
      className="system-blueprint"
      viewBox="0 0 980 560"
      role="img"
      aria-label="Abstract blueprint of interconnected software systems"
    >
      <defs>
        <pattern id="node-grid" width="24" height="24" patternUnits="userSpaceOnUse">
          <path d="M 24 0 L 0 0 0 24" />
        </pattern>
      </defs>

      <rect className="svg-grid" width="980" height="560" fill="url(#node-grid)" />

      <g className="connection-lines">
        <path d="M145 172 H262 V238 H362" />
        <path d="M468 238 H594 V158 H720" />
        <path d="M468 308 H594 V395 H720" />
        <path d="M262 398 V330 H362" />
        <path d="M315 110 H490 V175" />
        <path d="M490 385 V452 H654" />
        <path d="M196 452 H362 V384" />
        <path d="M786 238 H858 V328 H782" />
      </g>

      <g className="blueprint-card" transform="translate(92 126)">
        <rect width="116" height="88" />
        <path d="M20 24 H96 M20 44 H82 M20 64 H70" />
        <text x="20" y="104">API GATEWAY</text>
      </g>

      <g className="blueprint-card" transform="translate(362 188)">
        <rect width="126" height="106" />
        <path d="M28 36 H98 M28 58 H88 M28 80 H72" />
        <circle cx="104" cy="28" r="5" />
        <circle cx="104" cy="78" r="5" />
        <text x="14" y="124">AGENT RUNTIME</text>
      </g>

      <g className="blueprint-card" transform="translate(702 114)">
        <rect width="150" height="108" />
        <path d="M32 76 H118" />
        <path d="M46 36 C46 20 68 20 68 36 C82 22 108 35 98 56 C124 60 118 86 94 84 H48 C24 84 24 56 46 54 Z" />
        <circle cx="48" cy="54" r="3" />
        <circle cx="72" cy="44" r="3" />
        <circle cx="95" cy="60" r="3" />
        <text x="18" y="126">AI BRAIN</text>
      </g>

      <g className="blueprint-card" transform="translate(714 356)">
        <rect width="138" height="100" />
        <path d="M30 34 H74 V70 H30 Z" />
        <path d="M86 34 H110 V70 H86 Z" />
        <path d="M30 82 H110" />
        <text x="22" y="118">SERVER BLOCKS</text>
      </g>

      <g className="database-node" transform="translate(114 350)">
        <ellipse cx="62" cy="18" rx="54" ry="18" />
        <path d="M8 18 V92 C8 102 32 112 62 112 C92 112 116 102 116 92 V18" />
        <path d="M8 56 C8 66 32 76 62 76 C92 76 116 66 116 56" />
        <text x="18" y="140">VECTOR STORE</text>
      </g>

      <g className="shield-node" transform="translate(244 74)">
        <path d="M62 6 L116 28 V76 C116 116 86 140 62 152 C38 140 8 116 8 76 V28 Z" />
        <path d="M42 76 L57 91 L88 56" />
        <text x="8" y="178">AUTH SHIELD</text>
      </g>

      <g className="graph-node" transform="translate(622 386)">
        <circle cx="28" cy="28" r="8" />
        <circle cx="96" cy="20" r="8" />
        <circle cx="74" cy="74" r="8" />
        <circle cx="134" cy="64" r="8" />
        <path d="M36 27 L88 21 M35 33 L67 68 M82 71 L126 65 M101 27 L128 57" />
        <text x="-4" y="116">VECTOR GRAPH</text>
      </g>

      <g className="pipeline-node" transform="translate(420 426)">
        <path d="M0 38 H52 L68 20 H132 L148 38 H196" />
        <path d="M0 72 H84 L100 54 H196" />
        <circle cx="52" cy="38" r="5" />
        <circle cx="132" cy="20" r="5" />
        <circle cx="84" cy="72" r="5" />
        <circle cx="100" cy="54" r="5" />
        <text x="22" y="110">DATA PIPELINES</text>
      </g>

      <g className="measurement">
        <path d="M92 72 H884 M92 72 V88 M884 72 V88" />
        <text x="452" y="62">SYSTEM MAP 1440</text>
        <path d="M894 112 V488 M878 112 H894 M878 488 H894" />
        <text x="912" y="314" transform="rotate(90 912 314)">
          CONTROL PLANE
        </text>
      </g>
    </svg>
  );
}

function ExhibitIcon({ index }: { index: string }) {
  return (
    <svg className="exhibit-icon" viewBox="0 0 96 96" aria-hidden="true">
      {index === "01" && (
        <>
          <path d="M48 18 C30 18 20 31 20 48 C20 62 28 75 42 80" />
          <path d="M48 28 C36 28 30 36 30 48 C30 58 36 66 46 68" />
          <path d="M48 38 C42 38 39 42 39 48 C39 54 43 58 50 58" />
          <path d="M56 20 C70 24 78 35 78 50 C78 63 72 73 60 80" />
          <path d="M58 32 C66 36 70 42 70 50 C70 58 66 64 58 68" />
        </>
      )}
      {index === "02" && (
        <>
          <path d="M28 62 C16 62 12 46 24 40 C22 28 36 20 46 28 C56 16 74 26 70 42 C84 46 80 68 64 66" />
          <circle cx="48" cy="36" r="4" />
          <circle cx="66" cy="48" r="4" />
          <circle cx="50" cy="66" r="4" />
          <path d="M52 38 L62 46 M64 51 L53 64 M48 40 L50 62" />
        </>
      )}
      {index === "03" && (
        <>
          <ellipse cx="48" cy="24" rx="24" ry="10" />
          <path d="M24 24 V64 C24 70 35 76 48 76 C61 76 72 70 72 64 V24" />
          <path d="M24 44 C24 50 35 56 48 56 C61 56 72 50 72 44" />
          <path d="M14 38 H4 M92 38 H82 M14 60 H4 M92 60 H82" />
        </>
      )}
    </svg>
  );
}

export default function Home() {
  return (
    <div className="museum-page">
      <div className="ambient-grid" aria-hidden="true" />
      <header className="site-header">
        <a className="brand" href="#home" aria-label="The Museum home">
          <LogoMark />
          <span>
            <strong>The Museum</strong>
            <small>Developer Systems Archive</small>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Primary navigation">
          {navItems.map((item, index) => (
            <a href={`#${item.toLowerCase()}`} key={item}>
              <span>{String(index + 1).padStart(2, "0")}.</span>
              {item}
            </a>
          ))}
        </nav>

        <div className="build-chip" aria-label="Build status">
          <span>Build 1.0.24</span>
          <strong>Blueprint Mode</strong>
        </div>
      </header>

      <main>
        <section className="hero-section blueprint-frame" id="home">
          <div className="section-index">01</div>
          <SystemBlueprint />
          <div className="hero-content">
            <p className="eyebrow">Developer Systems Archive</p>
            <h1>The Museum</h1>
            <p className="hero-lede">
              A living collection of full-stack, AI, infrastructure, and
              security engineering exhibits.
            </p>
            <p className="hero-copy">
              Built from first principles and preserved as working systems:
              auth flows, RAG pipelines, agent runtimes, deployment patterns,
              database design, and production security.
            </p>
            <div className="hero-actions">
              <a className="primary-action" href="#exhibits">
                Explore Exhibits
                <span aria-hidden="true">-&gt;</span>
              </a>
              <a className="secondary-action" href="#blueprints">
                View Blueprints
              </a>
            </div>
          </div>
          <div className="hero-status" aria-label="System status">
            <span />
            All systems nominal
          </div>
        </section>

        <section className="feature-section blueprint-frame" id="exhibits">
          <div className="section-heading">
            <div>
              <span className="section-index inline">02</span>
              <h2>Top Exhibits</h2>
              <p>The most explored systems</p>
            </div>
            <a href="#collection">View all exhibits -&gt;</a>
          </div>

          <div className="featured-grid">
            {featuredExhibits.map((exhibit) => (
              <article className="featured-card" key={exhibit.title}>
                <span className="card-index">{exhibit.index}</span>
                <ExhibitIcon index={exhibit.index} />
                <h3>{exhibit.title}</h3>
                <p>{exhibit.description}</p>
                <div className="card-footer">
                  <span>{exhibit.metric}</span>
                  <strong>{exhibit.status}</strong>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="collection-section blueprint-frame" id="collection">
          <div className="section-heading compact">
            <div>
              <span className="section-index inline">03</span>
              <h2>All Exhibits</h2>
              <p>Browse the complete collection</p>
            </div>
            <div className="tabs" aria-label="Collection filters">
              <span>All</span>
              <span>Core</span>
              <span>AI</span>
              <span>Infra</span>
              <span>Security</span>
            </div>
          </div>

          <div className="collection-grid">
            {collection.map(([index, title, status]) => (
              <article className="collection-card" key={title}>
                <span className="card-index">{index}</span>
                <span className="plus-mark" aria-hidden="true">
                  +
                </span>
                <h3>{title}</h3>
                <p data-status={status}>{status}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lower-grid" id="about">
          <article className="about-panel blueprint-frame">
            <span className="section-index inline">04</span>
            <h2>About The Museum</h2>
            <p>
              The Museum is an engineering archive for complete, understandable
              systems. Each exhibit captures the idea, implementation, tests,
              edge cases, architecture notes, and the production tradeoffs that
              make the system real.
            </p>
          </article>

          <article className="process-panel blueprint-frame" id="blueprints">
            <span className="section-index inline">05</span>
            <h2>Blueprint Method</h2>
            <div className="radar" aria-hidden="true">
              <span />
              <span />
              <span />
            </div>
            <ul>
              <li>Plan</li>
              <li>Design</li>
              <li>Build</li>
              <li>Test</li>
              <li>Document</li>
              <li>Deploy</li>
            </ul>
          </article>

          <article className="contact-panel blueprint-frame" id="contact">
            <span className="section-index inline">06</span>
            <h2>Connect</h2>
            <p>Interested in building systems that deserve to be preserved?</p>
            <a className="primary-action small" href="mailto:hello@themuseum.dev">
              Send a Message
              <span aria-hidden="true">-&gt;</span>
            </a>
            <div className="contact-lines">
              <span>hello@themuseum.dev</span>
              <span>github.com/themuseum</span>
              <span>themuseum.dev</span>
            </div>
          </article>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand" href="#home" aria-label="The Museum home">
          <LogoMark />
          <span>
            <strong>The Museum</strong>
            <small>Developer Systems Archive</small>
          </span>
        </a>
        <p>Handcrafted systems. Meaningful impact.</p>
        <span>2026 The Museum</span>
      </footer>
    </div>
  );
}
