import { motion as Motion } from 'framer-motion'
import SocialLinks from './SocialLinks'
import { profile, resume, socialLinks } from '../data/portfolioData'

const containerVariants = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
    },
  },
}

const itemVariants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0 },
}

function Hero() {
  return (
    <section id="home" className="section-wrapper scroll-mt-28 py-16 sm:py-20">
      <Motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.25 }}
        className="glass-card relative overflow-hidden p-8 sm:p-10"
      >
        <Motion.div
          animate={{ y: [0, -8, 0], opacity: [0.25, 0.4, 0.25] }}
          transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
          className="pointer-events-none absolute -right-12 -top-14 h-52 w-52 rounded-full bg-cyan-400/20 blur-3xl"
        />

        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Motion.p variants={itemVariants} className="font-display text-xs uppercase tracking-[0.25em] text-cyan-300/90">
              MERN Stack Developer
            </Motion.p>

            <Motion.h1
              variants={itemVariants}
              className="mt-4 max-w-3xl font-display text-4xl font-extrabold leading-tight text-white sm:text-5xl lg:text-6xl"
            >
              {profile.name}
            </Motion.h1>

            <Motion.p variants={itemVariants} className="mt-5 max-w-2xl text-base text-slate-300 sm:text-lg">
              Building secure and scalable full-stack web applications.
            </Motion.p>

            <Motion.div variants={itemVariants} className="mt-8 flex flex-wrap gap-3">
              <Motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} href="#projects" className="primary-btn">
                View Projects
              </Motion.a>
              <Motion.a whileHover={{ y: -3, scale: 1.02 }} whileTap={{ scale: 0.98 }} href="#contact" className="secondary-btn">
                Contact Me
              </Motion.a>
              <Motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={resume.href}
                target="_blank"
                rel="noreferrer"
                className="secondary-btn"
              >
                View Resume
              </Motion.a>
              {/* <Motion.a
                whileHover={{ y: -3, scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href={resume.href}
                download={resume.fileName}
                className="secondary-btn"
              >
                Download Resume
              </Motion.a> */}
            </Motion.div>

            <Motion.div variants={itemVariants} className="mt-8">
              <SocialLinks links={socialLinks} />
            </Motion.div>
          </div>

          <Motion.div
            variants={itemVariants}
            className="mx-auto w-full max-w-sm rounded-2xl border border-white/15 bg-white/5 p-3 shadow-glass"
          >
            <Motion.img
              src={profile.image}
              alt={`${profile.name} profile`}
              className="h-[22rem] w-full rounded-xl object-cover"
              whileHover={{ scale: 1.02 }}
              transition={{ duration: 0.3 }}
            />
          </Motion.div>
        </div>
      </Motion.div>
    </section>
  )
}

export default Hero
