import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, ExternalLink, Github } from "lucide-react";

const PROJECT_ID_MAP: Record<number, string> = {
  1: "policy-aware-code-auditor",
  2: "airline-reservation-system",
  3: "real-time-streaming-platform",
  4: "smart-glove-healthcare",
  5: "ssl-enhanced-federated-gan",
};

type Project = {
  id: number;
  title: string;
  cardTitle?: string;
  date: string;
  category: string;
  description: string;
  stats: string[];
  stack: string[];
  preview?: string;
  github?: string;
  live?: string;
  image?: string;
  imageAlt?: string;
  artwork?: string;
  featured?: boolean;
};

const projects: Project[] = [
  {
    id: 5,
    title: "SSL-Enhanced Federated GAN Framework for Multi-Demographic Chest X-Ray Image Synthesis and Disease Classification",
    cardTitle: "Federated Chest X-Ray Synthesis & Classification",
    date: "Aug – Oct 2026",
    category: "Capstone · AI / ML",
    description:
      "A privacy-preserving framework for chest X-ray synthesis across 3 simulated hospitals. DemoFedAvg improved DenseNet-121 accuracy from 62.6% to 68.0% and reduced the male–female accuracy gap by 93% on 2,455 unseen real patients.",
    stats: ["112,679 images", "68.0% DenseNet-121 accuracy", "93% smaller accuracy gap"],
    stack: ["PyTorch", "Flower", "DINOv2", "GANs", "Multi-GPU"],
    artwork: "/images/projects/federated-learning.svg",
    live: "https://ssl-enhanced-federated-gan-framewor-one.vercel.app/",
    featured: true,
  },
  {
    id: 1,
    title: "Policy-Aware Code Compliance Auditor",
    date: "Apr 2026",
    category: "AI / ML",
    description:
      "A hybrid RAG and classifier system that audits document databases against business policies, achieving a 93% compliance detection rate in live testing.",
    stats: ["93% detection rate", "60% fewer LLM calls", "75% lower inference cost"],
    stack: ["PyTorch", "CodeBERT", "LLaMA 3.1", "FAISS", "RAG"],
    artwork: "/images/projects/code-audit.svg",
    github: "https://github.com/Rohan-134v/auditix-policy-aware-code-auditor",
  },
  {
    id: 2,
    title: "Airline Reservation System",
    date: "Apr 2026",
    category: "Full Stack",
    description:
      "A React and Spring Boot booking platform with an interactive seat map that resolves concurrent bookings using Firestore transactions.",
    stats: ["Zero booking conflicts", "React + Spring Boot", "Dockerized"],
    stack: ["React", "Spring Boot", "Java 17", "Firestore", "Docker"],
    artwork: "/images/projects/airline-booking.svg",
    github: "https://github.com/OOAD-Airline-Reservation-system/Airline-Reservation",
  },
  {
    id: 3,
    title: "Real-Time Streaming Platform",
    date: "Jul 2025",
    category: "Full Stack",
    description:
      "A live streaming app using WebSockets and Node.js, with private room isolation and fault-tolerant reconnection for concurrent text and video streams.",
    stats: ["Sub-100ms latency", "Private room isolation", "Fault-tolerant reconnects"],
    stack: ["MERN Stack", "WebSockets", "Node.js"],
    artwork: "/images/projects/live-streaming.svg",
    github: "https://github.com/Rohan-134v/Streamvibe",
  },
  {
    id: 4,
    title: "Smart Glove for Assistive Healthcare Communication",
    date: "Jan 2025",
    category: "Embedded Systems",
    description:
      "A wearable device that translates hand gestures into text using flex sensors and an MPU6050, then sends it over Bluetooth.",
    stats: ["4 flex sensors", "I2C + Bluetooth", "Arduino"],
    stack: ["C++", "Arduino", "I2C", "Bluetooth"],
    preview: "Gesture-to-text assistive device",
    image: "/images/project.png",
    imageAlt: "Prototype smart glove with flex sensors and microcontroller",
    github: "https://github.com/Rohan-134v/SignLanguage-Vocaliser",
  },
];

export { PROJECT_ID_MAP };

function ProjectPreview({ project }: { project: Project }) {
  return (
    <div className={`relative isolate overflow-hidden rounded-xl border border-hairline bg-gradient-to-br from-mint-soft via-white to-[#e9f4f1] ${
      project.featured ? "h-48 lg:h-full lg:min-h-[250px]" : "h-40"
    }`}>
      {project.image ? (
        <>
          <img
            src={project.image}
            alt={project.imageAlt ?? ""}
            loading="lazy"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/10 to-transparent" />
          {project.preview && (
            <div className="absolute inset-x-0 bottom-0 p-5 text-white">
              <p className="font-display text-lg font-semibold">{project.preview}</p>
            </div>
          )}
        </>
      ) : (
        <img
          src={project.artwork}
          alt=""
          aria-hidden="true"
          loading="lazy"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-20 md:py-24 px-6 border-t border-hairline overflow-hidden">
      <div className="pointer-events-none absolute -top-16 left-1/4 h-64 w-64 rounded-full bg-mint/5 blur-[90px]" />

      <div className="relative max-w-5xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-mono text-xs uppercase tracking-widest text-mint-dark mb-3"
        >
          Projects
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display text-3xl md:text-4xl font-semibold text-ink mb-10 md:mb-12"
        >
          Top Work
        </motion.h2>

        <div className="grid gap-5 md:grid-cols-2 md:gap-6">
          {projects.map((project, i) => {
            const slug = PROJECT_ID_MAP[project.id];
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.45, delay: (i % 2) * 0.05 }}
                className={`group overflow-hidden rounded-2xl border border-hairline bg-white transition-all duration-300 hover:-translate-y-1 hover:border-mint-dark/40 hover:shadow-lg hover:shadow-ink/5 ${
                  project.featured ? "md:col-span-2 md:grid md:grid-cols-2" : ""
                }`}
              >
                <div className="p-3">
                  <ProjectPreview project={project} />
                </div>

                <div className="flex min-w-0 flex-col px-5 pb-5 pt-2 md:px-6 md:pb-6">
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-mint-dark">
                      {project.category}
                    </span>
                    <span className="font-mono text-[11px] text-muted">{project.date}</span>
                  </div>

                  <h3 className="font-display text-lg font-semibold leading-snug text-ink md:text-xl">
                    <Link
                      to={`/project/${slug}`}
                      className="rounded-sm outline-none transition-colors hover:text-mint-dark focus-visible:ring-2 focus-visible:ring-mint-dark"
                    >
                      {project.cardTitle ?? project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">{project.description}</p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {project.stats.slice(0, 3).map((stat) => (
                      <li
                        key={stat}
                        className="rounded-full bg-mint-soft px-3 py-1.5 text-[11px] font-medium text-ink"
                      >
                        {stat}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 border-t border-hairline pt-4">
                    {project.stack.map((tech) => (
                      <span key={tech} className="text-[10px] font-mono uppercase tracking-wide text-muted">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex flex-wrap items-center gap-2">
                    <Link
                      to={`/project/${slug}`}
                      className="inline-flex min-h-10 items-center gap-2 rounded-lg bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-mint-dark"
                    >
                      Project details <ArrowUpRight size={14} />
                    </Link>
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg border border-hairline px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-mint-dark hover:text-mint-dark"
                      >
                        Live demo <ExternalLink size={13} />
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} on GitHub`}
                        className="inline-flex min-h-10 items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-muted transition-colors hover:text-ink"
                      >
                        <Github size={15} /> GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
