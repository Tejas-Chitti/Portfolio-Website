import { Mail, Linkedin, Github, ExternalLink } from "lucide-react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { motion } from "motion/react";
export function Contact() {
  const email = "tejas.vs.chitti@gmail.com";
  const linkedin = "https://www.linkedin.com/in/tejas-chitti";
  const github = "https://github.com/Tejas-Chitti";
  return (
    <section id="contact" className="py-20 px-6 bg-[#010314]/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="mb-4" style={{ fontSize: "3rem", fontWeight: 700 }}>
            <span className="text-[#00ffea]">Let's Connect</span>
          </h2>
          <p className="text-gray-400 mb-12" style={{ fontSize: "1.125rem" }}>
            I'm always interested in new opportunities and collaborations
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <Card className="bg-black/40 border-[#00ffea]/20 hover:border-[#00ffea]/50 transition-all duration-300 p-6 h-full">
              <div className="flex flex-col items-center text-center">
                <div className="bg-[#00ffea]/10 p-4 rounded-full mb-4">
                  <Mail className="h-8 w-8 text-[#00ffea]" />
                </div>
                <h3 className="text-white mb-2" style={{ fontWeight: 600 }}>
                  Email
                </h3>
                <p className="text-gray-400 text-sm mb-4">{email}</p>
                <Button
                  size="sm"
                  className="bg-[#00ffea] text-black hover:bg-[#00ccbe] w-full"
                  asChild
                >
                  <a href={`mailto:${email}`}>Send Message</a>
                </Button>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <Card className="bg-black/40 border-[#00ffea]/20 hover:border-[#00ffea]/50 transition-all duration-300 p-6 h-full">
              <div className="flex flex-col items-center text-center">
                <div className="bg-[#00ffea]/10 p-4 rounded-full mb-4">
                  <Linkedin className="h-8 w-8 text-[#00ffea]" />
                </div>
                <h3 className="text-white mb-2" style={{ fontWeight: 600 }}>
                  LinkedIn
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  linkedin.com/in/tejas-chitti
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-[#00ffea] text-[#00ffea] hover:bg-[#00ffea]/10 w-full"
                  asChild
                >
                  <a href={linkedin} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Profile
                  </a>
                </Button>
              </div>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.3, duration: 0.5 }}
          >
            <Card className="bg-black/40 border-[#00ffea]/20 hover:border-[#00ffea]/50 transition-all duration-300 p-6 h-full">
              <div className="flex flex-col items-center text-center">
                <div className="bg-[#00ffea]/10 p-4 rounded-full mb-4">
                  <Github className="h-8 w-8 text-[#00ffea]" />
                </div>
                <h3 className="text-white mb-2" style={{ fontWeight: 600 }}>
                  GitHub
                </h3>
                <p className="text-gray-400 text-sm mb-4">
                  github.com/Tejas-Chitti
                </p>
                <Button
                  size="sm"
                  variant="outline"
                  className="border-[#00ffea] text-[#00ffea] hover:bg-[#00ffea]/10 w-full"
                  asChild
                >
                  <a href={github} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Repos
                  </a>
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4, duration: 0.5 }}
          className="mt-12 text-center"
        >
          <p className="text-gray-500">
            Tejas Chitti. Built with React, JavaScript, and Tailwind CSS.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
