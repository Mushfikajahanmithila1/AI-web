import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Discipline = "All" | "Development" | "Design" | "3D";

const projects = [
  {
    id: 1,
    title: "SaaS Analytics Dashboard",
    category: "Development",
    description: "A high-performance React dashboard with real-time data visualization and complex state management.",
    image: "/projects/dev-1.png",
  },
  {
    id: 2,
    title: "SoleMate E-commerce",
    category: "Development",
    description: "Full-stack sneaker marketplace featuring smooth cart interactions and headless CMS integration.",
    image: "/projects/dev-2.png",
  },
  {
    id: 3,
    title: "Aura Brand Identity",
    category: "Design",
    description: "Comprehensive corporate identity including logo, typography system, and physical collateral.",
    image: "/projects/design-1.png",
  },
  {
    id: 4,
    title: "Neon Nights Festival",
    category: "Design",
    description: "Event poster series utilizing custom typography and high-contrast abstract geometry.",
    image: "/projects/design-2.png",
  },
  {
    id: 5,
    title: "Quantum Spheres",
    category: "3D",
    description: "Abstract 3D motion graphic exploring metallic textures and studio lighting techniques.",
    image: "/projects/3d-1.png",
  },
  {
    id: 6,
    title: "Cyber-Ronin",
    category: "3D",
    description: "Stylized character model with custom rigging, texturing, and dramatic rim lighting.",
    image: "/projects/3d-2.png",
  },
];

export default function Portfolio() {
  const [filter, setFilter] = useState<Discipline>("All");

  const filteredProjects = projects.filter(
    (project) => filter === "All" || project.category === filter
  );

  const disciplines: Discipline[] = ["All", "Development", "Design", "3D"];

  return (
    <section id="work" className="py-24">
      <div className="container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Selected Work</h2>
            <p className="text-muted-foreground text-lg">A showcase of code, vectors, and vertices.</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-2 p-1 bg-secondary/50 rounded-xl border border-border w-fit"
          >
            {disciplines.map((d) => (
              <button
                key={d}
                onClick={() => setFilter(d)}
                data-testid={`filter-${d.toLowerCase()}`}
                className={`px-5 py-2 rounded-lg text-sm font-medium transition-all duration-300 ${
                  filter === d
                    ? "bg-background text-foreground shadow-sm border border-border"
                    : "text-muted-foreground hover:text-foreground"
                }`}
              >
                {d}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                layout
                key={project.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="group cursor-pointer"
                data-testid={`project-card-${project.id}`}
              >
                <div className="relative overflow-hidden rounded-2xl aspect-[4/3] mb-6 bg-secondary border border-border">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-background/0 group-hover:bg-background/20 transition-colors duration-500" />
                </div>
                
                <div>
                  <div className="flex items-center gap-3 mb-2">
                    <span className="text-xs font-bold tracking-wider uppercase text-primary">
                      {project.category}
                    </span>
                  </div>
                  <h3 className="text-xl font-bold font-display mb-2 group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground text-sm line-clamp-2">
                    {project.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
