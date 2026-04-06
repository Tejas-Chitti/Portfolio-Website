import { ExternalLink } from "lucide-react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
const projects = [
  {
    id: "1",
    title: "PitchIQ: Soccer Analytics Dashboard",
    description: "Deployed a soccer analytics system at Hacklytics @ Georgia Tech, integrating YOLOv8 detection, ByteTrack tracking, homography projection, and xT modeling with advanced CUDA acceleration.",
    results: [
      "Achieved <3px reprojection error across 4 match scenarios",
      "Reduced YOLO inference latency by 3\xD7 (14.2ms \u2192 4.8ms)",
      "Developed custom CUDA kernels for homography, k-means clustering, and Voronoi rasterization",
      "Implemented TensorRT fp16 optimization with shared-memory tiling"
    ],
    metrics: "<3px error \u2022 3\xD7 faster inference",
    tags: ["Python", "C++", "CUDA", "PyTorch", "OpenCV", "TensorRT", "YOLOv8", "Computer Vision"],
    website: "https://fever-perm-92569525.figma.site/"
  },
  {
    id: "2",
    title: "Balanced Meal Recommendation System",
    description: "Engineered an AI-powered meal recommendation system with automated nutrition data extraction using OCR and real-time recommendations via RAG architecture.",
    results: [
      "95% label field accuracy across 50 images",
      "<2 second API inference latency",
      "Built RAG engine with FAISS vector indexing",
      "Deployed via FastAPI with model validation testing"
    ],
    metrics: "95% accuracy \u2022 <2s latency",
    tags: ["Python", "EasyOCR", "FAISS", "OpenAI", "RAG", "FastAPI", "Vector Search"],
    github: "https://github.com/Tejas-Chitti/Balanced-Meal-Recommendation-System"
  },
  {
    id: "3",
    title: "Supply Chain AI Chatbot",
    description: "Built an AI chatbot that converts natural language requests into SQL queries, accelerating supply-chain data retrieval for stakeholders with interactive dashboards.",
    results: [
      "Reduced 5 manual lookup steps to a single query",
      "Improved query response speed with C++ parsing modules",
      "Delivered Streamlit dashboards to stakeholders",
      "Optimized backend with Python bindings for analytics accessibility"
    ],
    metrics: "5 steps \u2192 1 query \u2022 Real-time SQL generation",
    tags: ["Python", "Streamlit", "OpenAI API", "MySQL", "C++", "NLP", "SQL"],
    github: "https://github.com/Tejas-Chitti/Supply-Chain-Chatbot"
  },
  {
    id: "4",
    title: "E-commerce Purchase Forecasting",
    description: "Improved purchase prediction accuracy by training and optimizing an XGBoost machine learning model with advanced feature engineering and cross-validation techniques.",
    results: [
      "15% F1-score gain over logistic regression baseline",
      "Reduced train-test performance gap by 20%",
      "Applied comprehensive feature engineering",
      "Strengthened model generalization through cross-validation"
    ],
    metrics: "15% F1 improvement \u2022 20% gap reduction",
    tags: ["Python", "XGBoost", "Pandas", "Seaborn", "Feature Engineering", "ML"],
    github: "https://github.com/Tejas-Chitti/E-commerce-Purchase-Forecasting"
  },
  {
    id: "5",
    title: "Formula 1 Race Analytics Dashboard",
    description: "Built a full-stack web application to log and analyze Formula 1 race data including lap times, tire strategies, and pit stops with a responsive frontend and RESTful API backend.",
    results: [
      "Responsive HTML/CSS/JS frontend for race data visualization",
      "Node.js/Express API backend for efficient data handling",
      "MySQL database for persistent storage",
      "Saved significant time on manual information searches"
    ],
    metrics: "Full-stack \u2022 Real-time analytics",
    tags: ["JavaScript", "Node.js", "Express", "MySQL", "HTML", "CSS", "REST API"],
    github: "https://github.com/Tejas-Chitti/F1-Race-Analytics-Dashboard"
  },
  {
    id: "6",
    title: "Financial Performance Dashboard & Forecasting Analysis",
    description: "Built an interactive Power BI dashboard integrated with SQL-based analysis and Python forecasting models to track business KPIs and surface actionable financial insights.",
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
export function Projects() {
  return <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
          <h2 className="mb-4" style={{ fontSize: "3rem", fontWeight: 700 }}>
            <span className="text-[#00ffea]">Featured Projects</span>
          </h2>
          <p className="text-gray-400 mb-12" style={{ fontSize: "1.125rem" }}>
            Real-world ML and data science solutions with measurable impact
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {projects.map((project, index) => <motion.div
    key={project.id}
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
  >
              <Card className="bg-[#010314] border-[#00ffea]/20 hover:border-[#00ffea]/50 transition-all duration-300 p-6 h-full flex flex-col">
                <div className="mb-4">
                  <h3 className="text-white mb-2" style={{ fontSize: "1.5rem", fontWeight: 600 }}>
                    {project.title}
                  </h3>
                  <p className="text-gray-400 mb-4">{project.description}</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-[#00ffea] mb-2" style={{ fontSize: "1rem", fontWeight: 600 }}>
                    Key Results:
                  </h4>
                  <ul className="space-y-1">
                    {project.results.map((result, idx) => <li key={idx} className="text-gray-300 text-sm flex items-start">
                        <span className="text-[#00ffea] mr-2">▸</span>
                        {result}
                      </li>)}
                  </ul>
                </div>

                <div className="mb-4">
                  <div className="inline-block bg-[#00ffea]/10 border border-[#00ffea]/30 rounded px-3 py-1">
                    <span className="text-[#00ffea] text-sm">{project.metrics}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => <Badge
    key={tag}
    variant="outline"
    className="bg-black/50 text-gray-300 border-gray-700"
  >
                      {tag}
                    </Badge>)}
                </div>

                <div className="flex gap-3 mt-auto">
                  {project.github && <Button
    size="sm"
    variant="outline"
    className="border-[#00ffea]/50 text-[#00ffea] hover:bg-[#00ffea]/10"
    asChild
  >
                      <a href={project.github} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Code
                      </a>
                    </Button>}
                  {project.website && <Button
    size="sm"
    variant="outline"
    className="border-[#00ffea]/50 text-[#00ffea] hover:bg-[#00ffea]/10"
    asChild
  >
                      <a href={project.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Website
                      </a>
                    </Button>}
                  {project.demo && <Button
    size="sm"
    className="bg-[#00ffea]/20 text-[#00ffea] hover:bg-[#00ffea]/30"
    asChild
  >
                      <a href={project.demo} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Demo
                      </a>
                    </Button>}
                </div>
              </Card>
            </motion.div>)}
        </div>
      </div>
    </section>;
}
