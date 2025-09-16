import { ArrowUp, Mail, Github, Linkedin } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="py-12 px-4 bg-card relative border-t border-border mt-12 pt-8">
      {/* Container added to make the footer content align 
        with the rest of your page sections 
      */}
      <div className="container mx-auto max-w-5xl flex flex-wrap justify-between items-center gap-6">
        
        {/* --- 1. COPYRIGHT --- */}
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} Sahil Negi. All rights reserved.
        </p>

        {/* --- 2. NEW CONTACT/SOCIAL LINKS --- */}
        <div className="flex items-center space-x-4">
          <a
            href="mailto:sahilnegi.bt23mech@pec.edu.in"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="Email"
          >
            <Mail size={20} />
          </a>
          <a
            href="https://github.com/neg1-git" 
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="GitHub"
          >
            <Github size={20} />
          </a>
          <a
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-primary transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin size={20} />
          </a>
        </div>

        {/* --- 3. BACK TO TOP BUTTON --- */}
        <a
          href="#hero"
          className="p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-colors"
          aria-label="Back to top"
        >
          <ArrowUp size={20} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;