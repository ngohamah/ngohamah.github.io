const GH = 'https://github.com/ngohamah/'

export const profile = {
  name: 'Ngoh Rodney Amah',
  short: 'Rodney',
  role: 'Data & Analytics Engineer',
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
    id: 'voiceup',
    index: '02',
    title: 'VoiceUp',
    kicker: 'AI voice role-play platform · 7Loops',
    year: '2026',
    role: 'Technical Product Owner & Solutions Architect',
    image: '/img/mic.jpg',
    tags: ['FastAPI', 'pgvector', 'Celery', 'Deepgram', 'Voxtral', 'Claude Haiku 4.5'],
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
    index: '03',
    title: 'COT Positioning Engine',
    kicker: 'CFTC data pipeline for macro analysis',
    year: '2023 — now',
    role: 'Data Engineer',
    image: '/img/chart2.jpg',
    tags: ['Python', 'GitHub Actions', 'TypeScript', 'Pandas'],
    headline: 'Forty years of institutional positioning, updated every Friday.',
    summary:
      'A pipeline that pulls Commitments of Traders reports from the CFTC, merges history back to 1986 with every new week, generates bullish and bearish positioning signals, and feeds an interactive TypeScript heatmap of buying and selling pressure.',
    problem:
      'The CFTC publishes positioning data as fragmented yearly zip files in inconsistent formats. Reading institutional sentiment across markets meant hours of manual spreadsheet work every week.',
    built: [
      'Extracted and processed 5,000+ COT reports covering 10+ U.S. futures markets.',
      'Merged a saved 1986–2016 history with yearly CFTC files into one clean store.',
      'Scheduled weekly updates and price backfills as GitHub Actions workflows.',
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
    index: '04',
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
    index: '05',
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
    index: '06',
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
    ],
    metrics: [
      { v: 'Real-time', l: 'event streaming' },
      { v: '60–160', l: 'bpm validation band' },
      { v: '0', l: 'silent drops' },
      { v: 'CI', l: 'on every push' },
    ],
    flow: ['Simulator', 'Kafka producer', 'Topic', 'Validate', 'Postgres → Grafana'],
    links: [{ label: 'View repository', href: GH + 'Kafka-Patient-Heartbeat-Data-Pipeline' }],
  },
  {
    id: 'lastmile',
    index: '07',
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
    title: 'Ingest',
    line: 'Every format, landed raw and replayable.',
    body: 'CSV, JSON, XML, XLSX, REST APIs and event streams arrive as they are and stay immutable, so any run can be replayed and audited.',
    tools: ['Python', 'Pandas', 'Kafka', 'boto3', 'S3 / MinIO', 'Fabric Data Factory'],
  },
  {
    n: '02',
    title: 'Validate',
    line: 'Bad rows are quarantined with a reason, never dropped.',
    body: 'Schema contracts, type checks and business rules, reconciled to the row. Anything rejected is kept with a reason attached, so nothing disappears without a trace.',
    tools: ['Pandera', 'pytest', 'SQL checks', 'Data-quality reports'],
  },
  {
    n: '03',
    title: 'Model',
    line: 'Medallion layers, star schemas, one golden record.',
    body: 'Bronze → Silver → Gold lakehouses, dimensional models and probabilistic record linkage that turn several systems into one trusted dataset.',
    tools: ['PySpark', 'Delta Lake', 'SQL', 'PostgreSQL', 'Fabric Lakehouse'],
  },
  {
    n: '04',
    title: 'Orchestrate',
    line: 'Scheduled, tested and deployed from code.',
    body: 'DAGs, containers and CI pipelines with linting, unit tests and smoke tests, so pipelines fail loudly in CI and not quietly in production.',
    tools: ['Airflow', 'Docker', 'GitHub Actions', 'GitLab CI', 'Celery'],
  },
  {
    n: '05',
    title: 'Serve',
    line: 'Dashboards, APIs and LLMs people actually use.',
    body: 'The last mile matters most: semantic models, dashboards, APIs and grounded AI assistants that put reliable numbers in front of decision-makers.',
    tools: ['Power BI · DAX', 'Streamlit', 'Metabase', 'Grafana', 'FastAPI', 'RAG · pgvector'],
  },
]

export const experience = [
  {
    period: '2026 — Now',
    role: 'Data Engineering Associate',
    company: 'AmaliTech',
    place: 'Kigali, Rwanda',
    points: [
      'Designed, built and deployed 8+ end-to-end data pipelines and 5+ analytics dashboards across e-commerce, logistics, healthcare, entertainment and edTech.',
      'Added linting, CI workflows, unit tests and documentation to every deliverable, cutting pipeline failures by 95% and shortening handover for new contributors.',
    ],
  },
  {
    period: '2026 — Now',
    role: 'Co-founder · Technical Product Owner & Solutions Architect',
    company: '7Loops Inc.',
    place: 'Delaware, USA · Remote',
    points: [
      'Leading product and architecture for VoiceUp, an AI voice role-play platform, and directing a two-developer team through to a DECA pilot.',
      'Architected the RAG backend and cut voice-turn response time from 20–30s to 5–10s.',
      'Built an 11-job GitLab CI pipeline: 94% coverage, 1,600+ tests and 67% faster test runs.',
    ],
  },
  {
    period: '2025',
    role: 'AI Engineer',
    company: 'Centreville Partners',
    place: 'London, UK · Remote',
    points: [
      'Built a RAG platform over property data that gives advisors grounded, cited answers and cut research time per brief by 45%.',
      'Engineered ingestion and embedding pipelines that feed a live dashboard covering 30+ markets.',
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
  { year: '2026', name: 'MT5 Risk Manager', cat: 'Apps', stack: 'MQL5', img: '/img/chart2.jpg', href: GH + 'MT5BasicRiskManager' },
  { year: '2026', name: 'Rwanda Energy Calculator', cat: 'Apps', stack: 'JavaScript', img: '/img/kigali.jpg', href: GH + 'rwanda-energy-calculator-js' },
  { year: '2024', name: 'Tweet Sentiment Analysis', cat: 'AI', stack: 'Python · NLP', img: '/img/light2.jpg', href: GH + 'tweet-extraction-and-sentiment-analysis' },
  { year: '2022', name: 'Klangoo NLP Challenge · 2nd prize', cat: 'AI', stack: 'Python · NLP', img: '/img/particles.jpg', href: GH + 'klangoo_Project' },
]

export const archiveCats = ['All', 'Pipelines', 'Streaming', 'Analytics', 'AI', 'Apps']

export const education = [
  { school: 'Carnegie Mellon University', detail: 'M.S. Information Technology', years: '2023 — 2025', place: 'Kigali & Pittsburgh' },
  { school: 'Ashesi University', detail: 'B.Sc. Computer Science', years: '2019 — 2023', place: 'Accra' },
]

export const recognition = [
  { title: 'Mastercard Foundation Scholar', year: '2019 · 2023' },
  { title: '2nd Prize, Klangoo NLP Fintech Challenge', year: '2022' },
  { title: 'AWS Certified Cloud Practitioner', year: '' },
  { title: 'Fall Exchange Semester, CMU Pittsburgh', year: '2024' },
]

export const stackMarquee = [
  'Python', 'PySpark', 'SQL', 'Apache Airflow', 'Kafka', 'Delta Lake', 'Microsoft Fabric', 'Power BI',
  'PostgreSQL', 'Docker', 'AWS', 'FastAPI', 'pgvector', 'GitHub Actions', 'Streamlit', 'Pandas', 'LLMs & RAG',
]
