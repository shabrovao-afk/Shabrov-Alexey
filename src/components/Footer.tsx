import { Github, Linkedin, Mail } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-neon-cyan to-neon-purple font-display font-bold">Shabrov</span>
            <span className="text-gray-500 text-sm">© 2024</span>
          </div>
          <div className="flex items-center gap-4">
            {[
              { icon: Mail, href: 'mailto:hello@shabrov.dev' },
              { icon: Github, href: 'https://github.com' },
              { icon: Linkedin, href: 'https://linkedin.com' },
            ].map((item, i) => (
              <a key={i} href={item.href} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-neon-cyan transition-colors">
                <item.icon className="w-5 h-5" />
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
