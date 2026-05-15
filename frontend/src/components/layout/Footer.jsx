import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Download, Facebook, Instagram, Youtube, Linkedin } from 'lucide-react'

const PRODUCTS = [
  { label: 'Doors',           to: '/products?group=Platinum&category=doors' },
  { label: 'UPVC Profiles',   to: '/products?group=Platinum&category=profile' },
  { label: 'Fencing',         to: '/products?group=Platinum&category=fencing' },
  { label: 'WPC Boards',      to: '/products?group=Regular&category=wpc' },
  { label: 'Wardrobes',       to: '/products?group=Regular&category=wardrobe' },
  { label: 'PVC Partition',   to: '/products?group=Regular&category=pvc-partition' },
  { label: 'Kitchen Cabinets',to: '/products?group=Louvers&category=kitchen-cabinet' },
  { label: 'Laminates',       to: '/products?group=Louvers&category=laminates' },
]

const QUICK = [
  { label: 'Home',      to: '/' },
  { label: 'About Us',  to: '/about' },
  { label: 'Clientele', to: '/clientele' },
  { label: 'Blog',      to: '/blog' },
  { label: 'Career',    to: '/career' },
  { label: 'Contact',   to: '/contact' },
]

export default function Footer() {
  return (
    <footer className="bg-navy text-cream/80">
      {/* CTA Band */}
      <div className="bg-gold-gradient">
        <div className="container-custom py-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <div>
            <h3 className="font-display text-navy text-xl font-bold">Ready to Transform Your Space?</h3>
            <p className="text-navy/70 text-sm mt-0.5">Get a free consultation and quote today.</p>
          </div>
          <div className="flex gap-3">
            <a href="tel:+919876543210" className="btn-navy text-sm px-5 py-2.5 gap-2">
              <Phone className="w-4 h-4" /> Call Now
            </a>
            <Link to="/contact" className="bg-navy text-gold px-5 py-2.5 rounded-lg text-sm font-semibold hover:bg-slate transition-colors">
              Get Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Main footer */}
      <div className="container-custom py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gold-gradient rounded-xl flex items-center justify-center">
                <span className="text-navy font-display font-bold text-lg">T</span>
              </div>
              <div>
                <div className="font-display font-bold text-xl text-cream leading-none">Taasa</div>
                <div className="text-xs text-gold font-medium tracking-widest uppercase">UPVC Profiles</div>
              </div>
            </Link>
            <p className="text-sm leading-relaxed text-cream/60 mb-6">
              India's trusted manufacturer of premium UPVC profiles, WPC boards, and modular interior solutions since 2005.
            </p>
            {/* Download catalog */}
            <a
              href="https://www.taasaupvcprofile.com/pdf/taasa_catalogue.pdf"
              download
              className="inline-flex items-center gap-2 px-4 py-2.5 border border-gold/40 text-gold text-sm font-medium rounded-xl hover:bg-gold/10 transition-colors group"
            >
              <Download className="w-4 h-4 group-hover:animate-bounce" />
              Download Catalog (PDF)
            </a>
            {/* Socials */}
            <div className="flex gap-3 mt-6">
              {[
                { Icon: Facebook,  href: 'https://facebook.com' },
                { Icon: Instagram, href: 'https://instagram.com' },
                { Icon: Youtube,   href: 'https://youtube.com' },
                { Icon: Linkedin,  href: 'https://linkedin.com' },
              ].map(({ Icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer"
                   className="w-9 h-9 bg-white/5 hover:bg-gold/20 hover:text-gold rounded-lg flex items-center justify-center transition-colors">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>

          {/* Products */}
          <div>
            <h4 className="font-display text-cream font-semibold text-base mb-4 pb-2 border-b border-white/10">Our Products</h4>
            <ul className="space-y-2">
              {PRODUCTS.map(p => (
                <li key={p.label}>
                  <Link to={p.to} className="text-sm text-cream/60 hover:text-gold transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 bg-gold/40 group-hover:bg-gold rounded-full transition-colors" />
                    {p.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <div>
            <h4 className="font-display text-cream font-semibold text-base mb-4 pb-2 border-b border-white/10">Quick Links</h4>
            <ul className="space-y-2">
              {QUICK.map(p => (
                <li key={p.label}>
                  <Link to={p.to} className="text-sm text-cream/60 hover:text-gold transition-colors flex items-center gap-1.5 group">
                    <span className="w-1 h-1 bg-gold/40 group-hover:bg-gold rounded-full transition-colors" />
                    {p.label}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/my-orders" className="text-sm text-cream/60 hover:text-gold transition-colors flex items-center gap-1.5 group">
                  <span className="w-1 h-1 bg-gold/40 group-hover:bg-gold rounded-full transition-colors" />
                  Track Order
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-display text-cream font-semibold text-base mb-4 pb-2 border-b border-white/10">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex gap-3 text-sm text-cream/60">
                <MapPin className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                <span>06-Bileshwar Industrial Estate, Opp. G.V.M.M., Nr. Octroi Naka,<br />Odhav, Ahmedabad - 382415.</span>
              </li>
              <li>
                <a href="tel:+91 85112 32318" className="flex gap-3 text-sm text-cream/60 hover:text-gold transition-colors group">
                  <Phone className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>+91 85112 32318</span>
                </a>
              </li>
              <li>
                <a href="mailto:info@taasaupvc.com" className="flex gap-3 text-sm text-cream/60 hover:text-gold transition-colors">
                  <Mail className="w-4 h-4 text-gold flex-shrink-0" />
                  <span>info@taasaupvcprofile.com</span>
                </a>
              </li>
            </ul>

            {/* Google Map embed */}
            <div className="mt-5 rounded-xl overflow-hidden border border-white/10">
              <iframe
                title="Taasa Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3671.9014559697!2d72.5713748!3d23.0225191!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395e848aba5bd449%3A0x4fcedd11614f6516!2sAhmedabad%2C%20Gujarat!5e0!3m2!1sen!2sin!4v1234567890"
                width="100%" height="120" style={{ border: 0 }} allowFullScreen="" loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-custom py-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-cream/40">
          <span>© {new Date().getFullYear()} Taasa UPVC Profile Solutions. All rights reserved.</span>
          <div className="flex gap-4">
            <Link to="/privacy-policy" className="hover:text-gold transition-colors">Privacy Policy</Link>
            <Link to="/terms"          className="hover:text-gold transition-colors">Terms of Use</Link>
            <Link to="/sitemap"        className="hover:text-gold transition-colors">Sitemap</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
