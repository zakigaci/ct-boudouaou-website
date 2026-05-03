import { Link } from 'react-router-dom'
import { MapPin, Phone, Mail } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-gray-900" aria-labelledby="footer-heading">
      <h2 id="footer-heading" className="sr-only">
        Footer
      </h2>
      <div className="mx-auto max-w-7xl px-6 pb-8 pt-16 sm:pt-24 lg:px-8 lg:pt-32">
        <div className="xl:grid xl:grid-cols-3 xl:gap-8">
          <div className="space-y-8">
            <span className="text-2xl font-bold text-blue-500 flex items-center gap-3">
              <img src="/logo.png" alt="GACI Boudouaou" className="h-8 w-auto rounded bg-white p-0.5" />
              GACI Boudouaou
            </span>
            <p className="text-sm leading-6 text-gray-300 max-w-xs">
              Votre centre de confiance pour le contrôle technique automobile à Boudouaou. 
              Sécurité, expertise et rapidité pour tous vos véhicules.
            </p>
          </div>
          <div className="mt-16 grid grid-cols-2 gap-8 xl:col-span-2 xl:mt-0">
            <div className="md:grid md:grid-cols-2 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Navigation</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link to="/" className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">Accueil</Link>
                  </li>
                  <li>
                    <Link to="/services" className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">Services</Link>
                  </li>
                  <li>
                    <Link to="/about" className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">À Propos</Link>
                  </li>
                  <li>
                    <Link to="/contact" className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">Contact</Link>
                  </li>
                </ul>
              </div>
              <div className="mt-10 md:mt-0">
                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Légal</h3>
                <ul role="list" className="mt-6 space-y-4">
                  <li>
                    <Link to="#" className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">Mentions Légales</Link>
                  </li>
                  <li>
                    <Link to="#" className="text-sm leading-6 text-gray-400 hover:text-white transition-colors">Confidentialité</Link>
                  </li>
                </ul>
              </div>
            </div>
            <div className="md:grid md:grid-cols-1 md:gap-8">
              <div>
                <h3 className="text-sm font-semibold leading-6 text-white uppercase tracking-wider">Contact</h3>
                <ul role="list" className="mt-6 space-y-4 text-sm leading-6 text-gray-400">
                  <li className="flex gap-x-3">
                    <MapPin className="h-5 w-5 text-blue-500 flex-none" />
                    <span>QC63+H5F Boudouaou El Bahri, Wilaya de Boumerdes, Algérie</span>
                  </li>
                  <li className="flex gap-x-3">
                    <Phone className="h-5 w-5 text-blue-500 flex-none" />
                    <a href="tel:+213771113475" className="hover:text-white">+213 771 11 34 75</a>
                  </li>
                  <li className="flex gap-x-3">
                    <Mail className="h-5 w-5 text-blue-500 flex-none" />
                    <a href="mailto:GACICT56@gmail.com" className="hover:text-white">GACICT56@gmail.com</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-16 border-t border-white/10 pt-8 sm:mt-20 lg:mt-24 text-center">
          <p className="text-xs leading-5 text-gray-400">&copy; 2026 Control Technique GACI Boudouaou El Bahri. Tous droits réservés.</p>
        </div>
      </div>
    </footer>
  )
}
