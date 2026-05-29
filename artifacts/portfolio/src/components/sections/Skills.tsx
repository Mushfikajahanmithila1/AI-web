import { motion } from "framer-motion";
import { Code2, MonitorPlay, Cuboid } from "lucide-react";

export default function Skills() {
  const skillCategories = [
    {
      title: "Development",
      icon: <Code2 className="w-6 h-6 text-primary" />,
      skills: ["React", "TypeScript", "Node.js", "Python", "HTML/CSS", "Tailwind CSS", "Next.js", "Git"],
      color: "border-primary/20 bg-primary/5"
    },
    {
      title: "Design",
      icon: <MonitorPlay className="w-6 h-6 text-blue-500" />,
      skills: ["Figma", "Adobe Photoshop", "Adobe Illustrator", "UI/UX Design", "Brand Identity", "Typography", "Wireframing"],
      color: "border-blue-500/20 bg-blue-500/5"
    },
    {
      title: "3D & Motion",
      icon: <Cuboid className="w-6 h-6 text-purple-500" />,
      skills: ["Blender", "3D Modeling", "Texturing", "Lighting & Rendering", "Animation", "Cinema 4D", "Spline"],
      color: "border-purple-500/20 bg-purple-500/5"
    }
  ];

  return (
    <section id="skills" className="py-24 bg-secondary/30 border-y border-border/50">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">Arsenal</h2>
          <p className="text-muted-foreground max-w-2xl text-lg">Tools of the trade across three distinct disciplines.</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, idx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className={`rounded-2xl p-8 border ${category.color} backdrop-blur-sm relative overflow-hidden group`}
            >
              <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-20 transition-opacity transform group-hover:scale-110 duration-500">
                {category.icon}
              </div>
              
              <div className="flex items-center gap-3 mb-8 relative z-10">
                <div className="p-3 bg-background rounded-xl border border-border shadow-sm">
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold font-display">{category.title}</h3>
              </div>
              
              <ul className="space-y-3 relative z-10">
                {category.skills.map((skill) => (
                  <li key={skill} className="flex items-center gap-2 text-muted-foreground font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-foreground/30" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
