function Footer() {
  return (
    <footer className="border-t border-white/10 py-8">
      <div className="section-wrapper flex flex-col items-center justify-between gap-3 text-sm text-slate-400 sm:flex-row">
        <p>Copyright {new Date().getFullYear()} Kabilan. All rights reserved.</p>
        <p>Built with ❤️</p>
      </div>
    </footer>
  )
}

export default Footer
