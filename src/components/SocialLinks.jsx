function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M12 2C6.48 2 2 6.59 2 12.25c0 4.52 2.87 8.35 6.84 9.7.5.1.66-.22.66-.5v-1.74c-2.78.62-3.37-1.22-3.37-1.22-.46-1.2-1.12-1.52-1.12-1.52-.92-.65.07-.64.07-.64 1.01.07 1.55 1.08 1.55 1.08.9 1.57 2.36 1.12 2.93.86.09-.67.35-1.12.64-1.38-2.22-.26-4.55-1.15-4.55-5.14 0-1.14.39-2.06 1.03-2.79-.1-.26-.45-1.31.1-2.73 0 0 .84-.27 2.75 1.06A9.23 9.23 0 0 1 12 6.9c.82 0 1.64.11 2.4.32 1.91-1.33 2.75-1.06 2.75-1.06.55 1.42.2 2.47.1 2.73.64.73 1.03 1.65 1.03 2.79 0 4-2.33 4.88-4.56 5.13.36.32.67.96.67 1.94v2.88c0 .28.16.6.67.5A10.29 10.29 0 0 0 22 12.25C22 6.59 17.52 2 12 2Z" />
    </svg>
  )
}

function LinkedinIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor" aria-hidden="true">
      <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.86 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.4v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.28 2.37 4.28 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.55V9h3.57v11.45Z" />
    </svg>
  )
}

function SocialLinks({ links }) {
  const iconMap = {
    GitHub: GithubIcon,
    LinkedIn: LinkedinIcon,
  }

  return (
    <div className="flex items-center gap-3">
      {links.map((link) => {
        const Icon = iconMap[link.name]

        return (
          <a
            key={link.name}
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="glass-card inline-flex h-10 w-10 items-center justify-center text-slate-200 transition hover:-translate-y-0.5 hover:text-cyan-300"
            aria-label={link.name}
          >
            <Icon />
          </a>
        )
      })}
    </div>
  )
}

export default SocialLinks
