"use client";

import { motion } from "framer-motion";

const projects = [
  {
    title: "E-Commerce Platform",
    description:
      "A full-stack e-commerce solution with real-time inventory, Stripe payments, and an admin dashboard.",
    tags: ["Next.js", "TypeScript", "Stripe", "PostgreSQL"],
    color: "from-orange-500/20 to-amber-500/20",
    borderColor: "border-orange-500/20",
    glowColor: "hover:shadow-orange-500/10",
  },
  {
    title: "AI Dashboard",
    description:
      "Interactive analytics dashboard with ML-powered insights, real-time data visualization, and custom reporting.",
    tags: ["React", "Python", "TensorFlow", "D3.js"],
    color: "from-blue-500/20 to-cyan-500/20",
    borderColor: "border-blue-500/20",
    glowColor: "hover:shadow-blue-500/10",
  },
  {
    title: "Social Media App",
    description:
      "A mobile-first social platform with real-time messaging, stories, and content recommendation engine.",
    tags: ["React Native", "Node.js", "Socket.io", "Redis"],
    color: "from-purple-500/20 to-pink-500/20",
    borderColor: "border-purple-500/20",
    glowColor: "hover:shadow-purple-500/10",
  },
  {
    title: "DevOps Toolkit",
    description:
      "CLI tool suite for automating CI/CD pipelines, container orchestration, and infrastructure monitoring.",
    tags: ["Go", "Docker", "Kubernetes", "Terraform"],
    color: "from-emerald-500/20 to-teal-500/20",
    borderColor: "border-emerald-500/20",
    glowColor: "hover:shadow-emerald-500/10",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] as [number, number, number, number] },
  },
};

export default function Projects() {
  return (
    <section className="relative z-20 bg-[#121212] px-6 py-32 md:px-12 lg:px-24">
      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="mb-20 max-w-2xl"
      >
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-white/40">
          Selected Work
        </p>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          Projects
        </h2>
        <div className="mt-4 h-[1px] w-24 bg-gradient-to-r from-orange-500 to-transparent" />
      </motion.div>

      {/* Project grid */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-50px" }}
        className="grid gap-6 sm:grid-cols-2"
      >
        {projects.map((project) => (
          <motion.div
            key={project.title}
            variants={cardVariants}
            className={`group relative overflow-hidden rounded-2xl border ${project.borderColor} bg-white/[0.03] backdrop-blur-xl p-8 transition-shadow duration-500 hover:shadow-2xl ${project.glowColor}`}
          >
            {/* Gradient background on hover */}
            <div
              className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
            />

            <div className="relative z-10">
              <h3 className="mb-3 text-xl font-semibold text-white">
                {project.title}
              </h3>
              <p className="mb-6 text-sm leading-relaxed text-white/50">
                {project.description}
              </p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/60"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>

            {/* Arrow icon */}
            <div className="absolute right-6 top-8 text-white/20 transition-all duration-300 group-hover:text-white/60 group-hover:translate-x-1 group-hover:-translate-y-1">
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path
                  d="M5 15L15 5M15 5H8M15 5V12"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </motion.div>
        ))}
      </motion.div>

      {/* Footer */}
      <motion.footer
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, delay: 0.3 }}
        className="mt-32 flex flex-col items-center gap-4 border-t border-white/5 pt-12 text-center"
      >
        <p className="text-sm text-white/30">
          Designed & Built by Krunal Patel
        </p>
        <div className="flex gap-6">
          {["GitHub", "LinkedIn", "Twitter"].map((link) => (
            <a
              key={link}
              href="#"
              className="text-xs uppercase tracking-widest text-white/20 transition-colors hover:text-white/60"
            >
              {link}
            </a>
          ))}
        </div>
      </motion.footer>
    </section>
  );
}
