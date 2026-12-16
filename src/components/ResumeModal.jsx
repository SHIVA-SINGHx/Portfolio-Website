import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  X,
  Printer,
  Download,
  ExternalLink,
  FileText,
  Eye,
  Mail,
  MapPin,
  Briefcase,
  Award,
  Check,
} from "lucide-react";

const ResumeModal = ({ isOpen, onClose }) => {
  const [viewMode, setViewMode] = useState("pdf"); // 'pdf' | 'text'
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
    };
    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, onClose]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("shivasingh.1dev@gmail.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 15 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 15 }}
            transition={{ type: "spring", duration: 0.35, bounce: 0.1 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-5xl h-[92vh] bg-zinc-950 border border-zinc-800 rounded-2xl shadow-2xl flex flex-col overflow-hidden text-zinc-200 z-10"
          >
            {/* Modal Header Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3.5 border-b border-zinc-800/90 bg-zinc-900/60 print:hidden shrink-0">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse"></span>
                <div>
                  <h2 className="text-sm sm:text-base font-semibold text-white tracking-tight">
                    Shiva Singh — Resume
                  </h2>
                  <span className="text-[11px] font-mono text-zinc-400 hidden sm:inline">
                    Delhi, India · Software Developer
                  </span>
                </div>
              </div>

              {/* View Switcher & Action Buttons */}
              <div className="flex items-center gap-2">
                <div className="inline-flex p-0.5 rounded-lg bg-zinc-950 border border-zinc-800 text-xs font-mono">
                  <button
                    onClick={() => setViewMode("pdf")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${viewMode === "pdf"
                      ? "bg-zinc-800 text-white font-medium shadow-sm"
                      : "text-zinc-400 hover:text-zinc-200"
                      }`}
                  >
                    <FileText className="w-3 h-3" />
                    <span>PDF File</span>
                  </button>
                  <button
                    onClick={() => setViewMode("text")}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md transition-all ${viewMode === "text"
                      ? "bg-zinc-800 text-white font-medium shadow-sm"
                      : "text-zinc-400 hover:text-zinc-200"
                      }`}
                  >
                    <Eye className="w-3 h-3" />
                    <span>Structured</span>
                  </button>
                </div>

                <a
                  href="/resume.pdf"
                  download="Shiva_Singh_Resume.pdf"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-xs font-mono text-zinc-200 bg-zinc-900 hover:bg-white hover:text-black border border-zinc-800 hover:border-white rounded-lg transition-all"
                  title="Download PDF"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Download</span>
                </a>

                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors hidden sm:inline-flex"
                  title="Open in new window"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>

                <button
                  onClick={handlePrint}
                  className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors hidden sm:inline-flex"
                  title="Print"
                >
                  <Printer className="w-4 h-4" />
                </button>

                <button
                  onClick={onClose}
                  className="p-1.5 text-zinc-400 hover:text-white hover:bg-zinc-800 rounded-lg transition-colors"
                  aria-label="Close modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="flex-1 overflow-hidden bg-zinc-950">
              {viewMode === "pdf" ? (
                /* PDF Viewer Frame */
                <div className="w-full h-full flex flex-col bg-zinc-900/40">
                  <iframe
                    src="/resume.pdf#toolbar=1&navpanes=0&scrollbar=1"
                    title="Shiva Singh Resume PDF"
                    className="w-full h-full border-0 bg-zinc-900"
                  />
                </div>
              ) : (
                /* High-fidelity structured resume text matching Shiva's exact resume */
                <div className="overflow-y-auto h-full p-6 sm:p-10 space-y-8 font-sans max-w-4xl mx-auto">
                  {/* Top Header */}
                  <div className="border-b border-zinc-800 pb-6 text-center sm:text-left">
                    <h1 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight">
                      Shiva Singh
                    </h1>
                    <p className="text-zinc-400 text-sm font-mono mt-1">
                      Delhi, India · +91 9910 6738 44 · shivasingh.1dev@gmail.com
                    </p>
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4 mt-3 text-xs text-zinc-400 font-mono">
                      <a
                        href="#about"
                        className="hover:text-white transition-colors underline underline-offset-4"
                      >
                        Portfolio
                      </a>
                      <a
                        href="https://www.linkedin.com/in/shiva-singh-b2104a373/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors underline underline-offset-4"
                      >
                        LinkedIn
                      </a>
                      <a
                        href="https://github.com/SHIVA-SINGHx"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors underline underline-offset-4"
                      >
                        GitHub
                      </a>
                      <a
                        href="https://medium.com/@shivasingh.1dev"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white transition-colors underline underline-offset-4"
                      >
                        Medium
                      </a>
                    </div>
                  </div>

                  {/* Introduction */}
                  <div>
                    <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-2 pb-1 border-b border-zinc-850">
                      Summary
                    </h3>
                    <p className="text-zinc-300 text-sm leading-relaxed">
                      Software Developer with a strong foundation in building full-stack applications, backend services, and scalable APIs. Proficient in JavaScript, TypeScript, Node.js, Python, and databases, with hands-on experience in designing and developing backend systems. Familiar with Docker, AWS, Linux, Kubernetes, and CI/CD for deploying and managing applications. Interested in building reliable backend architectures and scalable systems through efficient development and infrastructure practices.
                    </p>
                  </div>

                  {/* Skills Section */}
                  <div>
                    <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-3 pb-1 border-b border-zinc-850">
                      Technical Skills
                    </h3>
                    <div className="space-y-2.5 text-xs sm:text-sm">
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="font-semibold text-white sm:w-44 shrink-0 font-mono">
                          Languages:
                        </span>
                        <span className="text-zinc-300">
                          JavaScript, TypeScript, Python, Go, SQL
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="font-semibold text-white sm:w-44 shrink-0 font-mono">
                          Backend:
                        </span>
                        <span className="text-zinc-300">
                          Node.js, Express.js, FastAPI, Django, REST APIs, JWT Authentication
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="font-semibold text-white sm:w-44 shrink-0 font-mono">
                          Frontend:
                        </span>
                        <span className="text-zinc-300">
                          React.js, Next.js, Redux Toolkit, Tailwind CSS
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="font-semibold text-white sm:w-44 shrink-0 font-mono">
                          Databases & ORM:
                        </span>
                        <span className="text-zinc-300">
                          PostgreSQL, MongoDB, MySQL, Redis, Prisma, SQLAlchemy, Mongoose
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="font-semibold text-white sm:w-44 shrink-0 font-mono">
                          Cloud & Infrastructure:
                        </span>
                        <span className="text-zinc-300">
                          AWS EC2, Docker, Kubernetes, Linux, NGINX, Kafka, GitHub Actions, CI/CD
                        </span>
                      </div>
                      <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
                        <span className="font-semibold text-white sm:w-44 shrink-0 font-mono">
                          Tools:
                        </span>
                        <span className="text-zinc-300">
                          Git, GitHub, Swagger UI, Postman
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Experience */}
                  <div>
                    <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-3 pb-1 border-b border-zinc-850">
                      Experience
                    </h3>
                    <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800">
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 mb-2">
                        <div>
                          <h4 className="font-semibold text-white text-sm">
                            Software Developer Intern
                          </h4>
                          <p className="text-xs text-zinc-400">
                            DiziCode Infotech · Remote
                          </p>
                        </div>
                        <span className="text-xs font-mono text-zinc-400">
                          Jul 2026 – Nov 2026
                        </span>
                      </div>
                      <ul className="text-xs text-zinc-300 space-y-1.5 list-disc list-inside">
                        <li>
                          Designed and developed REST API endpoints using Node.js, TypeScript, and FastAPI, implementing authentication, request validation, and CRUD operations for client projects.
                        </li>
                        <li>
                          Modeled and managed data across MongoDB, PostgreSQL, and MySQL based on application requirements and query patterns.
                        </li>
                        <li>
                          Deployed applications to AWS EC2 and worked with RDS, S3, VPC networking, and security groups to configure production environments.
                        </li>
                      </ul>
                    </div>
                  </div>

                  {/* Projects */}
                  <div>
                    <h3 className="text-xs uppercase tracking-widest text-zinc-400 font-bold mb-3 pb-1 border-b border-zinc-850">
                      Projects
                    </h3>
                    <div className="space-y-4">
                      {/* Kubernetes GitOps deployment */}
                      <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h4 className="font-semibold text-white text-sm">
                            Kubernetes GitOps-Based Microservices Deployment
                          </h4>
                          <a
                            href="https://github.com/SHIVA-SINGHx/k8s-gitops-voting-app"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1"
                          >
                            GitHub <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <ul className="text-xs text-zinc-300 space-y-1 list-disc list-inside mb-2.5">
                          <li>
                            Deployed a multi-service application with Python, Node.js, and .NET components on a three-node Kubernetes cluster hosted on AWS EC2 using Kind.
                          </li>
                          <li>
                            Implemented GitOps-based continuous delivery with Argo CD, using Git as the source of truth for Kubernetes application deployments.
                          </li>
                          <li>
                            Configured Kubernetes manifests to manage application workloads, services, Redis messaging, and PostgreSQL persistence.
                          </li>
                        </ul>
                        <p className="text-[11px] font-mono text-zinc-400">
                          <span className="text-zinc-200">Technologies: </span>AWS EC2, Kubernetes, Kind, Argo CD, Helm, Prometheus, Grafana
                        </p>
                      </div>

                      {/* Quickto */}
                      <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h4 className="font-semibold text-white text-sm">
                            Quickto — Multilingual Quick-Commerce Search Platform
                          </h4>
                          <a
                            href="https://github.com/SHIVA-SINGHx/Quickto"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1"
                          >
                            GitHub <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <ul className="text-xs text-zinc-300 space-y-1 list-disc list-inside mb-2.5">
                          <li>
                            Designed a three-stage asynchronous product pipeline using Apache Kafka for ingestion, AI-based enrichment, and search indexing, with retry handling and a dead-letter queue after three failed enrichment attempts.
                          </li>
                          <li>
                            Integrated Typesense hybrid keyword and vector search with query parsing for natural-language product discovery, brand, size, and price filters.
                          </li>
                          <li>
                            Implemented four Kafka worker roles for product ingestion, enrichment, indexing, and analytics, while using Redis for caching, rate limiting, and live dashboard metrics.
                          </li>
                        </ul>
                        <p className="text-[11px] font-mono text-zinc-400">
                          <span className="text-zinc-200">Technologies: </span>Node.js, TypeScript, Fastify, MongoDB, Kafka, Redis, Typesense
                        </p>
                      </div>

                      {/* VaaniSetu */}
                      <div className="p-4 rounded-xl bg-zinc-900/40 border border-zinc-800">
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <h4 className="font-semibold text-white text-sm">
                            VaaniSetu — Multilingual Indian Language Learning Platform
                          </h4>
                          <a
                            href="https://github.com/SHIVA-SINGHx/vaanisetu-v2"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-xs font-mono text-zinc-400 hover:text-white flex items-center gap-1"
                          >
                            GitHub <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                        <ul className="text-xs text-zinc-300 space-y-1 list-disc list-inside mb-2.5">
                          <li>
                            Built a multilingual learning platform supporting eight Indian and international languages, including Santali (Ol Chiki), Hindi, Bengali, Odia, and Tamil.
                          </li>
                          <li>
                            Developed six interactive game modes for vocabulary building, word puzzles, memory training, language matching, and daily quizzes.
                          </li>
                          <li>
                            Implemented a hybrid translation API combining curated dictionary lookups with MyMemory API fallback, including text sanitization and translation output handling.
                          </li>
                        </ul>
                        <p className="text-[11px] font-mono text-zinc-400">
                          <span className="text-zinc-200">Technologies: </span>Next.js, React, TypeScript, Tailwind CSS, REST API, Web Speech API
                        </p>
                      </div>

                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Modal Bottom Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-3 border-t border-zinc-800/90 bg-zinc-900/60 text-xs text-zinc-400 print:hidden shrink-0">
              <div className="flex items-center gap-2">
                <button
                  onClick={handleCopyEmail}
                  className="hover:text-white transition-colors font-mono inline-flex items-center gap-1"
                >
                  {copied ? (
                    <>
                      <Check className="w-3 h-3 text-emerald-400" />
                      <span className="text-emerald-400">Email Copied!</span>
                    </>
                  ) : (
                    <span>shivasingh.1dev@gmail.com</span>
                  )}
                </button>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-zinc-900 border border-zinc-800 hover:border-zinc-600 text-zinc-200 font-mono transition-colors"
                >
                  Open in Tab
                </a>
                <button
                  onClick={onClose}
                  className="px-4 py-1.5 bg-white text-black font-semibold rounded-lg hover:bg-zinc-200 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ResumeModal;
