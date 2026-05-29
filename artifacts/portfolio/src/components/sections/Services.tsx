import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Services() {
  const services = [
    {
      title: "Web Development",
      desc: "Performant, accessible, and beautiful web applications built with modern frameworks. From landing pages to complex dashboards.",
      num: "01",
    },
    {
      title: "Graphic Design",
      desc: "Memorable visual identities, marketing collateral, and UI/UX design that communicates your brand's core message clearly.",
      num: "02",
    },
    {
      title: "3D Modeling",
      desc: "Custom 3D assets, product renders, and stylized characters ready for web experiences, games, or marketing.",
      num: "03",
    },
  ];

  return (
    <section id="services" className="py-24 bg-foreground text-background">
      <div className="container mx-auto px-6 md:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold font-display mb-4 text-background">Capabilities</h2>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-x-8 gap-y-12">
          {services.map((service, idx) => (
            <motion.div
              key={service.num}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="group"
            >
              <div className="text-5xl font-display font-bold text-background/20 mb-6 group-hover:text-primary transition-colors duration-500">
                {service.num}
              </div>
              <h3 className="text-2xl font-bold font-display mb-4 text-background">{service.title}</h3>
              <p className="text-background/70 mb-8 leading-relaxed">
                {service.desc}
              </p>
              <a 
                href="#contact" 
                className="inline-flex items-center gap-2 font-medium text-background hover:text-primary transition-colors"
                data-testid={`link-service-${service.num}`}
              >
                Get in touch <ArrowRight size={16} />
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
