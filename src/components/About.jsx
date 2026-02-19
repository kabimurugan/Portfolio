import { motion as Motion } from 'framer-motion'
import SectionHeading from './SectionHeading'

function About() {
  return (
    <section id="about" className="section-wrapper scroll-mt-24 py-16">
      <Motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.55 }}
      >
        <SectionHeading eyebrow="About" title="About Me" />
        <div className="glass-card p-6 sm:p-8">
          <p className="leading-relaxed text-slate-300">
            Motivated MERN Stack Developer (Fresher) with hands-on experience building full-stack projects. Skilled in creating responsive user interfaces and developing backend APIs with secure authentication. Eager to contribute, learn from experienced teams, and grow as a professional developer.          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {[
              'REST APIs',
              'JWT Authentication',
              'CRUD Operations',
              'MongoDB Schema Design',
              'Secure Backend Architecture'
            ].map((item, index) => (
              <div
                key={index}
                className="px-5 py-2 rounded-full bg-gradient-to-r 
               from-cyan-500/10 to-blue-500/10
               border border-cyan-400/30 
               text-cyan-300 text-sm font-medium
               hover:from-cyan-500/20 hover:to-blue-500/20
               hover:shadow-lg hover:shadow-cyan-500/20
               transition-all duration-300"
              >
                {item}
              </div>
            ))}

          </div>
        </div>
      </Motion.div>
    </section>
  )
}

export default About

