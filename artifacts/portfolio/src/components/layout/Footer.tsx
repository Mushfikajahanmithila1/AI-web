export default function Footer() {
  return (
    <footer className="border-t border-border py-12 bg-card">
      <div className="container mx-auto px-6 md:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex flex-col items-center md:items-start gap-2">
          <a href="#hero" className="text-2xl font-bold font-display tracking-tight">
            MUSHFIKA<span className="text-primary">.</span>
          </a>
          <p className="text-muted-foreground text-sm">
            © {new Date().getFullYear()} Mushfika Jahan Mithila. All rights reserved.
          </p>
        </div>
        
        <div className="flex flex-wrap justify-center gap-6 text-sm font-medium text-muted-foreground">
          <a href="#about" className="hover:text-foreground transition-colors">About</a>
          <a href="#skills" className="hover:text-foreground transition-colors">Skills</a>
          <a href="#work" className="hover:text-foreground transition-colors">Work</a>
          <a href="#services" className="hover:text-foreground transition-colors">Services</a>
          <a href="#contact" className="hover:text-foreground transition-colors">Contact</a>
        </div>
      </div>
    </footer>
  );
}
