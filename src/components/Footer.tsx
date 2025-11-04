import { motion } from "framer-motion";
import { Trophy } from "lucide-react";

const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ delay: 2.2, duration: 0.8 }}
      className="border-t border-border/50 pt-8 pb-4"
    >
      <div className="text-center">
        <div className="flex items-center justify-center gap-2 mb-4">
          <Trophy className="w-6 h-6 text-blue-600" />
          <span className="text-xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            AthleteHub
          </span>
        </div>
        <p className="text-muted-foreground text-sm mb-4">
          © 2025 AthleteHub. All rights reserved. Empowering athletes worldwide.
        </p>
        <p className="text-muted-foreground text-sm mb-4">
          Made by Muhammad Zawwar Akram
        </p>
        <div className="flex justify-center gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
          <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          <a href="#" className="hover:text-primary transition-colors">Contact Us</a>
        </div>
      </div>
    </motion.footer>
  );
};

export default Footer;
