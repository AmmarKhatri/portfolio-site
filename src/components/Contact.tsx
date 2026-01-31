"use client";

import { Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section className="py-20 px-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto text-center"
      >
        <h2 className="text-3xl font-medium text-foreground mb-4">
          Have a project in mind?
        </h2>
        <p className="text-muted-foreground mb-8">
          Let&apos;s discuss and collaborate.
        </p>
        <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
          <Button
            asChild
            className="bg-foreground text-background hover:bg-foreground/90"
          >
            <a href="mailto:muhammadammarzia@gmail.com">
              <Mail className="w-4 h-4 mr-2" />
              Get in touch
            </a>
          </Button>
        </motion.div>
      </motion.div>
    </section>
  );
}
