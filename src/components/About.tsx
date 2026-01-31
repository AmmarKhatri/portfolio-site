"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { useRef } from "react";

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const filter = useTransform(
    scrollYProgress,
    [0, 0.25, 0.75, 1],
    ["blur(1px)", "blur(0px)", "blur(0px)", "blur(1px)"]
  );
  const opacity = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.7, 1, 1, 0.7]);
  const scale = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [0.98, 1, 1, 0.98]);
  const y = useTransform(scrollYProgress, [0, 0.25, 0.75, 1], [15, 0, 0, -15]);

  return (
    <section ref={sectionRef} id="about" className="py-8 md:py-12 px-4">
      <motion.div style={{ filter, opacity, scale, y }} className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
        >
          <Card className="bg-white/[0.05] backdrop-blur-xl border border-white/10 shadow-lg rounded-xl">
            <CardContent className="p-4 md:p-6">
              <h2 className="text-lg md:text-xl font-medium text-foreground mb-3 md:mb-4">About Me</h2>
              <p className="text-sm md:text-base text-teal leading-relaxed font-normal">
                I focus on building backend systems that power meaningful experiences. My work revolves around designing APIs, managing data, and ensuring applications scale efficiently under pressure. I thrive on solving challenging technical problems and continuously learning new tools. Off the clock, I enjoy gaming, tech exploration, and investment strategies.
              </p>
            </CardContent>
          </Card>
        </motion.div>
      </motion.div>
    </section>
  );
}
