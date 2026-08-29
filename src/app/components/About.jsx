import { motion } from "motion/react";
export function About() {
  return (
    <section id="about" className="py-20 px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4" style={{ fontSize: "3rem", fontWeight: 700 }}>
            <span className="text-accent">About Me</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="bg-card border border-border rounded-lg p-8"
        >
          <div
            className="space-y-4 text-foreground-muted"
            style={{ fontSize: "1.125rem", lineHeight: 1.8 }}
          >
            <p>
              I'm a Computer Science student at Stony Brook University with a
              strong focus on machine learning, AI engineering, and software
              development. I enjoy building systems that sit at the intersection
              of research and real-world impact.
            </p>
            <p>
              My project work spans hackathons, personal builds, and academic
              exploration. At Hacklytics @ Georgia Tech, I engineered a
              high-performance soccer analytics system using CUDA, PyTorch, and
              TensorRT. I've also built RAG-based recommendation engines,
              NLP-driven SQL chatbots, and predictive ML models for e-commerce.
            </p>
            <p>
              I'm comfortable working across the full stack — from optimizing
              CUDA kernels and training XGBoost models to building FastAPI
              backends and Streamlit dashboards. I'm actively seeking
              opportunities in Data Science, ML Engineering, and Software
              Development.
            </p>
          </div>

          <div className="mt-8 pt-8 border-t border-border">
            <h3
              className="text-accent mb-4"
              style={{ fontSize: "1.25rem", fontWeight: 600 }}
            >
              Education & Certifications
            </h3>
            <div className="space-y-3 text-foreground-muted">
              <div>
                <p style={{ fontWeight: 600 }}>B.S. Computer Science</p>
                <p className="text-foreground-subtle">
                  Stony Brook University • Expected December 2026
                </p>
                <p className="text-foreground-faint text-sm mt-1">
                  Relevant Coursework: Data Structures & Algorithms, Advanced
                  Python, Data Science, Statistics, Linear Algebra, NLP
                </p>
              </div>
              <div className="mt-4">
                <p className="text-foreground-subtle text-sm">
                  Certification: Oracle Cloud Infrastructure 2024 Generative AI
                  Certified Professional — August 2024
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
