"use client";
/* eslint-disable @next/next/no-img-element */

import { Badge } from "@/components/ui/badge";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Golang", icon: "/logos/Go_Logo_Blue.svg" },
      { name: "JavaScript", icon: "/logos/JavaScript.svg" },
      { name: "TypeScript", icon: "/logos/Typescript_logo_2020.svg" },
      { name: "Python", icon: "/logos/Python-logo-notext.svg" },
      { name: "Solidity", icon: "/logos/Solidity_logo.svg" },
      { name: "C", icon: "/logos/C_Programming_Language.svg" },
      { name: "Java", icon: "/logos/java.png" },
      { name: "Dart", icon: "/logos/dart.svg" },
      { name: "SQL", icon: "/logos/sql.png" },




    ],
  },
  {
    category: "Technologies",
    skills: [
      { name: "Rest/Graphql", icon: "/logos/GraphQL_Logo.svg" },
      { name: "gRPC", icon: "/logos/Grpc--Streamline-Svg-Logos.svg" },
      { name: "Protobufs", icon: "/logos/protobuf.png" },
      { name: "Serverless", icon: "/logos/serverless-svgrepo-com.svg" },
      { name: "Docker", icon: "/logos/docker-icon.svg" },
      { name: "Kubernetes", icon: "/logos/kubernetes-icon.svg" },
      { name: "Github Actions", icon: "/logos/github-white-icon.svg" },
      { name: "Bitbucket", icon: "/logos/bitb.png" },
      { name: "Asana", icon: "/logos/asana-1.svg" },
      { name: "Jira", icon: "/logos/jira-1.svg" },
    ],
  },
  {
    category: "Frameworks/Libraries",
    skills: [
      { name: "Next.js", icon: "/logos/nextjs-icon.svg" },
      { name: "gRPC (HTTP/2)", icon: "/logos/Grpc--Streamline-Svg-Logos.svg" },
      { name: "Gin", icon: "/logos/gin.png" },
      { name: "Express", icon: "/logos/express.png" },
      { name: "Flutter", icon: "/logos/Flutter Icon.svg" },
      { name: "QUIC (HTTP/3)", icon: "/logos/quic.png" },
      { name: "Mqtt", icon: "/logos/mqtt.svg" },
      { name: "Lang Chain", icon: "/logos/Langchain--Streamline-Simple-Icons.svg" },
    ],
  },
  {
    category: "Databases",
    skills: [
      { name: "Oracle", icon: "/logos/ORCL.svg" },
      { name: "PostgreSQL", icon: "/logos/PostgreSQL-Logo.wine.svg" },
      { name: "MongoDB", icon: "/logos/mongodb-icon-1.svg" },
      { name: "Redis", icon: "/logos/redis-logo-svgrepo-com.svg" },
      { name: "Pinecone", icon: "/logos/pinecone.png" },
    ],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.05,
      delayChildren: 0.02,
    },
  },
};

const rowVariants = {
  hidden: { opacity: 0, x: -15 },
  visible: (index: number) => ({
    opacity: 1,
    x: 0,
    transition: {
      type: "tween",
      duration: 0.3,
      ease: "easeOut",
      delay: index * 0.08,
    },
  }),
};

const badgeVariants = {
  hidden: { opacity: 0, y: 5 },
  visible: (index: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      duration: 0.2,
      ease: "easeOut",
      delay: index * 0.015,
    },
  }),
};

export default function Skills() {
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
    <section ref={sectionRef} id="skills" className="py-8 md:py-12 px-4">
      <motion.div
        style={{ filter, opacity, scale, y, willChange: "transform, opacity, filter" }}
        className="max-w-5xl mx-auto"
      >
        <motion.h2
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-xl font-medium text-foreground mb-6"
        >
          Skills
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
            transition={{ duration: 0.5, ease: "easeOut" }}
            viewport={{ once: true }}
            className="absolute left-[19px] top-0 bottom-0 w-px bg-gradient-to-b from-teal via-teal/50 to-transparent origin-top"
          />

          <div className="space-y-10">
            {skillCategories.map((cat, index) => (
              <motion.div
                key={cat.category}
                custom={index}
                variants={rowVariants}
                className="relative pl-12 flex flex-col md:flex-row md:items-start gap-2 md:gap-8"
                style={{ willChange: "transform, opacity" }}
              >
                {/* Timeline dot */}
                <motion.div
                  initial={{ scale: 0 }}
                  whileInView={{ scale: 1 }}
                  transition={{
                    duration: 0.2,
                    ease: "easeOut",
                    delay: index * 0.08 + 0.1
                  }}
                  viewport={{ once: true }}
                  className="absolute left-3 top-1 w-4 h-4 rounded-full bg-teal border-4 border-background z-10"
                />
                <span className="text-foreground font-medium text-base md:text-lg md:w-52 shrink-0 pt-0">
                  {cat.category}
                </span>
                <div className="flex flex-wrap gap-2 md:gap-3">
                  {cat.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      custom={skillIndex}
                      variants={badgeVariants}
                      whileHover={{ scale: 1.05, y: -2 }}
                      whileTap={{ scale: 0.98 }}
                      style={{ willChange: "transform, opacity" }}
                    >
                      <Badge
                        variant="outline"
                        className="flex items-center gap-1.5 md:gap-2.5 px-3 md:px-4 py-1.5 md:py-2 bg-white/[0.05] backdrop-blur-xl border border-white/10 text-muted-foreground hover:bg-white/10 transition-colors font-medium cursor-default text-xs md:text-sm rounded-4xl"
                      >
                        <img
                          src={skill.icon}
                          alt={skill.name}
                          className="w-5 h-5 object-contain shrink-0"
                        />
                        {skill.name}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
