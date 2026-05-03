import { CheckCircle2, MapPin, Phone, ArrowRight } from 'lucide-react'

const serviceTypes = [
  {
    name: 'Contrôle Technique Périodique',
    description: 'Obligatoire pour tous les véhicules de plus de 4 ans. Inspection complète des systèmes de freinage, éclairage, suspension, direction, carrosserie et pollution.',
    features: ['Durée : environ 45 minutes', 'Conformité réglementaire', 'Certificat officiel'],
  },
  {
    name: 'Véhicules Utilitaires',
    description: 'Camionnettes et fourgons jusqu\'à 3,5 tonnes. Vérification de la conformité et de la sécurité en exploitation commerciale.',
    features: ['Vérification utilitaire', 'Sécurité accrue', 'Usage commercial'],
  },
  {
    name: 'Contrôle Antipollution',
    description: 'Mesure des émissions polluantes pour tous types de moteurs. Respect des normes environnementales en vigueur en Algérie.',
    features: ['Mesure d\'opacité', 'Normes écologiques', 'Essence et Diesel'],
  },
  {
    name: 'Contrôle Technique GPL',
    description: 'Inspection spécifique pour les véhicules équipés de systèmes GPL pour garantir une sécurité maximale.',
    features: ['Sécurité gaz', 'Étanchéité circuit', 'Conformité installation'],
  }
]

const steps = [
  { id: 1, name: 'Venez directement', description: 'Sans rendez-vous ! Présentez votre véhicule avec carte grise et pièce d\'identité.' },
  { id: 2, name: 'Accueil et contrôle', description: 'Notre équipe enregistre votre véhicule et effectue l\'inspection complète (~45 min).' },
  { id: 3, name: 'Rapport immédiat', description: 'Recevez votre rapport détaillé immédiatement après le contrôle.' },
  { id: 4, name: 'Certificat', description: 'En cas de conformité, recevez votre certificat officiel sur place.' },
]

export default function Services() {
  return (
    <div className="bg-white">
      {/* Hero */}
      <div className="bg-gradient-to-b from-blue-50 to-white py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 text-center">
          <h1 className="text-4xl font-bold text-gray-900">Nos Services</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-2xl mx-auto">
            Une expertise complète pour votre sécurité — contrôles pour tous types de véhicules à Boudouaou.
          </p>
        </div>
      </div>

      {/* Service Cards */}
      <div className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <dl className="grid max-w-xl grid-cols-1 gap-x-8 gap-y-16 lg:max-w-none lg:grid-cols-2">
            {serviceTypes.map((service) => (
              <div key={service.name} className="flex flex-col rounded-2xl border border-gray-200 p-8 shadow-sm hover:shadow-md transition-all">
                <dt className="text-xl font-bold leading-7 text-gray-900">{service.name}</dt>
                <dd className="mt-4 flex flex-auto flex-col text-base leading-7 text-gray-600">
                  <p className="flex-auto">{service.description}</p>
                  <ul role="list" className="mt-8 space-y-3">
                    {service.features.map((feature) => (
                      <li key={feature} className="flex gap-x-3">
                        <CheckCircle2 className="h-6 w-5 flex-none text-blue-600" aria-hidden="true" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Walk-in Banner */}
      <div className="bg-green-50 border border-green-200 mx-auto max-w-7xl px-6 lg:px-8 rounded-2xl py-8 mb-16">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <span className="text-4xl">🚗</span>
            <div>
              <h3 className="text-lg font-bold text-green-800">Venez sans rendez-vous !</h3>
              <p className="text-green-700">Les visites sans rendez-vous sont acceptées. Présentez-vous directement pendant nos horaires d'ouverture.</p>
            </div>
          </div>
          <a
            href="tel:+213771113475"
            className="flex items-center gap-2 bg-green-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-green-700 transition-colors"
          >
            <Phone className="h-5 w-5" />
            Appeler maintenant
          </a>
        </div>
      </div>

      {/* Process Section */}
      <div className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-16">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Déroulement du Contrôle
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Votre visite en 4 étapes simples — simple et rapide.
            </p>
          </div>

          <div className="mx-auto grid max-w-2xl grid-cols-1 gap-8 lg:max-w-none lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.id} className="relative bg-white p-6 rounded-xl shadow-sm border border-gray-100">
                <div className="text-blue-600 font-bold text-4xl mb-4">0{step.id}</div>
                <h3 className="font-bold text-gray-900 mb-2">{step.name}</h3>
                <p className="text-sm text-gray-600">{step.description}</p>
              </div>
            ))}
          </div>

          <div className="mt-12 text-center">
            <p className="text-gray-600">
              <strong>Horaires:</strong> Lun–Jeu & Sam–Dim: 07:30 – 16:30 | <span className="text-red-600">Vendredi: Fermé</span>
            </p>
          </div>
        </div>
      </div>

      {/* Map Section */}
      <div className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Nous Trouver
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Visitez notre centre à Boudouaou El Bahri
            </p>
          </div>

          <div className="rounded-2xl overflow-hidden border border-gray-200 shadow-sm">
            <a
              href="https://www.google.com/maps/search/?api=1&query=QC63%2BH5+Boudouaou+El+Bahri%2C+Alg%C3%A9rie"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <div className="relative h-80 bg-gray-100">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.6789!2d3.4003528!3d36.761452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e43a9be2e88fd%3A0x4cdcaffa2c2c854f!2sBoudouaou%20El%20Bahri!5e0!3m2!1sfr!2sdz!4v1700000000000!5m2!1sfr!2sdz"
                  width="100%"
                  height="100%"
                  style={{ border: 0, position: 'absolute', top: 0, left: 0, width: '100%', height: '100%' }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation Control Technique GACI Boudouaou El Bahri"
                />
                {/* Overlay for clickable indication */}
                <div className="absolute bottom-4 left-4 bg-white/95 backdrop-blur-sm px-4 py-3 rounded-lg shadow-lg flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-blue-600" />
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">Voir sur Google Maps</p>
                    <p className="text-xs text-gray-500">QC63+H5F Boudouaou El Bahri</p>
                  </div>
                  <ArrowRight className="h-4 w-4 text-gray-400 ml-2" />
                </div>
              </div>
            </a>
          </div>

          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="https://www.google.com/maps/search/?api=1&query=QC63%2BH5F+Boudouaou+El+Bahri+Algeria"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-blue-600 hover:text-blue-700 font-semibold"
            >
              <MapPin className="h-5 w-5" />
              Ouvrir dans Google Maps
            </a>
            <a
              href="tel:+213771113475"
              className="flex items-center gap-2 text-green-600 hover:text-green-700 font-semibold"
            >
              <Phone className="h-5 w-5" />
              +213 771 11 34 75
            </a>
          </div>
        </div>
      </div>

      {/* Gallery Section */}
      <div className="py-16 sm:py-24 bg-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl lg:text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Notre Centre
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Installations professionnelles pour tous vos contrôles techniques
            </p>
          </div>

          {/* Simple illustrative icons - clean car/inspection themed */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-4">🚗</div>
              <p className="text-sm font-medium text-gray-700">Inspection Véhicules</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-4">🔧</div>
              <p className="text-sm font-medium text-gray-700">Équipement Professionnel</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-4">📋</div>
              <p className="text-sm font-medium text-gray-700">Contrôles Certifiés</p>
            </div>
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
              <div className="text-5xl mb-4">🛡️</div>
              <p className="text-sm font-medium text-gray-700">Sécurité Garantie</p>
            </div>
          </div>
        </div>
      </div>

      {/* Pricing Info */}
      <div className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="rounded-3xl bg-blue-600 px-6 py-16 sm:p-16 lg:flex lg:items-center lg:justify-between">
            <div className="lg:max-w-xl">
              <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">Nos Tarifs</h2>
              <p className="mt-4 text-lg leading-8 text-blue-100">
                Les tarifs sont réglementés par les autorités algériennes. Contactez-nous directement pour obtenir un devis personnalisé selon votre type de véhicule.
              </p>
            </div>
            <div className="mt-10 flex items-center gap-x-6 lg:mt-0 lg:flex-none">
              <a href="tel:+213771113475" className="rounded-md bg-white px-3.5 py-2.5 text-sm font-semibold text-blue-600 shadow-sm hover:bg-blue-50">
                Nous appeler <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}