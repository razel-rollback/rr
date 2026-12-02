import { Helmet } from "react-helmet-async";
import { Github, Youtube, EyeOff, ArrowLeft, ExternalLink, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectDetails from "@/components/ProjectDetails";
import { allProjects } from "@/data/projects";

const Projects = () => {
  const [expandedDescriptions, setExpandedDescriptions] = useState<Set<string>>(new Set());

  const toggleDescription = (title: string) => {
    const newExpanded = new Set(expandedDescriptions);
    if (newExpanded.has(title)) {
      newExpanded.delete(title);
    } else {
      newExpanded.add(title);
    }
    setExpandedDescriptions(newExpanded);
  };

  useEffect(() => {
    const doc = document.documentElement;
    const prev = doc.style.scrollBehavior;
    doc.style.scrollBehavior = "auto";
    window.scrollTo(0, 0);
    // restore previous inline value (if any)
    doc.style.scrollBehavior = prev;
  }, []);

  return (
    <>
      <Helmet>
        <title>Projects | razel-rollback</title>
        <meta
          name="description"
          content="Explore my portfolio of web development projects including Laravel applications, React websites, IoT solutions, and more."
        />
      </Helmet>
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="section-panel pt-24 pb-16 px-6">
          <div className="container mx-auto max-w-6xl">
            <div className="mb-8">
              <Button variant="ghost" asChild>
                <Link to="/" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground">
                  <ArrowLeft className="h-4 w-4" />
                  Back Home
                </Link>
              </Button>
            </div>

            <div className="text-center mb-16 animate-fade-in">
              <p className="font-mono text-primary text-sm mb-4">{"// All Projects"}</p>
              <h1 className="text-3xl md:text-5xl font-bold font-mono text-foreground">
                Projects<span className="text-primary">_</span>
              </h1>
              <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
                A collection of my web development, IoT, and software projects showcasing various technologies and solutions.
              </p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              {allProjects.map((project, index) => (
                <div
                  key={project.title}
                  className="group bg-card rounded-xl overflow-hidden border border-border card-shadow hover:border-primary/50 transition-all duration-300 animate-fade-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <div className="aspect-video bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center overflow-hidden">
                    {typeof project.image === 'string' && project.image.includes('/') ? (
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                      />
                    ) : (
                      <span className="text-6xl group-hover:scale-110 transition-transform duration-300">
                        {project.image}
                      </span>
                    )}
                  </div>
                  <div className="p-6 space-y-4">
                    <h3 className="font-mono text-lg font-semibold text-foreground">
                      {project.title}
                    </h3>
                    <div>
                      <p className={`text-muted-foreground text-sm ${expandedDescriptions.has(project.title) ? '' : 'line-clamp-3'}`}>
                        {project.description}
                      </p>
                      {project.description.length > 150 && (
                        <button
                          onClick={() => toggleDescription(project.title)}
                          className="text-primary text-xs font-mono hover:text-primary/80 transition-colors mt-2 flex items-center gap-1"
                        >
                          {expandedDescriptions.has(project.title) ? (
                            <>
                              Show Less
                              <ChevronDown className="h-3 w-3 rotate-180" />
                            </>
                          ) : (
                            <>
                              Show More
                              <ChevronDown className="h-3 w-3" />
                            </>
                          )}
                        </button>
                      )}
                    </div>
                    {expandedDescriptions.has(project.title) && (
                      <ProjectDetails project={project} />
                    )}
                    <div className="flex flex-wrap gap-2">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2 py-1 text-xs font-mono bg-primary/10 text-primary rounded"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                    <div className="flex items-center gap-4 pt-2">
                      {/* GitHub Button - Conditional Rendering */}
                      {project.github === "null" ? (
                        <span className="flex items-center gap-2 text-sm text-muted-foreground/50 cursor-not-allowed">
                          <EyeOff className="h-4 w-4" />
                          Not Available
                        </span>
                      ) : (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors"
                        >
                          <Github className="h-4 w-4" />
                          Sauce
                        </a>
                      )}

                      {/* Live Demo Button - Conditional Rendering */}
                      {project.liveDemo !== "#" && (
                        <a
                          href={project.liveDemo}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 text-sm text-muted-foreground hover:text-green-500 transition-colors"
                        >
                          <ExternalLink className="h-4 w-4" />
                          Live
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </>
  );
};

export default Projects;