import { motion } from "motion/react";
export function Resume() {
  return <section id="resume" className="py-20 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
          <h2 className="mb-4" style={{ fontSize: "3rem", fontWeight: 700 }}>
            <span className="text-accent">Resume</span>
          </h2>
          <p className="text-foreground-subtle mb-8" style={{ fontSize: "1.125rem" }}>
            Full professional background and experience
          </p>
        </motion.div>

        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.2, duration: 0.6 }}
    className="bg-card border border-border rounded-lg overflow-hidden"
  >
          <div className="aspect-[8.5/11]">
            <iframe
              src="/Tejas Chitti Resume Portfolio.pdf"
              className="w-full h-full"
              title="Tejas Chitti Resume"
            />
          </div>
        </motion.div>

        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ delay: 0.3, duration: 0.6 }}
    className="mt-8 bg-card border border-border rounded-lg p-8"
  >
          <div className="space-y-8">
            <div>
              <h3 className="text-accent mb-4" style={{ fontSize: "1.5rem", fontWeight: 600 }}>
                Experience
              </h3>
              <div className="space-y-6">
                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-foreground" style={{ fontWeight: 600 }}>Machine Learning Engineer — Team Project</h4>
                      <p className="text-foreground-subtle">PitchIQ: Soccer Analytics Dashboard (Hacklytics @ Georgia Tech)</p>
                    </div>
                    <span className="text-foreground-faint text-sm">February 2026</span>
                  </div>
                  <p className="text-foreground-faint text-xs mb-2">Python, C++, CUDA, PyTorch, OpenCV, TensorRT, NumPy, SciPy</p>
                  <ul className="text-foreground-muted space-y-1 text-sm">
                    <li>• Deployed a soccer analytics system achieving &lt;3px reprojection error across 4 match scenarios</li>
                    <li>• Reduced YOLO inference latency by 3× (14.2ms → 4.8ms) via CUDA kernels and TensorRT fp16 optimization</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-foreground" style={{ fontWeight: 600 }}>Data Scientist — Personal Project</h4>
                      <p className="text-foreground-subtle">Balanced Meal Recommendation System</p>
                    </div>
                    <span className="text-foreground-faint text-sm">Jan 2025 – Mar 2025</span>
                  </div>
                  <p className="text-foreground-faint text-xs mb-2">Python, EasyOCR, FAISS, OpenAI Embeddings, RAG, FastAPI</p>
                  <ul className="text-foreground-muted space-y-1 text-sm">
                    <li>• Achieved 95% label field accuracy across 50 images via an OCR pipeline</li>
                    <li>• Maintained &lt;2s API inference latency with FAISS vector indexing and FastAPI</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-foreground" style={{ fontWeight: 600 }}>AI Engineer — Personal Project</h4>
                      <p className="text-foreground-subtle">Supply Chain AI Chatbot</p>
                    </div>
                    <span className="text-foreground-faint text-sm">Sep 2024 – Nov 2024</span>
                  </div>
                  <p className="text-foreground-faint text-xs mb-2">Streamlit, Python, OpenAI API, MySQL, C++</p>
                  <ul className="text-foreground-muted space-y-1 text-sm">
                    <li>• Cut 5 manual lookup steps to a single query via natural language to SQL conversion</li>
                    <li>• Improved backend efficiency with C++ parsing modules and Python bindings</li>
                  </ul>
                </div>

                <div>
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="text-foreground" style={{ fontWeight: 600 }}>Machine Learning Engineer — Personal Project</h4>
                      <p className="text-foreground-subtle">E-commerce Purchase Forecasting</p>
                    </div>
                    <span className="text-foreground-faint text-sm">May 2024</span>
                  </div>
                  <p className="text-foreground-faint text-xs mb-2">Python, XGBoost, Pandas, Seaborn</p>
                  <ul className="text-foreground-muted space-y-1 text-sm">
                    <li>• Delivered 15% F1-score gain over logistic regression via XGBoost optimization</li>
                    <li>• Reduced train-test performance gap by 20% through feature engineering and cross-validation</li>
                  </ul>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-accent mb-4" style={{ fontSize: "1.5rem", fontWeight: 600 }}>
                Leadership
              </h3>
              <div>
                <div className="flex justify-between items-start mb-2">
                  <div>
                    <h4 className="text-foreground" style={{ fontWeight: 600 }}>Member — Computing Society at Stony Brook</h4>
                  </div>
                  <span className="text-foreground-faint text-sm">Sep 2023 – Present</span>
                </div>
                <ul className="text-foreground-muted space-y-1 text-sm">
                  <li>• Coordinated workshops on machine learning and Python data analysis for 10+ members</li>
                </ul>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>;
}
