import { FaWhatsapp, FaPhone, FaMapMarkerAlt, FaHeart } from 'react-icons/fa'
import { siteConfig } from '../siteConfig'

const navLinks = [
  { href: '#servicios', label: 'Servicios' },
  { href: '#nosotros', label: 'Nosotros' },
  { href: '#resenas', label: 'Reseñas' },
  { href: '#ubicacion', label: 'Ubicación' },
  { href: '#faq', label: 'FAQ' },
]

export default function Footer() {
  return (
    <footer className="bg-[#0A0A0A] border-t border-[#C9A84C]/20 pt-16 pb-6">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src="/logo.jpg" alt="Logo" className="h-12 w-12 object-cover rounded-sm" />
              <div>
                <span className="font-heading text-base font-semibold tracking-widest text-[#C9A84C] leading-none block">
                  ELECTRÓNICA
                </span>
                <span className="font-heading text-xs tracking-[0.3em] text-[#F5F0E8]/50 leading-none block uppercase">
                  Extreme
                </span>
              </div>
            </div>
            <p className="font-body text-sm text-[#A0A0A0] font-light leading-relaxed tracking-wide max-w-xs">
              Tu destino de confianza en Panamá para reparación y venta de artículos electrónicos.
            </p>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-heading text-xs tracking-widest text-[#C9A84C] uppercase mb-5">Navegación</h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-body text-sm text-[#A0A0A0] hover:text-[#C9A84C] transition-colors tracking-wide"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-heading text-xs tracking-widest text-[#C9A84C] uppercase mb-5">Contacto</h4>
            <div className="space-y-4">
              <a
                href={`tel:${siteConfig.telefonoFormato}`}
                className="flex items-center gap-3 font-body text-sm text-[#A0A0A0] hover:text-[#C9A84C] transition-colors"
              >
                <FaPhone className="text-[#C9A84C] text-sm flex-shrink-0" />
                {siteConfig.telefono}
              </a>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 font-body text-sm text-[#A0A0A0] hover:text-[#C9A84C] transition-colors"
              >
                <FaWhatsapp className="text-[#C9A84C] text-sm flex-shrink-0" />
                WhatsApp: {siteConfig.whatsappNumero}
              </a>
              <div className="flex items-start gap-3 font-body text-sm text-[#A0A0A0]">
                <FaMapMarkerAlt className="text-[#C9A84C] text-sm flex-shrink-0 mt-0.5" />
                <span>{siteConfig.direccion}</span>
              </div>
            </div>

            <a
              href={siteConfig.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 mt-6 bg-[#C9A84C] hover:bg-[#E8C97A] text-[#0A0A0A] font-body text-xs tracking-widest uppercase px-5 py-3 transition-colors"
            >
              <FaWhatsapp />
              Escríbenos
            </a>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-[#A0A0A0]/60 tracking-wide">
            © {new Date().getFullYear()} Electrónica Extreme. Todos los derechos reservados.
          </p>
          <p className="font-body text-xs text-[#A0A0A0]/60 tracking-wide flex items-center gap-1">
            Desarrollado con <FaHeart className="text-[#C9A84C] text-xs" /> por{' '}
            <a
              href="https://axiomsais.org"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C9A84C] hover:text-[#E8C97A] transition-colors"
            >
              Axiom Software & AI Solutions
            </a>
          </p>
        </div>
      </div>
    </footer>
  )
}
