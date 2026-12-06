import { ProjectItem } from "@/types";

export const projects: ProjectItem[] = [
  {
    slug: "camco",
    name: "CAMCO",
    fullName: "Carbon-Aware Multi-Cloud Orchestrator",
    categoryLabel: "Cloud Computing, Backend Engineering & Full Stack",
    filterCategories: ["Cloud Computing", "Backend", "Full Stack"],
    duration: "August 2025 - September 2025",
    status: "Completed Prototype",
    shortDescription:
      "Carbon-aware multi-cloud orchestration platform evaluating cloud workload placement across carbon intensity, operational cost, and latency.",
    detailedDescription:
      "CAMCO is a carbon-aware multi-cloud orchestration platform designed to evaluate cloud workload placement based on regional carbon intensity, operational cost, and network latency. It demonstrates how cloud scheduling decisions can integrate environmental sustainability signals alongside traditional performance and cost metrics.",
    problemStatement:
      "Standard cloud workload schedulers optimize almost exclusively for latency and compute cost, overlooking wide variations in regional grid carbon intensity across multi-cloud regions.",
    technicalSolution:
      "Built a FastAPI backend exposing region, telemetry signal, and job scheduling endpoints backed by SQLite persistence, paired with a React and Vite control plane for multi-factor workload placement evaluation.",
    keyFeatures: [
      "Carbon-aware cloud region evaluation",
      "Multi-factor cost, latency, and carbon efficiency analysis",
      "Automated workload placement decision logic",
      "RESTful backend architecture with FastAPI",
      "Interactive React frontend dashboard",
      "Job data persistence using SQLite",
      "API-driven cloud region and signal management",
    ],
    myContribution: [
      "Architected and implemented the FastAPI REST service (/api/regions, /api/signals, /api/jobs) and SQLite persistence layer.",
      "Designed the multi-factor scoring and optimization logic balancing carbon intensity, latency, and operational cost.",
      "Developed the responsive React, Vite, and Tailwind CSS dashboard for inspecting placement recommendations.",
    ],
    techStack: [
      "Python",
      "FastAPI",
      "React.js",
      "Vite",
      "Tailwind CSS",
      "SQLite",
      "REST APIs",
    ],
    architectureNodes: [
      "React Frontend",
      "FastAPI Backend",
      "Optimization Logic",
      "SQLite Database",
    ],
    apiEndpoints: ["/api/regions", "/api/signals", "/api/jobs"],
    githubUrl: "https://github.com/shreyashsingh4/camco",
    note: "Designed as an architectural simulation and evaluation platform rather than a live production cloud controller.",
  },
  {
    slug: "teceze-ess",
    name: "Teceze ESS",
    fullName: "Teceze Employee Self-Service Platform",
    categoryLabel: "Enterprise Software, Mobile & Full Stack Engineering",
    filterCategories: ["Enterprise Software", "Full Stack", "Backend"],
    duration: "May 2026 - August 2026",
    status: "Internship Engineering Work",
    shortDescription:
      "Full-stack enterprise employee self-service mobile and API platform centralizing attendance, leave workflows, announcements, and RBAC.",
    detailedDescription:
      "An enterprise employee self-service application developed during my Python Developer Internship at Teceze Ltd. to centralize employee-related operations and HR workflows. The platform connects a cross-platform Flutter mobile client with a Node.js/Express REST API and MongoDB Atlas.",
    problemStatement:
      "Fragmented HR operations across attendance tracking, leave approvals, holiday calendars, and organizational announcements create administrative overhead for employees and managers.",
    technicalSolution:
      "Engineered a modular REST API with Express.js and MongoDB Atlas secured by JWT sessions, bcrypt password hashing, and multi-tier role-based access control, consumed by a Riverpod-powered Flutter mobile application.",
    keyFeatures: [
      "Employee authentication with JWT session management and bcrypt password hashing",
      "Role-based access control supporting Employee, Manager, HR, and Admin roles",
      "Employee profile, department, and designation management",
      "Attendance tracking and leave application workflows",
      "Holiday calendars, company announcements, and dashboard metrics",
      "Comprehensive REST API integration verified with Postman",
    ],
    myContribution: [
      "Designed and built the Node.js, Express.js, and MongoDB Atlas backend services and data schemas.",
      "Implemented authentication middleware, password hashing, and 4-tier RBAC permissions.",
      "Developed the Flutter & Dart mobile application interfaces using Riverpod for predictable state management.",
    ],
    techStack: [
      "Flutter",
      "Dart",
      "Riverpod",
      "Node.js",
      "Express.js",
      "JavaScript",
      "MongoDB Atlas",
      "JWT",
      "bcrypt",
      "REST APIs",
    ],
    architectureNodes: [
      "Flutter Mobile App",
      "Express REST API",
      "Auth & RBAC Middleware",
      "Business Logic",
      "MongoDB Atlas",
    ],
    githubUrl: "https://github.com/shreyashsingh4/Teceze_ESS",
  },
  {
    slug: "erpnext-enterprise",
    name: "ERPNext Enterprise Implementation",
    fullName: "ERPNext Enterprise Resource Planning and CRM Customization",
    categoryLabel: "Enterprise Software, Python & Business Automation",
    filterCategories: ["Enterprise Software", "Backend"],
    duration: "May 2026 - August 2026",
    status: "Internship Case Study",
    shortDescription:
      "Enterprise ERPNext v16 and Frappe customization covering CRM pipelines, automated CSV validation, KPI dashboards, and custom UI themes.",
    detailedDescription:
      "Configured, customized, and extended ERPNext v15 to ERPNext v16 on Linux/Ubuntu infrastructure during my internship at Teceze Ltd., focusing on enterprise CRM processes, data integrity workflows, executive workspaces, and custom UI enhancements.",
    problemStatement:
      "Out-of-the-box ERP workflows required tailored CRM lead conversion pipelines, strict bulk CSV validation for employee/lead onboarding, and unified executive visibility.",
    technicalSolution:
      "Customized Frappe Framework doctypes, server-side Python validation hooks, and MariaDB/Redis-backed CRM workspaces with custom KPI cards, conversion charts, and CSS theming.",
    keyFeatures: [
      "Helped take ERPNext v15 to ERPNExt v16 and Frappe environment deployment on Linux/Ubuntu",
      "CRM workflow, lead, and opportunity pipeline customization",
      "Automated CSV data import and validation for employee and lead records",
      "Executive workspaces with KPI cards and lead conversion visualizations",
      "Custom CSS themes and ERPNext user interface improvements",
    ],
    myContribution: [
      "Configured Ubuntu development environments running ERPNext, Frappe, MariaDB, Redis, and Node.js.",
      "Built Python validation scripts and customized CRM workflows, workspaces, and KPI dashboards.",
      "Designed custom UI styling improvements to streamline internal navigation.",
    ],
    techStack: [
      "Python",
      "ERPNext v16",
      "Frappe Framework",
      "MariaDB",
      "Redis",
      "Node.js",
      "Linux",
      "Ubuntu",
      "JavaScript",
      "CSS",
      "Git",
    ],
    architectureNodes: [
      "ERPNext Web Interface",
      "Frappe Framework",
      "Python Business Logic",
      "MariaDB & Redis",
    ],
    note: "Internal internship engineering case study. Proprietary company credentials and internal systems are excluded.",
  },
  {
    slug: "finguard-ai",
    name: "FinGuard AI",
    fullName: "FinGuard – Risk Behaviour Analysis Platform",
    categoryLabel: "Artificial Intelligence, Machine Learning & Financial Analytics",
    filterCategories: ["AI/ML"],
    duration: "May 2025 – July 2025",
    status: "Completed",
    shortDescription:
      "Machine learning and deep learning risk behaviour analysis platform pairing comparative classifiers with SHAP explainability.",
    detailedDescription:
      "FinGuard is a machine learning-based risk behaviour analysis platform built to identify anomalous financial patterns and support transparent risk monitoring by combining classical ML, neural architectures, and SHAP feature attribution.",
    problemStatement:
      "Black-box financial risk models often flag anomalies without providing interpretable reasoning, making risk review and auditability difficult.",
    technicalSolution:
      "Constructed a reproducible preprocessing and feature-engineering pipeline evaluating Logistic Regression, Random Forest, Artificial Neural Networks, and LSTM models alongside SHAP explainability plots.",
    keyFeatures: [
      "Financial risk behaviour preprocessing and feature engineering",
      "Multi-model benchmarking: Logistic Regression, Random Forest, ANN, and LSTM",
      "Comparative model evaluation workflows",
      "SHAP-based global and local model explainability",
      "Visual risk pattern diagnostics using Matplotlib and Seaborn",
    ],
    myContribution: [
      "Designed the end-to-end feature engineering and model training pipeline in Python, scikit-learn, and TensorFlow.",
      "Integrated SHAP explainability to surface key risk-driving features behind model predictions.",
    ],
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "TensorFlow",
      "SHAP",
      "Matplotlib",
      "Seaborn",
    ],
    architectureNodes: [
      "Financial Dataset",
      "Preprocessing & Features",
      "ML / DL Models",
      "Model Evaluation",
      "SHAP Explainability",
    ],
    githubUrl: "https://github.com/shreyashsingh4/FinGuardAI",
  },
  {
    slug: "rupture",
    name: "Rupture",
    fullName: "Rupture – Real-Time Micro-Volatility Detector",
    categoryLabel: "Financial Technology, Data Engineering & Machine Learning",
    filterCategories: ["AI/ML", "Full Stack"],
    duration: "September 2024 - October 2024",
    status: "Live Demo Available",
    shortDescription:
      "Financial time-series anomaly detection platform identifying micro-volatility regimes via MAD-Z, CUSUM, and Isolation Forest.",
    detailedDescription:
      "Rupture is a financial time-series anomaly detection platform designed to detect sudden micro-volatility shifts and generate early-warning signals through an interactive Streamlit dashboard.",
    problemStatement:
      "Subtle micro-volatility shifts in high-frequency financial series can precede larger regime changes yet remain obscured by standard moving-average indicators.",
    technicalSolution:
      "Combined statistical change-point detection (MAD-Z score and CUSUM) with unsupervised Isolation Forest anomaly scoring over a simulated streaming pipeline visualized in Streamlit.",
    keyFeatures: [
      "Financial time-series streaming simulation",
      "MAD-Z statistical outlier detection",
      "CUSUM structural change-point detection",
      "Isolation Forest unsupervised anomaly scoring",
      "Early-warning signal alerts and comparative method views",
      "Interactive Streamlit visualization dashboard",
    ],
    myContribution: [
      "Implemented MAD-Z, CUSUM, and Isolation Forest detection engines in Python, NumPy, and scikit-learn.",
      "Built and deployed the interactive Streamlit monitoring dashboard.",
    ],
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "Streamlit",
      "Statistical Anomaly Detection",
    ],
    architectureNodes: [
      "Time-Series Data",
      "Streaming Pipeline",
      "MAD-Z / CUSUM / Isolation Forest",
      "Alert Generation",
      "Streamlit Dashboard",
    ],
    liveDemoUrl: "https://rupture.streamlit.app",
    githubUrl: "https://github.com/shreyashsingh4/rupture",
    note: "Built for analytical exploration and anomaly detection research, not live institutional trading execution.",
  },
  {
    slug: "themis",
    name: "THEMIS",
    fullName: "THEMIS – Machine Learning-Based Solar Panel Degradation Analysis",
    categoryLabel: "Research, Artificial Intelligence & Sustainable Energy",
    filterCategories: ["Research", "AI/ML"],
    duration: "May 2026",
    status: "IJIRT Accepted / SSRN Submitted",
    shortDescription:
      "Explainable ML research analyzing photovoltaic solar panel degradation drivers using XGBoost regression and SHAP.",
    detailedDescription:
      "THEMIS is a research-oriented machine learning framework focused on analyzing solar panel degradation and identifying environmental and operational factors affecting photovoltaic system performance.",
    problemStatement:
      "Predicting photovoltaic output decline accurately while understanding which physical and environmental stressors accelerate panel degradation is critical for preventive solar maintenance.",
    technicalSolution:
      "Developed a data preprocessing and XGBoost predictive modeling workflow paired with SHAP feature importance analysis to quantify degradation drivers transparently.",
    keyFeatures: [
      "Photovoltaic performance and degradation trend analysis",
      "Dataset preprocessing and feature expansion",
      "XGBoost regression predictive modeling",
      "SHAP-based feature attribution and Explainable AI",
      "Data-driven sustainable energy diagnostics",
    ],
    myContribution: [
      "Co-authored the research study and implemented the XGBoost and SHAP analytical pipeline.",
      "Structured feature importance visualizations to interpret degradation contributors.",
    ],
    techStack: [
      "Python",
      "Pandas",
      "NumPy",
      "scikit-learn",
      "XGBoost",
      "SHAP",
      "Matplotlib",
      "Seaborn",
    ],
    architectureNodes: [
      "PV Performance Data",
      "Preprocessing",
      "XGBoost Modeling",
      "SHAP Explainability",
      "Degradation Insights",
    ],
    researchPaperUrl: "https://ijirt.org/article?manuscript=201203",
    note: "Accepted by the International Journal of Innovative Research in Technology (IJIRT), with an SSRN submission.",
  },
  {
    slug: "braille-to-text",
    name: "Multilingual Braille-to-Text AI",
    fullName:
      "Multilingual Transformer-based Braille to Text Conversion with Autocorrection",
    categoryLabel: "AI, Natural Language Processing, Accessibility & Research",
    filterCategories: ["Research", "AI/ML"],
    duration: "April 2025",
    status: "Published (IJIRT, 2025)",
    shortDescription:
      "Published academic research exploring transformer-based multilingual Braille-to-text translation with automated text correction.",
    detailedDescription:
      "An academic research project published in the International Journal of Innovative Research in Technology (IJIRT) exploring transformer-based architectures for multilingual Braille-to-text conversion and automated post-conversion text correction to improve digital accessibility.",
    problemStatement:
      "Conventional rule-based Braille translation tools struggle across multilingual contexts and cannot automatically correct noisy or ambiguous character sequences.",
    technicalSolution:
      "Investigated sequence-to-sequence transformer-based NLP approaches combined with automated text correction to convert Braille representations into clean, readable multilingual text.",
    keyFeatures: [
      "Braille-to-text sequence conversion",
      "Multilingual natural language processing focus",
      "Transformer-based modeling architecture",
      "Automated post-conversion text correction",
      "Assistive technology and accessibility orientation",
    ],
    myContribution: [
      "Conducted literature review, designed the transformer-based conversion and autocorrection workflow, and co-authored the IJIRT publication.",
    ],
    techStack: [
      "Python",
      "Transformers",
      "Natural Language Processing",
      "Deep Learning",
      "Text Correction",
    ],
    architectureNodes: [
      "Braille Input Representation",
      "Transformer Encoder-Decoder",
      "Autocorrection Module",
      "Accessible Multilingual Text",
    ],
    researchPaperUrl: "https://ijirt.org/article?manuscript=176628",
  },
];
