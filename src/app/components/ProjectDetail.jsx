import { Navigate, Link, useParams } from "react-router";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { motion } from "motion/react";
import { Button } from "./ui/button";
import { Badge } from "./ui/badge";
import { ScreenshotCarousel } from "./ScreenshotCarousel";
import { projects } from "../data/projects";
export function ProjectDetail() {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);
  if (!project) return <Navigate to="/" replace />;
  return (
    <div className="min-h-screen bg-background text-foreground">
      <nav className="sticky top-0 z-50 bg-background/88 backdrop-blur-lg border-b border-border">
        <div className="max-w-4xl mx-auto px-6 py-4">
          <Link
            to="/"
            className="text-foreground-muted hover:text-accent transition-colors inline-flex items-center gap-2 text-sm"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to all projects
          </Link>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-6 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <h1 className="mb-4" style={{ fontSize: "2.6rem", fontWeight: 800, lineHeight: 1.2 }}>
            {project.title}
          </h1>
          <div className="flex flex-wrap gap-2 mb-10">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="border border-border-neutral text-foreground-muted text-sm px-3 py-1 rounded"
              >
                {tag}
              </span>
            ))}
          </div>

          {project.screenshots ? (
            <div className="mb-12">
              <ScreenshotCarousel images={project.screenshots} alt={project.title} />
            </div>
          ) : (
            <div className="aspect-video rounded-xl border border-border bg-card flex items-center justify-center mb-12">
              <span className="text-foreground-faint text-xs uppercase tracking-wide">
                Screenshot / diagram coming soon
              </span>
            </div>
          )}

          <section className="mb-11">
            <h2 className="text-accent mb-4" style={{ fontSize: "1.4rem", fontWeight: 600 }}>
              Problem
            </h2>
            <p className="text-foreground-subtle" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
              {project.problem}
            </p>
          </section>

          <section className="mb-11">
            <h2 className="text-accent mb-4" style={{ fontSize: "1.4rem", fontWeight: 600 }}>
              Approach
            </h2>
            <p className="text-foreground-muted" style={{ fontSize: "1.05rem", lineHeight: 1.75 }}>
              {project.description}
            </p>
          </section>

          <section className="mb-11">
            <h2 className="text-accent mb-4" style={{ fontSize: "1.4rem", fontWeight: 600 }}>
              Key Results
            </h2>
            <div className="bg-card border border-border rounded-xl p-7">
              <ul className="space-y-2.5 mb-5">
                {project.results.map((result, idx) => (
                  <li key={idx} className="text-foreground-muted text-sm flex items-start gap-2.5">
                    <span className="text-accent">▸</span>
                    {result}
                  </li>
                ))}
              </ul>
              <div className="inline-block bg-accent/10 border border-accent/30 rounded px-3.5 py-1.5">
                <span className="text-accent text-sm">{project.metrics}</span>
              </div>
            </div>
          </section>

          <section className="mb-11">
            <h2 className="text-accent mb-4" style={{ fontSize: "1.4rem", fontWeight: 600 }}>
              Challenges & Learnings
            </h2>
            <p className="text-foreground-subtle" style={{ fontSize: "1rem", lineHeight: 1.7 }}>
              {project.challenges}
            </p>
          </section>

          <section>
            <h2 className="text-accent mb-4" style={{ fontSize: "1.4rem", fontWeight: 600 }}>
              Tech Stack
            </h2>
            <div className="flex flex-wrap gap-2 mb-9">
              {project.tags.map((tag) => (
                <Badge
                  key={tag}
                  variant="outline"
                  className="bg-card text-foreground-muted border-border-neutral"
                >
                  {tag}
                </Badge>
              ))}
            </div>
            <div className="flex gap-3.5 flex-wrap">
              {project.github && (
                <Button variant="outline" className="border-accent/50 text-accent hover:bg-accent/10" asChild>
                  <a href={project.github} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    View Code
                  </a>
                </Button>
              )}
              {project.website && (
                <Button className="bg-accent text-accent-foreground hover:bg-accent/90" asChild>
                  <a href={project.website} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    Visit Live Site
                  </a>
                </Button>
              )}
            </div>
          </section>
        </motion.div>
      </div>
    </div>
  );
}
