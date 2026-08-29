export const projects = [
  {
    id: "1",
    title: "PitchIQ: Soccer Analytics Dashboard",
    description: "Deployed a soccer analytics system at Hacklytics @ Georgia Tech, integrating YOLOv8 detection, ByteTrack tracking, homography projection, and xT modeling with advanced CUDA acceleration.",
    problem: "Reproducing broadcast-grade positional and expected-threat (xT) analysis from ordinary match video, fast enough to run live at a hackathon, without access to proprietary tracking data.",
    challenges: "Getting geometric accuracy and inference speed to hold up at the same time was the hard part — hand-rolling CUDA kernels for homography, k-means clustering, and Voronoi rasterization (instead of generic PyTorch ops) is what kept reprojection error under 3px while still hitting the 3\xD7 speedup from TensorRT fp16 optimization.",
    results: [
      "Achieved <3px reprojection error across 4 match scenarios",
      "Reduced YOLO inference latency by 3\xD7 (14.2ms → 4.8ms)",
      "Developed custom CUDA kernels for homography, k-means clustering, and Voronoi rasterization",
      "Implemented TensorRT fp16 optimization with shared-memory tiling"
    ],
    metrics: "<3px error • 3\xD7 faster inference",
    tags: ["Python", "C++", "CUDA", "PyTorch", "OpenCV", "TensorRT", "YOLOv8", "Computer Vision"],
    website: "https://fever-perm-92569525.figma.site/"
  },
  {
    id: "2",
    title: "Balanced Meal Recommendation System",
    description: "Engineered an AI-powered meal recommendation system with automated nutrition data extraction using OCR and real-time recommendations via RAG architecture.",
    problem: "Manual nutrition data entry is the main reason people abandon meal-tracking apps — the goal was recommendations from a photo of a label, no typing required.",
    challenges: "Real-world nutrition labels are noisy — inconsistent fonts, glare, cropping — so getting OCR to 95% field accuracy took extra validation/cleanup before values reached the RAG layer, while still keeping FAISS retrieval and the FastAPI response under 2 seconds end-to-end.",
    results: [
      "95% label field accuracy across 50 images",
      "<2 second API inference latency",
      "Built RAG engine with FAISS vector indexing",
      "Deployed via FastAPI with model validation testing"
    ],
    metrics: "95% accuracy • <2s latency",
    tags: ["Python", "EasyOCR", "FAISS", "OpenAI", "RAG", "FastAPI", "Vector Search"],
    github: "https://github.com/Tejas-Chitti/Balanced-Meal-Recommendation-System",
    screenshots: [
      "/projects/balanced_meal/1.png",
      "/projects/balanced_meal/2.png",
      "/projects/balanced_meal/3.png"
    ]
  },
  {
    id: "3",
    title: "Supply Chain AI Chatbot",
    description: "Built an AI chatbot that converts natural language requests into SQL queries, accelerating supply-chain data retrieval for stakeholders with interactive dashboards.",
    problem: "Stakeholders had to run a multi-step manual lookup process every time they needed supply-chain data, slowing decisions down.",
    challenges: "Converting free-form language into correct SQL — without silently producing a wrong-but-plausible query — was the core risk. C++ parsing modules with Python bindings improved backend efficiency, and iterating on the NLP-to-SQL logic is what cut 5 manual steps down to one trustworthy query.",
    results: [
      "Reduced 5 manual lookup steps to a single query",
      "Improved query response speed with C++ parsing modules",
      "Delivered Streamlit dashboards to stakeholders",
      "Optimized backend with Python bindings for analytics accessibility"
    ],
    metrics: "5 steps → 1 query • Real-time SQL generation",
    tags: ["Python", "Streamlit", "OpenAI API", "MySQL", "C++", "NLP", "SQL"],
    github: "https://github.com/Tejas-Chitti/Supply-Chain-Chatbot"
  },
  {
    id: "4",
    title: "E-commerce Purchase Forecasting",
    description: "Improved purchase prediction accuracy by training and optimizing an XGBoost machine learning model with advanced feature engineering and cross-validation techniques.",
    problem: "The baseline logistic regression model for predicting purchase completion was overfitting, which limited how much the forecasts could be trusted for planning.",
    challenges: "The real challenge was closing the train-test gap without just tuning further — feature engineering and cross-validation cut that gap by 20%, and moving to a tuned XGBoost model delivered the 15% F1 improvement over baseline.",
    results: [
      "15% F1-score gain over logistic regression baseline",
      "Reduced train-test performance gap by 20%",
      "Applied comprehensive feature engineering",
      "Strengthened model generalization through cross-validation"
    ],
    metrics: "15% F1 improvement • 20% gap reduction",
    tags: ["Python", "XGBoost", "Pandas", "Seaborn", "Feature Engineering", "ML"],
    github: "https://github.com/Tejas-Chitti/E-commerce-Purchase-Forecasting"
  },
  {
    id: "5",
    title: "Formula 1 Race Analytics Dashboard",
    description: "Built a full-stack web application to log and analyze Formula 1 race data including lap times, tire strategies, and pit stops with a responsive frontend and RESTful API backend.",
    problem: "Fans and analysts wanted to explore lap times, tire strategy, and pit stops without digging through raw timing sheets after every race.",
    challenges: "Designing a data model that represented lap-by-lap and pit-stop data cleanly, then exposing it through an efficient REST API, was the main hurdle — the Node.js/Express backend plus MySQL schema is what made the dashboard fast enough for real-time exploration instead of static reports.",
    results: [
      "Responsive HTML/CSS/JS frontend for race data visualization",
      "Node.js/Express API backend for efficient data handling",
      "MySQL database for persistent storage",
      "Saved significant time on manual information searches"
    ],
    metrics: "Full-stack • Real-time analytics",
    tags: ["JavaScript", "Node.js", "Express", "MySQL", "HTML", "CSS", "REST API"],
    github: "https://github.com/Tejas-Chitti/F1-Race-Analytics-Dashboard"
  },
  {
    id: "6",
    title: "Financial Performance Dashboard & Forecasting Analysis",
    description: "Built an interactive Power BI dashboard integrated with SQL-based analysis and Python forecasting models to track business KPIs and surface actionable financial insights.",
    problem: "Stakeholders were pulling revenue, profitability, and cost KPIs from separate SQL queries and spreadsheets instead of one place, with no forward-looking view.",
    challenges: "Connecting SQL-based historical analysis to Python forecasting models in a way that stayed usable inside Power BI — rather than living in a separate notebook — was the main technical challenge, and choosing KPIs stakeholders actually acted on (not just the easiest ones to compute) is what surfaced the revenue drivers and cost inefficiencies.",
    results: [
      "Identified revenue drivers and cost inefficiencies through SQL analysis and forecasting models",
      "Tracked KPIs (revenue, profitability, costs) via an interactive Power BI dashboard",
      "Improved financial decision-making with data-driven insights",
      "Increased visibility into business performance across key metrics"
    ],
    metrics: "Revenue drivers identified • KPI tracking",
    tags: ["Power BI", "SQL", "Python", "Pandas", "NumPy", "Data Visualization"],
    github: "https://github.com/Tejas-Chitti/Financial-Dasboard-Forecasting-Analysis"
  }
];
