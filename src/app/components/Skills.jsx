import { motion } from "motion/react";
const skillCategories = [
  {
    title: "Programming Languages",
    skills: ["Python", "SQL", "JavaScript", "C", "C++"]
  },
  {
    title: "DS & ML",
    skills: [
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "XGBoost",
      "TensorFlow",
      "PyTorch",
      "Matplotlib",
      "Seaborn",
      "Feature Engineering",
      "Model Optimization",
      "Model Validation",
      "Cross-Validation",
      "A/B Testing"
    ]
  },
  {
    title: "LLMs & AI",
    skills: [
      "Prompt Engineering",
      "Fine-tuning (OpenAI)",
      "Fine-tuning (Hugging Face)",
      "LangChain",
      "RAG Pipelines"
    ]
  },
  {
    title: "Tools",
    skills: [
      "Jupyter Notebook",
      "Git",
      "VS Code",
      "IntelliJ",
      "Eclipse",
      "FastAPI",
      "Streamlit",
      "Microsoft Excel"
    ]
  }
];
export function Skills() {
  return <section id="skills" className="py-20 px-6 bg-surface-alt">
      <div className="max-w-6xl mx-auto">
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
          <h2 className="mb-4" style={{ fontSize: "3rem", fontWeight: 700 }}>
            <span className="text-accent">Skills & Technologies</span>
          </h2>
          <p className="text-foreground-subtle mb-12" style={{ fontSize: "1.125rem" }}>
            Technologies and tools from my resume and project work
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => <motion.div
    key={category.title}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: index * 0.1, duration: 0.5 }}
    className="bg-card border border-border rounded-lg p-6"
  >
              <h3 className="text-accent mb-4" style={{ fontSize: "1.25rem", fontWeight: 600 }}>
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill) => <span
    key={skill}
    className="bg-background border border-border-neutral text-foreground-muted px-3 py-1 rounded text-sm hover:border-accent/50 hover:text-accent transition-colors duration-200"
  >
                    {skill}
                  </span>)}
              </div>
            </motion.div>)}
        </div>
      </div>
    </section>;
}
