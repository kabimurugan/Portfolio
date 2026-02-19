import { motion as Motion } from 'framer-motion'
import SectionHeading from './SectionHeading'
import { projects } from '../data/portfolioData'

function Projects() {
  return (
    <section id="projects" className="relative scroll-mt-24 py-20">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.08),transparent_60%)]"></div>

      <div className="section-wrapper">
        <SectionHeading
          eyebrow="Work"
          title="Projects"
          subtitle="Selected MERN projects with authentication, secure backend patterns, and scalable data design."
        />

        <div className="grid gap-8">
          {projects.map((project, index) => (
            <Motion.article
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              whileHover={{ y: -10 }}
              className="group relative overflow-hidden rounded-2xl 
                         border border-white/10 
                         bg-gradient-to-br from-slate-900/80 to-slate-800/60 
                         backdrop-blur-xl p-7 
                         transition-all duration-500
                         hover:border-cyan-400/30"
            >
              {/* Top Animated Gradient Glow */}
              <div
                className={`pointer-events-none absolute inset-x-0 top-0 h-28 
                bg-gradient-to-r ${project.gradient} 
                opacity-70 blur-3xl transition-all duration-500 
                group-hover:opacity-100`}
              />

              <div className="relative">
                {/* Tags */}
                <div className="flex flex-wrap items-center gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-cyan-400/20 
                                 bg-cyan-400/10 px-3 py-1 text-xs 
                                 font-medium text-cyan-200 
                                 transition hover:bg-cyan-400/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                {/* Main Content */}
                <div className="mt-6 flex flex-col gap-6 lg:grid lg:grid-cols-[1.6fr_1fr]">
                  {/* Left Content */}
                  <div>
                    <p className="text-xs uppercase tracking-[0.25em] text-slate-400">
                      {project.role}
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-bold text-white sm:text-3xl">
                      {project.title}
                    </h3>

                    <ul className="mt-5 space-y-2 text-slate-300 text-sm leading-relaxed">
                      {project.description.map((line) => (
                        <li key={line} className="flex gap-2">
                          <span className="text-cyan-400">•</span>
                          <span>{line}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Highlights Card */}
                  <div className="rounded-xl border border-white/10 
                                  bg-white/[0.03] p-5 
                                  backdrop-blur-md">
                    <p className="text-sm font-semibold text-cyan-200">
                      Project Highlights
                    </p>

                    <ul className="mt-4 space-y-2 text-sm text-slate-300">
                      {project.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2">
                          <span className="text-cyan-400">—</span>
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Tech Stack */}
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.tech.map((stack) => (
                    <span
                      key={stack}
                      className="rounded-md border border-white/10 
                                 bg-white/[0.05] px-3 py-1 text-xs 
                                 text-slate-300 transition
                                 hover:border-cyan-400/30 
                                 hover:text-white"
                    >
                      {stack}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="mt-7 flex flex-wrap gap-4">
                  <Motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg border border-white/15 
                               bg-white/[0.05] px-5 py-2 text-sm 
                               text-slate-200 transition
                               hover:border-cyan-400/40 
                               hover:text-white"
                  >
                    GitHub Repo
                  </Motion.a>

                  <Motion.a
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.97 }}
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="rounded-lg bg-gradient-to-r 
                               from-cyan-500 to-blue-500 
                               px-5 py-2 text-sm font-medium 
                               text-white shadow-lg 
                               shadow-cyan-500/20 
                               transition hover:shadow-cyan-400/40"
                  >
                    Live Demo
                  </Motion.a>
                </div>
              </div>
            </Motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Projects
