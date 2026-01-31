"use client";
/* eslint-disable @next/next/no-img-element */

import { useState, useRef } from "react";
import { ChevronDown } from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { motion, useScroll, useTransform } from "framer-motion";

interface ExperienceItem {
  company: string;
  logo?: string;
  letterPlaceholder?: string;
  role: string;
  period: string;
  location?: string;
  type?: string;
  description?: string[];
}

const experiences: ExperienceItem[] = [
    {
    company: "CodeAll ",
    logo: "/logos/omuz.jpg",
    role: "Backend Engineer (Golang)",
    period: "Jun 2025 - Present",
    description: [
      "Reworking and modernizing the backend architecture of Omuz, a social media application, with a focus on performance, scalability, and clean service design using Golang",
      "Designing and implementing core backend components for social media functionality, including user interactions, content events, and system workflows.",
      "Developing a scalable event service and a real-time chat service in Go, enabling reliable message delivery and asynchronous event processing.",
      "Containerizing all backend services with Docker, ensuring consistent environments, simplified deployment, and efficient service orchestration."
    ],
  },

  {
    company: "VisionTradeForex",
    logo: "/logos/visiontrade.png",
    role: "Backend Engineer (now maintenance contracts)",
    period: "Jun 2024 - Present",
    description: [
      "Developed integrations with cBroker WebService API (REST) and ManagerAPI (Protobufs) to monitor 2,000+ traders' active balances concurrently in Golang, enabling real-time banning and liquidation of open positions.",
      "Designed and implemented APIs to retrieve trader information from cBroker APIs for the internal dashboard.",
      "Provisioned and managed AWS infrastructure using AWS CDK, ensuring scalable and reliable deployment environments. "
    ],
  },
    {
    company: "Peace Flat System (Trajectory) - Softsora ",
    logo: "/logos/softsora_logo.jpg",
    role: "Backend Engineer (Golang)",
    period: "Feb 2025 - Apr 2025",
    description: [
      "Contracted by Softsora to contribute to Japan's government-approved aerial road project for flying UAVs/drones.",
      "Developed microservices for the runway interface backend service and traffic control APIs.",
      "Collaborated with the backend team, working on Asana-assigned tickets to build API endpoints using gRPC.",
      "Implemented MQTT-based asynchronous request/response systems for UAV and airport status communications."
    ],
  },
  {
    company: "Onli",
    letterPlaceholder: "O",
    role: "Backend Engineer",
    period: "Oct 2024 - Dec 2024",
    description: [
      "Integrated HyperSwitch to support payment method integration for the currency exchange platform.",
      "Developed Golang APIs for the Backoffice (Admin Panel), enabling power users to manage and monitor virtual exchange operations. ",
      "Contributed to the fund transfer creation flow for the exchange platform, utilizing Apache Kafka and CockroachDB to ensure fully atomic and reliable transactions.  "
    ],
  },
  {
    company: "Bazaar",
    logo: "/logos/bazaartechnologies_logo.jpg",
    role: "Data Engineering Intern ",
    period: "Jul 2024 - Aug 2024",
    description: [
      "Supported the Buraq platform by collaborating with the Data Engineering team to provide on-call support for analytics and finance teams, ensuring a seamless stream of data and visualization dashboards using Airflow, dbt acyclic graphs, and executing database migration jobs with Trino. ",
      "Gained exposure to microservice architecture while developing an alternate ELT pipeline using Airbyte, assisting in the migration of traditional Airflow workflows.  ",
    ],
  },
  {
    company: "G-Nee by Octagon AI ",
    logo: "/logos/octagon.png",
    role: "AI + Backend Engineer  ",
    period: "Feb 2024 - Jun 2024",
    description: [
      "Took initiative on a client opportunity to develop an automated website generation tool, significantly streamlining team workflows. ",
      "Enhanced platform functionality by integrating tools such as GPTEngineer and Smol Developer to automate prompt creation, improving operational efficiency by 60% and accelerating project delivery times. ",
      "Proactively prepared the platform for commercial launch by focusing on sustainable revenue models and ensuring the solution exceeds market expectations for quality and innovation."
    ],
  },
  {
    company: "DiyBizTools",
    letterPlaceholder: "DBT",
    role: "DevOps + Backend Engineer",
    period: "Jun 2023 - Dec 2023",
    description: [
      "Designed and implemented a microservice architecture using gRPC, developing six Golang services routed through a centralized GraphQL gateway.",
      "Built the backend for a Progressive Web App (PWA), enabling offline usage in remote areas through heavy frontend caching and automatic backend synchronization upon internet availability. ",
      "Integrated Twilio to facilitate anonymous communication between service providers and customers by using proxy numbers, ensuring 100% privacy. ",
      "Integrated Stripe as the payment gateway, utilizing a Redis Pub/Sub event-driven microservice to manage real-time payment status updates, coupled with automated email notifications to deliver seamless user experience. ",
      "Deployed the architecture on AWS EKS, achieving 0% downtime and enabling on-demand scalability for all services. "
    ],
  },
  {
    company: "Stamp Boss - Order Desk ",
    logo: "/logos/orderdesk.png",
    role: "Fullstack Engineer ",
    period: "Sep 2022 - Dec 2022",
    description: [
      "Engineered a real-time order retrieval dashboard UI for 140 e-commerce stores, reducing order processing time across 30,000 orders per month.",
      "Implemented a highly customizable order workflow, achieving a 30% reduction in order processing time."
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

const timelineVariants = {
  hidden: {
    opacity: 0,
    x: -50,
  },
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

export default function Experience() {
  const [openItems, setOpenItems] = useState<number[]>([0]);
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

  const toggleItem = (index: number) => {
    setOpenItems((prev) =>
      prev.includes(index)
        ? prev.filter((i) => i !== index)
        : [...prev, index]
    );
  };

  return (
    <section ref={sectionRef} id="experience" className="py-8 md:py-12 px-4">
      <motion.div style={{ filter, opacity, scale, y }} className="max-w-5xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-xl font-medium text-foreground mb-6"
        >
          Work Experience
        </motion.h2>

        {/* Timeline container */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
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
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                custom={index}
                variants={timelineVariants}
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

                <Collapsible
                  open={openItems.includes(index)}
                  onOpenChange={() => toggleItem(index)}
                >
                  <div className="bg-white/[0.05] backdrop-blur-xl border border-white/10 rounded-lg overflow-hidden">
                    <CollapsibleTrigger className="w-full">
                      <div className="flex items-center justify-between p-3 md:p-4 cursor-pointer hover:bg-white/10 transition-colors">
                        <div className="flex items-center gap-3 md:gap-4">
                          <motion.div
                            whileHover={{ scale: 1.1 }}
                            className="w-8 h-8 md:w-10 md:h-10 rounded-md overflow-hidden bg-white/15 backdrop-blur-sm flex items-center justify-center shrink-0"
                          >
                            {exp.letterPlaceholder ? (
                              <span className="text-sm font-semibold text-teal">
                                {exp.letterPlaceholder}
                              </span>
                            ) : (
                              <img
                                src={exp.logo}
                                alt={exp.company}
                                className="w-full h-full object-contain"
                                onError={(e) => {
                                  e.currentTarget.style.display = "none";
                                }}
                              />
                            )}
                          </motion.div>
                          <div className="text-left">
                            <div className="flex flex-col md:flex-row md:items-center gap-0.5 md:gap-2">
                              <span className="font-normal text-foreground text-sm md:text-base">
                                {exp.company}
                              </span>
                              <span className="text-muted-foreground text-xs md:text-sm">{exp.role}</span>
                            </div>
                            <span className="text-xs md:text-sm text-teal">{exp.period}</span>
                          </div>
                        </div>
                        <motion.div
                          animate={{ rotate: openItems.includes(index) ? 180 : 0 }}
                          transition={{ duration: 0.2, ease: "easeInOut" }}
                        >
                          <ChevronDown className="w-5 h-5 text-muted-foreground" />
                        </motion.div>
                      </div>
                    </CollapsibleTrigger>

                    <CollapsibleContent className="data-[state=open]:animate-collapsible-down data-[state=closed]:animate-collapsible-up overflow-hidden">
                      {exp.description && exp.description.length > 0 && (
                        <div className="px-3 md:px-4 pb-3 md:pb-4 border-t border-white/10">
                          <div className="pt-3 md:pt-4 pl-2 md:pl-4">
                            {exp.location && (
                              <div className="flex items-center gap-4 mb-4 text-sm">
                                <span className="text-muted-foreground">
                                  {exp.location}
                                </span>
                                {exp.type && (
                                  <span className="text-teal">{exp.type}</span>
                                )}
                              </div>
                            )}
                            <ul className="space-y-2 text-left">
                              {exp.description.map((item, i) => (
                                <li
                                  key={i}
                                  className="text-sm text-teal flex items-start gap-2 text-left"
                                >
                                  <span className="text-muted-foreground shrink-0">•</span>
                                  <span className="text-left">{item}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        </div>
                      )}
                    </CollapsibleContent>
                  </div>
                </Collapsible>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
