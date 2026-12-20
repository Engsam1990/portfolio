import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import {
  ExternalLink,
  Users,
  Database,
  CreditCard,
  ArrowUpRight,
  Globe,
  Layers,
  FileText,
  type LucideIcon,
} from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import type { Json } from "@/integrations/supabase/types";

type ProjectMetric = { icon: LucideIcon; value: string; label: string };

type DisplayProject = {
  id?: string;
  title: string;
  subtitle: string;
  slug: string;
  url: string;
  description: string;
  longDescription: string;
  tech: string[];
  metrics: ProjectMetric[];
  gradient: string;
  featured: boolean;
  hasCaseStudy: boolean;
};

const METRIC_ICONS: Record<string, LucideIcon> = {
  Users,
  Database,
  CreditCard,
  Globe,
};


function parseMetrics(metrics: Json | null): ProjectMetric[] {
  if (!Array.isArray(metrics)) return [];
  return metrics
    .filter((m): boolean => m !== null && typeof m === "object" && !Array.isArray(m))
    .map((entry) => {
      const m = entry as Record<string, unknown>;
      const iconName = typeof m.icon === "string" ? m.icon : "";
      return {
        icon: METRIC_ICONS[iconName] ?? Globe,
        value: String(m.value ?? ""),
        label: String(m.label ?? ""),
      };
    });
}

function mapDbProject(row: {
  id: string;
  title: string;
  subtitle: string;
  slug: string;
  url: string | null;
  description: string;
  long_description: string | null;
  tech_stack: string[] | null;
  metrics: Json | null;
  gradient: string | null;
  featured: boolean | null;
  has_case_study: boolean | null;
}): DisplayProject {
  return {
    id: row.id,
    title: row.title,
    subtitle: row.subtitle,
    slug: row.slug,
    url: row.url ?? "",
    description: row.description,
    longDescription: row.long_description ?? "",
    tech: row.tech_stack ?? [],
    metrics: parseMetrics(row.metrics),
    gradient: row.gradient ?? "from-primary to-accent",
    featured: row.featured ?? false,
    hasCaseStudy: row.has_case_study ?? false,
  };
}

function toExternalHref(url: string): string {
  if (!url) return "#";
  if (/^https?:\/\//i.test(url)) return url;
  return `https://${url}`;
}

function normalizeProjectUrl(url: string): string {
  return url
    .trim()
    .replace(/^https?:\/\//i, "")
    .replace(/^www\./i, "")
    .replace(/\/+$/, "")
    .toLowerCase();
}

function dedupeProjects(projects: DisplayProject[]): DisplayProject[] {
  const seenSlugs = new Set<string>();
  const seenUrls = new Set<string>();
  const result: DisplayProject[] = [];

  for (const project of projects) {
    if (seenSlugs.has(project.slug)) continue;

    const siteKey = normalizeProjectUrl(project.url);
    if (siteKey && seenUrls.has(siteKey)) continue;

    seenSlugs.add(project.slug);
    if (siteKey) seenUrls.add(siteKey);
    result.push(project);
  }

  return result;
}

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 },
};

const Projects = () => {
  const { data: projects, isLoading } = useQuery({
    queryKey: ["projects"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("projects")
        .select("*")
        .order("display_order", { ascending: true });

      if (error) throw error;

      return dedupeProjects((data ?? []).map(mapDbProject));
    },
  });

  const list = projects ?? [];

  return (
    <section id="projects" className="py-16 px-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-secondary/20 to-background" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto relative z-10">
        <motion.div
          className="text-center mb-12"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass text-sm text-muted-foreground mb-6">
            <Layers className="w-4 h-4 text-accent" />
            Featured Work
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-6">
            Selected <span className="text-gradient">Projects</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real systems serving real users with live links and measurable business impact
          </p>
        </motion.div>

        {isLoading ? (
          <div className="space-y-8">
            {[...Array(3)].map((_, i) => (
              <Card key={i} className="glass overflow-hidden">
                <Skeleton className="h-1 w-full" />
                <CardContent className="p-8 md:p-12 space-y-4">
                  <Skeleton className="h-8 w-1/3" />
                  <Skeleton className="h-4 w-full" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <motion.div
            className="space-y-8"
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            {list.map((project) => (
              <motion.div key={project.id ?? project.slug} variants={itemVariants}>
                <Card
                  className={`group glass hover:border-primary/30 transition-all duration-500 overflow-hidden ${
                    project.featured ? "hover:glow" : ""
                  }`}
                >
                  {/* Gradient top bar */}
                  <div className={`h-1 bg-gradient-to-r ${project.gradient}`} />

                  <CardContent className="p-8 md:p-12">
                    <div
                      className={`grid ${project.featured ? "lg:grid-cols-5" : "lg:grid-cols-4"} gap-8 items-start`}
                    >
                      {/* Left: Title & Description */}
                      <div className={project.featured ? "lg:col-span-3" : "lg:col-span-2"}>
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="flex items-center gap-3 mb-2">
                              <h3 className="text-3xl font-bold">{project.title}</h3>
                              {project.featured && (
                                <Badge className="bg-primary/20 text-primary border-primary/30">
                                  Featured
                                </Badge>
                              )}
                            </div>
                            <p className="text-muted-foreground font-medium">{project.subtitle}</p>
                          </div>
                          {project.url && (
                            <Button
                              variant="ghost"
                              size="icon"
                              className="group-hover:bg-primary/10 transition-colors"
                              asChild
                            >
                              <a
                                href={toExternalHref(project.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <ArrowUpRight className="w-5 h-5 group-hover:text-primary transition-colors" />
                              </a>
                            </Button>
                          )}
                        </div>

                        <p className="text-muted-foreground leading-relaxed mb-4">
                          {project.description}
                        </p>

                        {project.featured && project.longDescription && (
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {project.longDescription}
                          </p>
                        )}
                      </div>

                      {/* Right: Metrics & Tech */}
                      <div className={project.featured ? "lg:col-span-2" : "lg:col-span-2"}>
                        {/* Metrics */}
                        {project.metrics.length > 0 && (
                          <div className="flex gap-6 mb-6">
                            {project.metrics.map((metric, metricIndex) => (
                              <div key={metricIndex} className="text-center">
                                <div className="inline-flex p-3 rounded-xl bg-secondary/50 mb-2">
                                  <metric.icon className="w-5 h-5 text-primary" />
                                </div>
                                <p className="text-xl font-bold">{metric.value}</p>
                                <p className="text-xs text-muted-foreground">{metric.label}</p>
                              </div>
                            ))}
                          </div>
                        )}

                        {/* Tech stack */}
                        {project.tech.length > 0 && (
                          <div className="flex flex-wrap gap-2 mb-6">
                            {project.tech.map((tech, techIndex) => (
                              <Badge
                                key={techIndex}
                                variant="secondary"
                                className="bg-secondary/50 hover:bg-secondary transition-colors"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        )}

                        <div className="flex flex-col sm:flex-row gap-3">
                          {project.url && (
                            <Button
                              variant="outline"
                              className="flex-1 group/btn hover:border-primary/50"
                              asChild
                            >
                              <a
                                href={toExternalHref(project.url)}
                                target="_blank"
                                rel="noopener noreferrer"
                              >
                                <Globe className="w-4 h-4 mr-2" />
                                Visit Site
                                <ExternalLink className="w-4 h-4 ml-2 opacity-50 group-hover/btn:opacity-100 transition-opacity" />
                              </a>
                            </Button>
                          )}

                          {project.hasCaseStudy && (
                            <Button
                              variant="outline"
                              className="flex-1 group/btn hover:border-accent/50 hover:bg-accent/10"
                              asChild
                            >
                              <Link to={`/case-study/${project.slug}`}>
                                <FileText className="w-4 h-4 mr-2" />
                                Case Study
                              </Link>
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* More projects hint */}
        <motion.div
          className="text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <p className="text-muted-foreground">
            More projects available on request •{" "}
            <a href="#contact" className="text-primary hover:underline">
              Get in touch
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
