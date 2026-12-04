import { footerLinks } from '../../data/partners'

const Footer = () => (
  <footer className="border-t border-gray-200 bg-gray-50 py-5 text-center">
    <p className="text-xs text-slate-500">
      {footerLinks.map((link, i) => (
        <span key={link.href}>
          <a
            href={link.href}
            target="_blank"
            rel="noreferrer"
            className="hover:text-primaryMeta hover:underline"
          >
            {link.label}
          </a>
          {i < footerLinks.length - 1 && <span className="mx-2">·</span>}
        </span>
      ))}
    </p>
  </footer>
)

export default Footer
