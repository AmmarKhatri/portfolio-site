"use client";

import { motion } from "framer-motion";

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true }}
      className="border-t border-border py-6 md:py-8 px-4"
    >
      <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="text-xs md:text-sm text-muted-foreground text-center md:text-left">
          Built with{" "}
          <span className="text-foreground font-medium">React</span>,{" "}
          <span className="text-foreground font-medium">RadixUI</span> &{" "}
          <span className="text-foreground font-medium">Tailwind</span>.
          <br className="md:hidden" />
          <span className="md:ml-2">Karachi, Pakistan</span>
        </div>
        <div className="text-right">
          <p className="text-xs md:text-sm text-muted-foreground">
            &copy; 2026 Muhammad Ammar
          </p>
        </div>
      </div>
    </motion.footer>
  );
}
