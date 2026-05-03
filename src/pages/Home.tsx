import { Link } from 'react-router-dom'
import { ShieldCheck, Clock, CheckCircle2, Star, BadgeCheck } from 'lucide-react'

export default function Home() {
  return (
    <div className="bg-white">
      {/* Hero section */}
      <div className="relative isolate overflow-hidden bg-gradient-to-b from-blue-100/20 pt-24 pb-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl lg:mx-0">
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-6xl">
              Control Technique GACI Boudouaou El Bahri
            </h1>
            <h2 className="mt-4 text-3xl font-semibold text-blue-600 sm:text-4xl">
              Votre véhicule entre de bonnes mains
            </h2>
            <p className="mt-6 text-lg leading-8 text-gray-600">
              Centre agréé de contrôle technique automobile à Boudouaou, en Algérie. 
              Nous réalisons des inspections complètes pour tous types de véhicules, 
              avec professionnalisme et rapidité.
            </p>
            <div className="mt-10 flex items-center gap-x-6">
              <Link
                to="/contact"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Prenez rendez-vous
              </Link>
              <Link to="/services" className="text-sm font-semibold leading-6 text-gray-900">
                En savoir plus sur nos services <span aria-hidden="true">→</span>
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="mx-auto mt-16 max-w-7xl px-6 sm:mt-32 lg:px-8">
        <div className="mx-auto max-w-2xl lg:text-center">
          <h2 className="text-base font-semibold leading-7 text-blue-600 uppercase tracking-wide">Pourquoi nous choisir ?</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl text-pretty">
            L'excellence du contrôle technique à Boudouaou
          </p>
        </div>
        <div className="mx-auto mt-16 max-w-2xl sm:mt-20 lg:mt-24 lg:max-w-none">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-3">
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <BadgeCheck className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                Professionnalisme
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">Des inspecteurs certifiés et un équipement de pointe pour des contrôles précis et fiables.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <Clock className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                Rapidité
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">Un service efficient pour minimiser votre temps d'attente sans compromis sur la sécurité.</p>
              </dd>
            </div>
            <div className="flex flex-col">
              <dt className="flex items-center gap-x-3 text-base font-semibold leading-7 text-gray-900">
                <ShieldCheck className="h-5 w-5 flex-none text-blue-600" aria-hidden="true" />
                Transparence
              </dt>
              <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                <p className="flex-auto">Des rapports clairs et détaillés après chaque contrôle pour une compréhension totale de l'état de votre véhicule.</p>
              </dd>
            </div>
          </dl>
        </div>
      </div>

      {/* Secondary Features Section */}
      <div className="bg-gray-50 mt-32 py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-x-8 gap-y-16 lg:grid-cols-2">
            <div>
              <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">Nos Engagements</h2>
              <p className="mt-4 text-lg text-gray-600">
                Nous mettons tout en œuvre pour vous offrir la meilleure expérience possible.
              </p>
              <dl className="mt-10 space-y-4 text-base leading-7 text-gray-600">
                <div className="relative pl-9">
                  <dt className="inline font-semibold text-gray-900">
                    <CheckCircle2 className="absolute left-1 top-1 h-5 w-5 text-blue-600" aria-hidden="true" />
                    Expérience :
                  </dt>
                  <dd className="inline pl-1">Notre équipe qualifiée possède des années d'expérience dans le contrôle technique automobile.</dd>
                </div>
                <div className="relative pl-9">
                  <dt className="inline font-semibold text-gray-900">
                    <CheckCircle2 className="absolute left-1 top-1 h-5 w-5 text-blue-600" aria-hidden="true" />
                    Accessibilité :
                  </dt>
                  <dd className="inline pl-1">Des tarifs compétitifs et un accueil personnalisé à Boudouaou.</dd>
                </div>
              </dl>
            </div>
            <div className="flex items-center justify-center">
               <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 max-w-md w-full">
                  <div className="flex items-center gap-2 mb-4">
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                    <Star className="h-5 w-5 text-yellow-400 fill-yellow-400" />
                  </div>
                  <p className="text-gray-700 italic">
                    "Service très professionnel et rapide. Je recommande vivement ce centre pour votre contrôle technique à Boudouaou."
                  </p>
                  <div className="mt-4 font-semibold text-gray-900">— Client Satisfait</div>
               </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA section */}
      <div className="relative isolate px-6 py-32 lg:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Prêt pour votre visite technique automobile ?
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-8 text-gray-600">
            Réservez votre créneau en ligne dès aujourd'hui et roulez en toute sécurité.
          </p>
          <div className="mt-10 flex items-center justify-center gap-x-6">
             <Link
                to="/contact"
                className="rounded-md bg-blue-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
              >
                Réserver mon rendez-vous
              </Link>
          </div>
        </div>
      </div>
    </div>
  )
}