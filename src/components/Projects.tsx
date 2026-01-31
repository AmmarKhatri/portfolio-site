"use client";
/* eslint-disable @next/next/no-img-element */

import { Card, CardContent } from "@/components/ui/card";
import { motion, useScroll, useTransform } from "framer-motion";
import { Github, ArrowRight } from "lucide-react";
import { useRef } from "react";

interface Technology {
  name: string;
  icon: string;
}

interface Project {
  title: string;
  subtitle?: string;
  image: string;
  description: string[];
  technologies: Technology[];
  github?: string;
}

const projects: Project[] = [
  {
    title: "Flomny - Final Year Project",
    image: "/projects/flomny.jpeg",
    github: "https://github.com/AmmarKhatri/flomny",
    description: [
      "A SaaS platform offering Zapier-like workflow automation enables complex integrations across services such as Gmail, Slack, and Discord, while uniquely supporting automatic generation and scheduling of custom backend integrations alongside public and private ones. It is built on a microservice architecture using Golang for lightweight, high-concurrency APIs and Python for multi-agent workflows with LangGraph and code generation, leverages efficient smaller LLMs like Gemini-2.5-Flash, and provides a responsive Next.js web application interface."
    ],
    technologies: [
      { name: "Golang", icon: "/logos/Go_Logo_Blue.svg" },
      { name: "Python", icon: "/logos/Python-logo-notext.svg" },
      { name: "LangGraph", icon: "/logos/Langchain--Streamline-Simple-Icons.svg" },
      { name: "Next.js", icon: "/logos/nextjs-icon.svg" },
      { name: "Gemini", icon: "/logos/gemini.png" },
    ],
  },
  {
    title: "Synthetic Brain MRI with Gen AI",
    image: "/projects/cv.jpeg",
    github: "https://github.com/AmmarKhatri/CV-Project",
    description: [
      "A neuroimaging research project exploring the transition from brain tumor segmentation to generative AI for synthetic brain MRI generation. The work begins with deep learning–based tumor segmentation and pivots to addressing data scarcity and privacy challenges using Variational Autoencoders (VAEs) and Wasserstein GANs (W-GANs). The resulting synthetic MRIs demonstrate strong potential for data augmentation and improving the robustness of downstream tasks such as tumor detection and segmentation."
    ],
    technologies: [
      { name: "Python", icon: "/logos/Python-logo-notext.svg" },
      { name: "Deep Learning", icon: "/logos/dl.png" },
      { name: "OpenCV", icon: "/logos/opencv.png" },
      { name: "Kaggle", icon: "/logos/kaggle.svg" },
      { name: "MONAI", icon: "/logos/monai.png" },
    ],
  },
  {
    title: "OpenFlare – Open-Source Web Security",
    image: "/projects/ns.jpeg",
    github: "https://github.com/AmmarKhatri/openflare",
    description: [
      "OpenFlare is an open-source network security platform featuring a proxy server integrated with a machine learning (ML) model and Redis cache. The proxy handles concurrent client requests, while the ML model classifies packets as malicious or benign in real-time. Redis blocks IPs linked to malicious activity temporarily. The system logs packet data for analysis and model improvement, offering scalable DDoS detection and threat mitigation. It emphasizes server-side security through ML-driven filtering, IP blocking, and efficient packet forwarding, and runs on Docker for flexible deployment."
    ],
    technologies: [
      { name: "Python", icon: "/logos/Python-logo-notext.svg" },
      { name: "Machine Learning", icon: "/logos/ml.png" },
      { name: "Ngrok", icon: "/logos/ngrok.svg" },
      { name: "Docker", icon: "/logos/docker-icon.svg" },
    ],
  },
  {
    title: "Pine Token - Startup (2021)",
    image: "/projects/pt.jpeg",
    github: "https://github.com/AmmarKhatri/pine-token",
    description: [
      "A blockchain-based project involving the creation and launch of an ERC20 token that raised $21,000 through an ICO, complemented by a farming game designed to provide real token utility and adopted by 30% of token holders. The project focused on driving long-term engagement and sustained on-chain activity beyond speculative use. It showcased hands-on experience in smart contract development, tokenomics design, and community-driven product adoption."
    ],
    technologies: [
      { name: "Solidity", icon: "/logos/Solidity_logo.svg" },
      { name: "ERC20", icon: "/logos/erc20.png" },
      { name: "Web3", icon: "/logos/Web3.svg" },
      { name: "React", icon: "/logos/react.png" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, x: -30 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      damping: 15,
      delay: index * 0.12,
    },
  }),
};

const techVariants = {
  hidden: { opacity: 0, scale: 0 },
  visible: (index: number) => ({
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
      delay: index * 0.05,
    },
  }),
};

const bulletVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      type: "spring",
      stiffness: 100,
      delay: index * 0.06,
    },
  }),
};

export default function Projects() {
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
    <section ref={sectionRef} id="projects" className="py-8 md:py-12 px-4">
      <motion.div style={{ filter, opacity, scale, y }} className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-xl font-medium text-foreground mb-6"
        >
          Projects
        </motion.h2>
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="relative"
        >
          {/* Timeline line */}
          <motion.div
            initial={{ scaleY: 0 }}
            whileInView={{ scaleY: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-teal via-teal/50 to-transparent origin-top"
          />

          <div className="space-y-4">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={cardVariants}
                className="relative pl-12"
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{
                    type: "spring",
                    stiffness: 300,
                    delay: index * 0.12 + 0.2
                  }}
                  viewport={{ once: true }}
                  className="absolute left-3 top-6 w-4 h-4 rounded-full bg-teal border-4 border-background z-10"
                />
              <Card className="bg-white/[0.05] backdrop-blur-xl border border-white/10 shadow-lg overflow-hidden rounded-xl">
                <CardContent className="p-4 md:p-5">
                  <div className="flex flex-col md:flex-row gap-4 md:gap-5">
                    {/* Project Image */}
                    <motion.div
                      initial={{ opacity: 0, scale: 0.9 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.4 }}
                      viewport={{ once: true }}
                      className="w-full h-40 md:w-32 md:h-32 rounded-lg overflow-hidden bg-white/10 shrink-0"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>

                    {/* Project Content */}
                    <div className="flex-1 min-w-0">
                      <motion.div layout className="flex flex-col md:flex-row md:items-start md:justify-between gap-2 mb-2">
                        <div className="flex items-center gap-2 flex-wrap">
                          <motion.h3
                            layout="position"
                            className="text-sm md:text-base font-medium text-foreground"
                          >
                            {project.title}
                          </motion.h3>
                          {project.github && (
                            <motion.a
                              href={project.github}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-muted-foreground hover:text-foreground transition-colors shrink-0"
                              whileHover={{ scale: 1.1 }}
                              whileTap={{ scale: 0.95 }}
                            >
                              <Github className="w-4 h-4 md:w-5 md:h-5" />
                            </motion.a>
                          )}
                          {project.subtitle && (
                            <motion.span
                              layout="position"
                              className="text-xs md:text-sm text-muted-foreground"
                            >
                              {project.subtitle}
                            </motion.span>
                          )}
                        </div>
                        <motion.div
                          layout
                          className="flex flex-wrap gap-1.5 md:gap-2 md:justify-end"
                          initial="hidden"
                          whileInView="visible"
                          viewport={{ once: true }}
                        >
                          {project.technologies.map((tech, i) => (
                            <motion.span
                              key={i}
                              custom={i}
                              variants={techVariants}
                              whileHover={{ scale: 1.1 }}
                              className="flex items-center gap-1.5 text-xs text-muted-foreground px-2 py-1 bg-white/[0.05] backdrop-blur-lg border border-white/10 rounded-md"
                            >
                              <img
                                src={tech.icon}
                                alt={tech.name}
                                className="w-4 h-4 object-contain"
                              />
                              {tech.name}
                            </motion.span>
                          ))}
                        </motion.div>
                      </motion.div>
                      <motion.ul
                        className="space-y-1.5 mt-3"
                        initial="hidden"
                        whileInView="visible"
                        viewport={{ once: true }}
                      >
                        {project.description.map((item, i) => (
                          <motion.li
                            key={i}
                            custom={i}
                            variants={bulletVariants}
                            className="text-sm text-teal"
                          >
                            {item}
                          </motion.li>
                        ))}
                      </motion.ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
          </div>
        </motion.div>

        {/* Check All Projects Link */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 100, damping: 20, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-8 flex justify-center"
        >
          <motion.a
            href="https://github.com/AmmarKhatri?tab=repositories"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
            whileHover={{ x: 5 }}
          >
            <Github className="w-5 h-5" />
            <span className="font-medium">Check All Projects</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </motion.a>
        </motion.div>
      </motion.div>
    </section>
  );
}
