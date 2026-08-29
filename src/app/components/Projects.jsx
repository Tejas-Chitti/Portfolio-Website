import { ArrowRight, ExternalLink } from "lucide-react";
import { Link, useNavigate } from "react-router";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { motion } from "motion/react";
import { projects } from "../data/projects";
export function Projects() {
  const navigate = useNavigate();
  return <section id="projects" className="py-20 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.6 }}
  >
          <h2 className="mb-4" style={{ fontSize: "3rem", fontWeight: 700 }}>
            <span className="text-accent">Featured Projects</span>
          </h2>
          <p className="text-foreground-subtle mb-12" style={{ fontSize: "1.125rem" }}>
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
              <Card
    onClick={() => navigate(`/projects/${project.id}`)}
    className="bg-card border-border hover:border-accent/50 transition-all duration-300 p-6 h-full flex flex-col cursor-pointer"
  >
                <div className="mb-4">
                  <h3 className="text-foreground mb-2" style={{ fontSize: "1.5rem", fontWeight: 600 }}>
                    {project.title}
                  </h3>
                  <p className="text-foreground-subtle mb-4">{project.description}</p>
                </div>

                <div className="mb-4">
                  <h4 className="text-accent mb-2" style={{ fontSize: "1rem", fontWeight: 600 }}>
                    Key Results:
                  </h4>
                  <ul className="space-y-1">
                    {project.results.map((result, idx) => <li key={idx} className="text-foreground-muted text-sm flex items-start">
                        <span className="text-accent mr-2">▸</span>
                        {result}
                      </li>)}
                  </ul>
                </div>

                <div className="mb-4">
                  <div className="inline-block bg-accent/10 border border-accent/30 rounded px-3 py-1">
                    <span className="text-accent text-sm">{project.metrics}</span>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => <Badge
    key={tag}
    variant="outline"
    className="bg-background/50 text-foreground-muted border-border-neutral"
  >
                      {tag}
                    </Badge>)}
                </div>

                <div
    className="flex flex-wrap gap-3 mt-auto"
    onClick={(e) => e.stopPropagation()}
  >
                  <Button
    size="sm"
    className="bg-accent text-accent-foreground hover:bg-accent/90"
    asChild
  >
                    <Link to={`/projects/${project.id}`}>
                      View Project
                      <ArrowRight className="ml-2 h-4 w-4" />
                    </Link>
                  </Button>
                  {project.github && <Button
    size="sm"
    variant="outline"
    className="border-accent/50 text-accent hover:bg-accent/10"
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
    className="border-accent/50 text-accent hover:bg-accent/10"
    asChild
  >
                      <a href={project.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Website
                      </a>
                    </Button>}
                </div>
              </Card>
            </motion.div>)}
        </div>
      </div>
    </section>;
}
