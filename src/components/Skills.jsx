import { motion as Motion } from 'framer-motion'
import {
  FaCode,
  FaCss3Alt,
  FaGitAlt,
  FaHtml5,
  FaJsSquare,
  FaNodeJs,
  FaReact,
} from 'react-icons/fa'
import {
  SiExpress,
  SiJsonwebtokens,
  SiMongodb,
  SiPostman,
  SiTailwindcss,
} from 'react-icons/si'
import { TbApi } from 'react-icons/tb'
import SectionHeading from './SectionHeading'
import { skillGroups } from '../data/portfolioData'

const iconMap = {
  react: FaReact,
  javascript: FaJsSquare,
  html: FaHtml5,
  css: FaCss3Alt,
  tailwind: SiTailwindcss,
  node: FaNodeJs,
  express: SiExpress,
  mongodb: SiMongodb,
  jwt: SiJsonwebtokens,
  api: TbApi,
  git: FaGitAlt,
  postman: SiPostman,
  vscode: FaCode,
}

function Skills() {
  return (
    <section
      id="skills"
      className="relative scroll-mt-24 py-20"
    >
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10 bg-[radial-gradient(circle_at_top,rgba(6,182,212,0.08),transparent_60%)]"></div>

      <div className="section-wrapper">
        <SectionHeading
          eyebrow="Stack"
          title="Skills"
          subtitle="Core technologies and tooling I use to build and ship modern full-stack applications."
        />

        <Motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.15 }}
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.12,
              },
            },
          }}
          className="grid gap-6 md:grid-cols-3"
        >
          {skillGroups.map((group) => (
            <Motion.article
              key={group.title}
              variants={{
                hidden: { opacity: 0, y: 26, scale: 0.98 },
                show: { opacity: 1, y: 0, scale: 1 },
              }}
              transition={{ duration: 0.45 }}
              whileHover={{ y: -8 }}
              className="relative overflow-hidden rounded-2xl 
                         border border-white/10 
                         bg-gradient-to-br from-slate-900/80 to-slate-800/60 
                         backdrop-blur-xl p-6 
                         transition-all duration-500
                         hover:border-cyan-400/30"
            >
              {/* Card Glow */}
              <div className="absolute -top-20 -right-20 h-40 w-40 rounded-full bg-cyan-500/10 blur-3xl"></div>

              <h3 className="relative font-display text-xl font-semibold text-white">
                {group.title}
              </h3>

              <ul className="relative mt-6 space-y-3 text-sm">
                {group.items.map((item) => {
                  const Icon = iconMap[item.icon]

                  return (
                    <Motion.li
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, amount: 0.2 }}
                      transition={{ duration: 0.35 }}
                      whileHover={{ scale: 1.04 }}
                      className="group relative flex items-center gap-3 rounded-xl 
                                 border border-white/5 
                                 bg-gradient-to-r from-white/[0.04] to-white/[0.02] 
                                 px-4 py-3 transition-all duration-300
                                 hover:border-cyan-400/40"
                    >
                      {/* Hover Glow */}
                      <div className="absolute inset-0 rounded-xl bg-cyan-500/5 opacity-0 blur-lg transition-all duration-500 group-hover:opacity-100"></div>

                      {/* Icon */}
                      <span
                        className="relative inline-flex h-9 w-9 items-center justify-center 
                                   rounded-lg border border-cyan-400/30 
                                   bg-gradient-to-br from-cyan-400/20 to-blue-500/20 
                                   text-cyan-200 transition-all duration-300 
                                   group-hover:rotate-6 group-hover:scale-110"
                      >
                        {Icon ? <Icon className="h-5 w-5" /> : null}
                      </span>

                      {/* Text */}
                      <span className="relative text-slate-300 group-hover:text-white transition-colors duration-300">
                        {item.name}
                      </span>
                    </Motion.li>
                  )
                })}
              </ul>
            </Motion.article>
          ))}
        </Motion.div>
      </div>
    </section>
  )
}

export default Skills
