const GH = 'https://github.com/ngohamah/'

export const profile = {
  name: 'Ngoh Rodney Amah',
  short: 'Rodney',
  role: 'Solutions Architect · Data Platforms & Security',
  cv: `/Ngoh-Rodney-Amah-CV.pdf?v=${__CV_VERSION__}`, // version updates automatically
  location: 'Kigali, Rwanda',
  timezone: 'Africa/Kigali',
  email: 'namah@alumni.cmu.edu',
  github: 'https://github.com/ngohamah',
  linkedin: 'https://www.linkedin.com/in/rodney-amah/',
}

export const stats = [
  { value: 6, suffix: '+', label: 'Years building data systems' },
  { value: 41.8, suffix: 'M', decimals: 1, label: 'Rows reconciled in one lakehouse' },
  { value: 1600, suffix: '+', label: 'Automated tests shipped on one product' },
  { value: 95, suffix: '%', label: 'Fewer pipeline failures after adding CI' },
]

export const work = [
  {
    id: 'nyc',
    index: '01',
    title: 'NYC Taxi Lakehouse',
    kicker: 'Medallion lakehouse on Microsoft Fabric',
    year: '2026',
    role: 'Data Engineer',
    image: '/img/taxi2.jpg',
    tags: ['Microsoft Fabric', 'PySpark', 'Delta Lake', 'Power BI', 'DAX'],
    headline: '41.8M trips, reconciled to the row.',
    summary:
      'An end-to-end analytics build that ingests every 2024 NYC yellow and green taxi trip, cleans them through a Bronze → Silver → Gold lakehouse and serves a five-page Direct Lake Power BI report. Everything is deployed from code through the Fabric and Power BI REST APIs.',
    problem:
      'Raw TLC trip data is huge, messy and full of impossible records: negative fares, trips that end before they start, zones that don’t exist. Dashboards built straight on top of it lie quietly.',
    built: [
      'Ingested 24 monthly Parquet files (709 MB) into Bronze Delta tables with full lineage.',
      'Validated into Silver: 98.2% passed, and all 752,299 rejected rows were kept along with the reason each one failed.',
      'Enforced reconciliation: Bronze = Silver + rejected + duplicates, and the Gold run fails if the totals drift.',
      'Pre-aggregated 41M trips into 764,873 day × zone rows (54× fewer), so every report query stays small.',
      'Built a Direct Lake model with 32 documented DAX measures and 95 visuals.',
    ],
    metrics: [
      { v: '41.8M', l: 'trips ingested' },
      { v: '$1.18B', l: 'fares analysed' },
      { v: '54×', l: 'smaller Gold layer' },
      { v: '183', l: 'automated tests' },
    ],
    flow: ['TLC Parquet', 'Bronze', 'Silver · validate', 'Gold · aggregate', 'Direct Lake BI'],
    links: [{ label: 'View repository', href: GH + 'nyc-taxi-trip-data-analysis-using-fabric' }],
  },
  {
    id: 'meridian',
    index: '02',
    title: 'Meridian Credit Risk Platform',
    kicker: 'Batch & streaming data platform · AmaliTech',
    year: '2026',
    role: 'Platform & Data Engineer',
    image: '/img/server.jpg',
    tags: ['Microsoft Fabric', 'Kafka', 'Eventhouse', 'Power BI', 'Docker'],
    headline: 'Five sources, one trusted view of credit risk.',
    summary:
      'A credit-risk platform for a bank that combines three hourly file feeds with two Kafka event streams, cleans them through a Bronze → Silver → Gold lakehouse, and serves executive, risk-operations and data-quality dashboards plus a live risk view.',
    problem:
      'Loan, bureau, transaction and market data arrived on different schedules and in different shapes, some of it carrying restricted personal data. The bank needed figures it could trace back to source, without exposing credentials or PII along the way.',
    built: [
      'Designed and built ingestion for five sources: hourly file feeds through Data Factory and two Kafka streams through Eventstreams, with events live in under 2 seconds.',
      'Connected on-premises sources through a data gateway with read-only, least-privilege access keys, and kept every credential out of code and configuration.',
      'Masked restricted PII before it reaches the reporting layers.',
      'Defined data-quality rules with quarantine and release, plus failure and recovery alerts and feed-freshness checks.',
      'Tested end to end against the client’s eight success criteria, with the workspace promoted DEV → UAT → PROD.',
    ],
    metrics: [
      { v: '5', l: 'sources, batch + streaming' },
      { v: '<2s', l: 'event to live store' },
      { v: '98.55%', l: 'records passing quality rules' },
      { v: '8', l: 'client success criteria tested' },
    ],
    flow: ['Files + Kafka', 'Bronze', 'Silver · quality', 'Gold · star schema', 'Power BI + live view'],
    links: [],
    note: 'AmaliTech project. Code is private.',
  },
  {
    id: 'voiceup',
    index: '03',
    title: 'VoiceUp',
    kicker: 'AI voice role-play platform · 7Loops',
    year: '2026',
    role: 'Technical Product Owner & Solutions Architect',
    image: '/img/mic.jpg',
    tags: ['FastAPI', 'pgvector', 'Celery', 'Deepgram', 'Claude Haiku 4.5', 'RBAC', 'Trivy'],
    headline: 'Voice turns cut from 30 seconds to 5.',
    summary:
      'VoiceUp lets students rehearse high-stakes conversations with an AI that talks back. As co-founder I led the product and architecture, directed a two-developer team and took the platform to a DECA pilot.',
    problem:
      'Early demos took 20–30 seconds to reply to each spoken turn, which kills any sense of conversation. Stakeholder feedback was arriving faster than the team could prioritise it.',
    built: [
      'Architected a RAG backend on FastAPI, pgvector and Celery, with Voxtral and Deepgram for speech and Claude Haiku 4.5 for reasoning.',
      'Directed latency work (streaming responses and caching) that brought voice-turn time down to 5–10 seconds.',
      'Turned stakeholder demos into 43 prioritised change requests and saw them through to the pilot.',
      'Built an 11-job GitLab CI pipeline with 94% coverage across 1,600+ tests, and cut test runtime by 67%.',
      'Secured the platform with token-based login and role-based access (student, instructor, admin), and gated releases on SAST, secret detection, and dependency and container scanning with Trivy.',
      'Designed dev, preprod and prod Docker deployments with rollback.',
    ],
    metrics: [
      { v: '5–10s', l: 'per voice turn, from 20–30s' },
      { v: '1,600+', l: 'tests in CI' },
      { v: '94%', l: 'coverage' },
      { v: '−67%', l: 'test runtime' },
    ],
    flow: ['Mic stream', 'Speech-to-text', 'RAG · pgvector', 'Claude Haiku', 'Voice reply'],
    links: [],
    note: 'Private product. Code is not public.',
  },
  {
    id: 'cot',
    index: '04',
    title: 'COT Positioning Engine',
    kicker: 'CFTC data pipeline for macro analysis',
    year: '2023 — now',
    role: 'Data Engineer',
    image: '/img/chart2.jpg',
    tags: ['Python', 'GitHub Actions', 'TypeScript', 'Supabase', 'Row-level security'],
    headline: 'Forty years of institutional positioning, updated every Friday.',
    summary:
      'A pipeline that pulls Commitments of Traders reports from the CFTC, merges history back to 1986 with every new week, generates bullish and bearish positioning signals, and feeds an interactive TypeScript heatmap of buying and selling pressure.',
    problem:
      'The CFTC publishes positioning data as fragmented yearly zip files in inconsistent formats. Reading institutional sentiment across markets meant hours of manual spreadsheet work every week.',
    built: [
      'Extracted and processed 5,000+ COT reports covering 10+ U.S. futures markets.',
      'Merged a saved 1986–2016 history with yearly CFTC files into one clean store.',
      'Scheduled weekly updates and price backfills as GitHub Actions workflows.',
      'Kept every credential in encrypted CI secrets and the database vault, required a shared secret on the ingestion endpoint, and locked the tables with row-level security.',
      'Verified the stored history against the regulator’s own files: 31 of 31 years identical.',
      'Shipped a TypeScript app with heatmaps showing sentiment shifts across markets.',
    ],
    metrics: [
      { v: '5,000+', l: 'reports processed' },
      { v: '1986', l: 'history goes back to' },
      { v: '10+', l: 'futures markets' },
      { v: 'Weekly', l: 'automated refresh' },
    ],
    flow: ['CFTC zips', 'Extract', 'Clean & merge', 'Signals', 'Heatmap app'],
    links: [{ label: 'View repository', href: GH + 'cftc-cot-data-extraction-pipeline' }],
  },
  {
    id: 'centreville',
    index: '05',
    title: 'Property Intelligence RAG',
    kicker: 'LLM platform · Centreville Partners, London',
    year: '2025',
    role: 'AI Engineer (contract)',
    image: '/img/london.jpg',
    tags: ['Python', 'Vector DB', 'LLM APIs', 'RAG', 'Evals'],
    headline: 'Research time per client brief cut by 45%.',
    summary:
      'A retrieval-augmented LLM platform over property listings, market reports and transaction data. Advisors ask questions in plain English and get grounded answers with citations.',
    problem:
      'Advisors spent hours digging through valuations, leases and zoning records for each client brief, and generic chatbots made things up.',
    built: [
      'Engineered ingestion and embedding pipelines that turn valuations, leases and zoning records into structured, searchable knowledge.',
      'Surfaced insights on a live dashboard covering 30+ markets.',
      'Shipped deal-screening, market-summary and client-report features with advisors.',
      'Added guardrails, accuracy and hallucination benchmarks, plus latency and cost monitoring.',
    ],
    metrics: [
      { v: '−45%', l: 'research time per brief' },
      { v: '30+', l: 'markets covered' },
      { v: 'Cited', l: 'grounded answers' },
      { v: 'Benchmarked', l: 'accuracy & hallucination' },
    ],
    flow: ['Listings & reports', 'Chunk & embed', 'Vector store', 'LLM + guardrails', 'Cited answer'],
    links: [],
    note: 'Client work. Code is confidential.',
  },
  {
    id: 'minidata',
    index: '06',
    title: 'MiniData Platform',
    kicker: 'Dockerized sales analytics pipeline',
    year: '2026',
    role: 'Data Engineer',
    image: '/img/containers.jpg',
    tags: ['Docker Compose', 'Airflow', 'PostgreSQL', 'MinIO', 'Metabase'],
    headline: 'A whole data platform in one command.',
    summary:
      'A self-contained platform that covers the full lifecycle (collection → processing → storage → visualisation), with every service in its own container.',
    problem:
      'Small teams need ingestion, orchestration, storage and BI, but rarely the budget or patience to wire up cloud services. The platform had to be reproducible on any laptop.',
    built: [
      'Containerised four services with Docker Compose: MinIO, Airflow, PostgreSQL and Metabase.',
      'Wrote an Airflow DAG that senses new CSV batches, then validates, de-duplicates and loads them idempotently.',
      'Shipped a 5-job GitHub Actions CI/CD pipeline with unit and smoke tests.',
      'Built a Metabase dashboard for non-technical stakeholders.',
    ],
    metrics: [
      { v: '4', l: 'containerised services' },
      { v: '5', l: 'CI/CD jobs' },
      { v: 'Idempotent', l: 'loads' },
      { v: '1 cmd', l: 'to run' },
    ],
    flow: ['Generator', 'MinIO', 'Airflow DAG', 'PostgreSQL', 'Metabase'],
    links: [{ label: 'View repository', href: GH + 'Dockerized-sales-data-pipeline' }],
  },
  {
    id: 'heartbeat',
    index: '07',
    title: 'Heartbeat Stream',
    kicker: 'Real-time Kafka monitoring pipeline',
    year: '2026',
    role: 'Data Engineer',
    image: '/img/ecg.jpg',
    tags: ['Kafka', 'Python', 'PostgreSQL', 'Grafana', 'Docker'],
    headline: 'Every beat streamed, checked and traced.',
    summary:
      'An event-streaming pipeline that simulates heart-rate readings from many wearers, streams them through Kafka, flags medically implausible values and stores everything in PostgreSQL for live dashboards.',
    problem:
      'Streaming data fails in quiet ways: malformed messages, impossible readings and dropped events. Each one needs to be caught, explained and kept, not silently discarded.',
    built: [
      'Built a producer that streams readings onto a Kafka topic in real time.',
      'Wrote a consumer that validates each reading and flags anything outside 60–160 bpm with a reason.',
      'Batched writes into indexed PostgreSQL tables for fast recent-activity queries.',
      'Added Grafana dashboards and CI through Docker Compose.',
      'Built a companion Spark Structured Streaming pipeline that sustained about 2,600 events per second in 0.7-second micro-batches, routing every invalid row to a reject store.',
    ],
    metrics: [
      { v: 'Real-time', l: 'event streaming' },
      { v: '60–160', l: 'bpm validation band' },
      { v: '0', l: 'silent drops' },
      { v: '2,600/s', l: 'Spark streaming throughput' },
    ],
    flow: ['Simulator', 'Kafka producer', 'Topic', 'Validate', 'Postgres → Grafana'],
    links: [
      { label: 'Kafka repository', href: GH + 'Kafka-Patient-Heartbeat-Data-Pipeline' },
      { label: 'Spark streaming repository', href: GH + 'Pyspark-batch-and-stream-processing' },
    ],
  },
  {
    id: 'lastmile',
    index: '08',
    title: 'Last Mile Auditor',
    kicker: 'E-commerce logistics pipeline & dashboard',
    year: '2026',
    role: 'Data Engineer',
    image: '/img/boxes.jpg',
    tags: ['Python', 'Pandas', 'Plotly', 'Streamlit'],
    headline: 'Why late parcels cost almost half your stars.',
    summary:
      'A pipeline and dashboard over 96,470 Brazilian e-commerce orders that traced a spike in negative reviews back to its root cause: delivery promises the network can’t keep in remote regions.',
    problem:
      'The CEO saw negative reviews climbing but couldn’t tell whether logistics, products or geography were to blame.',
    built: [
      'Joined five relational datasets, aggregating first so the merges didn’t multiply rows.',
      'Classified every order as on time, late or super late, and translated 70+ product categories.',
      'Found that super-late orders score 2.3★ against 4.3★ for on-time ones, a 47% satisfaction gap.',
      'Showed that northern states are late 3–4× more often than São Paulo hubs, and deployed the findings as a Streamlit dashboard.',
    ],
    metrics: [
      { v: '96,470', l: 'orders analysed' },
      { v: '47%', l: 'satisfaction gap' },
      { v: '3–4×', l: 'late rate in remote states' },
      { v: '5', l: 'datasets joined' },
    ],
    flow: ['5 raw tables', 'Aggregate & join', 'Classify delays', 'Geo analysis', 'Streamlit'],
    links: [
      { label: 'Live dashboard', href: 'https://verbose-dollop-iap4z67fcfrfdzaerks98a.streamlit.app/' },
      { label: 'View repository', href: GH + 'Last-mile-transportation-pipeline-project' },
    ],
  },
]

export const process = [
  {
    n: '01',
    title: 'Assess',
    line: 'Start from evidence, not assumptions.',
    body: 'Review what already exists: systems, data flows, contracts and the people who run them. Gaps, constraints and the decisions that need an owner are written down before anything gets designed.',
    proof: 'Built a 2008–2024 district yield baseline from national survey reports, with every evidence gap documented.',
    tools: ['Stakeholder interviews', 'Baseline review', 'Data profiling', 'Risk register'],
  },
  {
    n: '02',
    title: 'Architect',
    line: 'Compare options, record trade-offs, recommend one.',
    body: 'Feasible architectures are weighed on performance, maintainability, lifecycle cost and risk. Components, data flows and interfaces are drawn so every team builds against the same picture.',
    proof: 'Solutions Architect for VoiceUp: FastAPI, pgvector, Celery and speech services, end to end.',
    tools: ['Solution options', 'Interface design', 'Data-flow diagrams', 'Procurement specs & cost estimates'],
  },
  {
    n: '03',
    title: 'Specify',
    line: 'Every requirement traceable to a test.',
    body: 'Needs become measurable functional and non-functional requirements, each one linked to the specification and the test that proves it. Acceptance criteria are agreed before the build starts, not after.',
    proof: 'Kept a requirements traceability document from stakeholder need to delivery, backed by 1,600+ automated tests.',
    tools: ['Requirements traceability', 'Schema contracts', 'Acceptance criteria', 'Agile · Scrum'],
  },
  {
    n: '04',
    title: 'Integrate',
    line: 'Devices, streams, platforms and people, connected.',
    body: 'Data from field sources, APIs and event streams is landed, validated and reconciled to the row. Bad records are quarantined with a reason, so nothing disappears without a trace.',
    proof: '41.8M transport records reconciled: Bronze = Silver + rejected + duplicates.',
    tools: ['Kafka', 'PySpark', 'Airflow', 'Delta Lake', 'PostgreSQL', 'REST APIs'],
  },
  {
    n: '05',
    title: 'Test & pilot',
    line: 'Prove it end to end before it goes wide.',
    body: 'Integrated test environments, CI gates and staged deployments catch defects early. Pilots are judged against agreed criteria, and residual risks are stated plainly.',
    proof: 'Dev → preprod → prod with rollback, and a pilot shipped with DECA.',
    tools: ['GitHub Actions', 'GitLab CI', 'Docker', 'pytest', 'Monitoring & alerting'],
  },
  {
    n: '06',
    title: 'Hand over',
    line: 'Systems the next team can run without me.',
    body: 'As-built architecture, runbooks, dashboards and documentation travel with every delivery, and workshops leave the owning team confident to operate and extend it.',
    proof: 'Documentation and CI on every deliverable cut handover time and pipeline failures by 95%.',
    tools: ['Runbooks', 'Power BI', 'Grafana', 'Workshops', 'Knowledge transfer'],
  },
]

export const offerings = [
  {
    n: '01',
    title: 'AI capabilities for organisations',
    tag: 'AI that fits how your teams already work.',
    proof: 'VoiceUp voice turns cut from 30s to 5s · research time per brief down 45% at Centreville.',
  },
  {
    n: '02',
    title: 'Data governance frameworks',
    tag: 'Know where every record came from, and who may see it.',
    proof: 'PII governance pipelines, lineage and quarantine-with-reason built into every layer.',
  },
  {
    n: '03',
    title: 'Pipelines, reconciliation, alerting & monitoring',
    tag: 'Fail loudly in testing, never quietly in production.',
    proof: '8+ production pipelines · 95% fewer failures · reconciliation enforced to the row.',
  },
  {
    n: '04',
    title: 'LLM & RAG architecture',
    tag: 'Grounded answers from your own data, with citations.',
    proof: 'RAG platforms with guardrails, hallucination benchmarks and cost monitoring.',
  },
  {
    n: '05',
    title: 'Cloud-native solutions',
    tag: 'Scales with demand, recovers from failure, deploys from code.',
    proof: 'Containerised dev, preprod and prod with rollback · SAST and Trivy scanning in CI · AWS Certified Cloud Practitioner.',
  },
  {
    n: '06',
    title: 'Evidence-based research & institutional alignment',
    tag: 'Recommendations an institution can defend.',
    proof: 'Satellite crop-yield practicum with InstaDeep · options assessed on data needs, cost and feasibility.',
  },
]

export const experience = [
  {
    period: '2026 — Now',
    role: 'Data Engineering Associate',
    company: 'AmaliTech',
    place: 'Kigali, Rwanda',
    points: [
      'Designed, built and deployed 8+ end-to-end batch and streaming data pipelines and 5+ analytics dashboards across banking, e-commerce, logistics, healthcare, entertainment and edTech.',
      'Added linting, CI workflows, unit tests and documentation to every deliverable, cutting pipeline failures by 95% and shortening handover for new contributors.',
    ],
  },
  {
    period: '2026 — Now',
    role: 'Co-founder · Technical Product Owner & Solutions Architect',
    company: '7Loops Inc.',
    place: 'Delaware, USA · Remote',
    points: [
      'Leading product and architecture for VoiceUp, an AI voice role-play platform, directing a two-developer team through to a DECA pilot.',
      'Turned stakeholder demos into 43 prioritised change requests and kept a requirements traceability document from stakeholder need to delivery.',
      'Prepared procurement documentation for AI tools and platform services, with subscription and server cost estimates.',
      'Set repository and code-management rules, and designed dev, preprod and prod deployments with rollback.',
      'Architected the RAG backend and cut voice-turn response time from 20–30s to 5–10s.',
      'Built an 11-job GitLab CI pipeline: 94% coverage, 1,600+ tests and 67% faster test runs, with SAST, secret detection and Trivy container scanning.',
      'Implemented token-based authentication and role-based access control across the platform.',
    ],
  },
  {
    period: '2025',
    role: 'AI Engineer',
    company: 'Centreville Partners',
    place: 'London, UK · Remote',
    points: [
      'Built a RAG platform over property data that gives advisors grounded, cited answers and cut research time per brief by 45%.',
      'Designed ingestion and embedding pipelines that turn geolocated valuation, lease and zoning records into location-aware insights across 30+ markets.',
    ],
  },
  {
    period: '2025',
    role: 'M.S. Practicum · Data Acquisition & Geospatial Data Lead',
    company: 'InstaDeep × CMU-Africa',
    place: 'Kigali, Rwanda',
    link: { label: 'Rwanda Crop Yield Predictor', href: 'https://ypredicator.kareralabs.com' },
    points: [
      'Led data acquisition in a 5-person team building a satellite-based crop-yield estimation pipeline for Rwanda’s staple crops, scoped to include food-security alerts and a planner dashboard.',
      'Built a 2008–2024 district-level yield baseline from NISR and Ministry of Agriculture reports, documenting evidence gaps under a signed data-sharing agreement.',
      'Derived monthly NDVI, EVI, LAI and MTCI indicators from Sentinel-2 imagery, benchmarked five classifiers on 2,609 labelled field samples, and co-authored an options assessment of three modelling approaches.',
    ],
  },
  {
    period: '2024',
    role: 'Graduate Teaching Assistant',
    company: 'Carnegie Mellon University',
    place: 'Pittsburgh, USA',
    points: [
      'TA for Data Inference & Machine Learning, covering statistical inference, ML and big-data processing with Apache Spark.',
      'Reviewed students’ pandas, scikit-learn and PySpark code, and coached them on testing and reproducible analysis.',
    ],
  },
  {
    period: '2023',
    role: 'Data Annotator',
    company: 'Ayadata',
    place: 'Accra, Ghana · Remote',
    points: [
      'Produced tree-level training data from aerial imagery for crop-yield models and validated labels against the annotation guidelines.',
      'Compared labelling tools on features, export formats, collaboration and cost, and delivered an evaluation to guide software selection.',
    ],
  },
]

export const archive = [
  { year: '2026', name: 'PII Governance Pipeline', cat: 'Pipelines', stack: 'Airflow · Pandera', img: '/img/lock.jpg', href: GH + 'Data-governance-airflow-pipeline' },
  { year: '2026', name: 'Healthcare Star Schema · 8.9× faster', cat: 'Analytics', stack: 'SQL · PostgreSQL', img: '/img/corridor.jpg', href: GH + 'Healthcare-analytics-with-advanced-sql-data-modeling' },
  { year: '2026', name: 'HR Merger Deduplication', cat: 'Pipelines', stack: 'Python · Fuzzy matching', img: '/img/particles.jpg', href: GH + 'Dedups-company-mergers-python-pipeline' },
  { year: '2026', name: 'PySpark Batch & Streaming', cat: 'Streaming', stack: 'Spark Structured Streaming', img: '/img/cinema.jpg', href: GH + 'Pyspark-batch-and-stream-processing' },
  { year: '2026', name: 'Flight Price Orchestration', cat: 'Pipelines', stack: 'Apache Airflow', img: '/img/wing.jpg', href: GH + 'Apache-airflow-bangladesh-flight-price-analysis' },
  { year: '2026', name: 'TMDB Movie Analytics', cat: 'Analytics', stack: 'Pandas · REST APIs', img: '/img/cinema.jpg', href: GH + 'TMDB-Movie-Data-Analysis-Using-Pandas-and-APIs' },
  { year: '2026', name: 'Training Program KPIs', cat: 'Analytics', stack: 'Power BI', img: '/img/server.jpg', href: GH + 'Dare-careers-powerbi-dashboard' },
  { year: '2026', name: 'Inventory & Order Management', cat: 'Analytics', stack: 'SQL', img: '/img/containers.jpg', href: GH + 'Inventory-and-Order-Management-System' },
  { year: '2026', name: 'Voice Agent · STT → LLM → TTS', cat: 'AI', stack: 'Voxtral · Groq · Cartesia', img: '/img/mic.jpg', href: GH + 'voice-agent-stt-tts-test' },
  { year: '2026', name: 'Multi-stage Prompting Workflow', cat: 'AI', stack: 'Python · LLMs', img: '/img/light2.jpg', href: GH + 'Multi-stage-ai-prompting-workflow' },
  { year: '2026', name: 'Real Estate Lead Generation', cat: 'AI', stack: 'OpenAI · Search APIs', img: '/img/london.jpg', href: GH + 'leads-generation' },
  { year: '2026', name: 'Task Tracker API', cat: 'Apps', stack: 'FastAPI', img: '/img/server.jpg', href: GH + 'FastAPI-task-tracker-project' },
  { year: '2025', name: 'Rwanda Crop Yield Predictor · InstaDeep', cat: 'AI', stack: 'Sentinel-2 · Earth Engine · ML', img: '/img/kigali.jpg', href: 'https://ypredicator.kareralabs.com' },
  { year: '2024', name: 'Tweet Sentiment Analysis', cat: 'AI', stack: 'Python · NLP', img: '/img/light2.jpg', href: GH + 'tweet-extraction-and-sentiment-analysis' },
  { year: '2022', name: 'Klangoo NLP Challenge · 2nd prize', cat: 'AI', stack: 'Python · NLP', img: '/img/particles.jpg', href: GH + 'klangoo_Project' },
]

export const archiveCats = ['All', 'Pipelines', 'Streaming', 'Analytics', 'AI', 'Apps']

export const education = [
  { school: 'Carnegie Mellon University', detail: 'M.S. Information Technology · incl. Information Security', years: '2023 — 2025', place: 'Kigali & Pittsburgh' },
  { school: 'Ashesi University', detail: 'B.Sc. Computer Science', years: '2019 — 2023', place: 'Accra' },
]

export const recognition = [
  { title: 'Mastercard Foundation Scholar', year: '2019 · 2023' },
  { title: '2nd Prize, Klangoo NLP Fintech Challenge', year: '2022' },
  { title: 'AWS Certified Cloud Practitioner', year: '' },
  { title: 'Fall Exchange Semester, CMU Pittsburgh', year: '2024' },
]

export const stackMarquee = [
  'Solution architecture', 'Python', 'PySpark', 'SQL', 'Apache Airflow', 'Kafka', 'Delta Lake', 'Microsoft Fabric', 'Power BI',
  'PostgreSQL', 'Docker', 'AWS', 'RBAC & secrets management', 'SAST · Trivy', 'FastAPI', 'pgvector', 'GitHub Actions', 'Streamlit', 'Pandas', 'LLMs & RAG',
]
