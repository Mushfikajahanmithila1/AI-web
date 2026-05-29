import { motion } from "framer-motion";

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-6 md:px-12">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-5">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, ease: "easeOut" }}
            >
              <h2 className="text-3xl md:text-4xl font-bold font-display mb-4">
                The architecture of <br /> aesthetics & logic.
              </h2>
              <div className="w-12 h-1 bg-primary mb-8" />
            </motion.div>
          </div>
          
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
              className="space-y-6 text-muted-foreground text-lg leading-relaxed"
            >
              <p>
                Most creatives pick a lane. I decided to build the whole highway. As a developer, I architect robust, scalable frontend systems. As a graphic designer, I craft visual identities that demand attention. And as a 3D artist, I sculpt environments that defy physical limitations.
              </p>
              <p>
                Based in Bangladesh, I've spent years honing this unique triad of skills. This multi-dimensional approach allows me to see projects holistically—understanding how a logo translates to a 3D asset, and how that asset performs dynamically within a React application.
              </p>
              <p>
                Whether I'm writing TypeScript, pushing vectors in Illustrator, or rendering nodes in Blender, the goal is always the same: precision, impact, and unforgettable digital experiences.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
