"use client";
/* eslint-disable @next/next/no-img-element */
import { Github, Linkedin, Mail, MapPin } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const socialLinks = [
  { icon: Github, href: "https://github.com/AmmarKhatri", label: "GitHub" },
  { icon: Linkedin, href: "https://www.linkedin.com/in/ammarkhatri/", label: "LinkedIn" },
  { icon: Mail, href: "mailto:muhammadammarzia@gmail.com", label: "Email" },
];

const nameText = "Muhammad Ammar";
const roleText = "Backend Engineer | AI/ML";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.03,
      delayChildren: 0.3,
    },
  },
};

const letterVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      type: "spring",
      damping: 12,
      stiffness: 200,
    },
  },
};

const roleVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.015,
      delayChildren: 0.3,
    },
  },
};

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const filter = useTransform(
    scrollYProgress,
    [0, 1],
    ["blur(0px)", "blur(8px)"]
  );

  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.95]);
  const y = useTransform(scrollYProgress, [0, 1], [0, 50]);

  return (
    <section ref={sectionRef} id="home" className="pt-28 pb-16 px-4">
      <motion.div
        style={{ filter, opacity, scale, y }}
        className="max-w-5xl mx-auto"
      >
        <div className="flex flex-col-reverse md:flex-row items-center md:items-start justify-between gap-8">
          {/* Content - Left Side */}
          <div className="flex flex-col items-center md:items-start text-center md:text-left">
            {/* Name with letter animation */}
            <motion.h1
              variants={containerVariants}
              initial="hidden"
              animate="visible"
              className="text-3xl md:text-4xl font-medium text-foreground mb-3"
            >
              {nameText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ display: char === " " ? "inline" : "inline-block" }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.h1>

            {/* Role with character animation */}
            <motion.p
              variants={roleVariants}
              initial="hidden"
              animate="visible"
              className="text-lg md:text-xl text-teal mb-4 font-medium"
            >
              {roleText.split("").map((char, index) => (
                <motion.span
                  key={index}
                  variants={letterVariants}
                  className="inline-block"
                  style={{ display: char === " " ? "inline" : "inline-block" }}
                >
                  {char === " " ? "\u00A0" : char}
                </motion.span>
              ))}
            </motion.p>

            {/* Location */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.35, type: "spring", stiffness: 120, damping: 20 }}
              className="flex items-center gap-2 text-muted-foreground mb-6"
            >
              <MapPin className="w-4 h-4" />
              <span className="font-medium">Karachi, Pakistan</span>
            </motion.div>

            {/* Social Links */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, type: "spring", stiffness: 120, damping: 20 }}
              className="flex items-center gap-4"
            >
              {socialLinks.map((social, index) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.08] backdrop-blur-lg border border-white/15 text-muted-foreground hover:text-foreground hover:bg-white/15 hover:border-teal/50 transition-all duration-200"
                  aria-label={social.label}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{
                    delay: 0.5 + index * 0.08,
                    type: "spring",
                    stiffness: 200,
                    damping: 20,
                  }}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                >
                  <social.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </motion.div>
          </div>

          {/* Profile Image - Right Side */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5, rotate: 10 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{
              type: "spring",
              stiffness: 100,
              damping: 15,
              duration: 0.8,
            }}
            className="relative"
          >
            <div className="w-36 h-36 md:w-48 md:h-48 rounded-full overflow-hidden bg-gradient-to-br from-teal/30 to-teal/10 p-1">
              <div className="w-full h-full rounded-full overflow-hidden bg-gradient-to-br from-zinc-800 to-zinc-900">
                <img
                  src="/img.jpeg"
                  alt="Muhammad Ammar"
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />
              </div>
            </div>
            {/* Status indicator */}
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: 0.3, type: "spring", stiffness: 200, damping: 15 }}
              className="absolute bottom-2 right-2 w-5 h-5 bg-green-500 rounded-full border-4 border-background"
            />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
