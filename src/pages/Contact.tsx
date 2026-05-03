import { Mail, Phone, MapPin, Clock } from 'lucide-react'
import { useState } from 'react'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const formData = new FormData(form)

    try {
      const response = await fetch('https://formspree.io/f/mvzlzyew', {
        method: 'POST',
        body: formData,
        headers: { 'Accept': 'application/json' }
      })

      if (response.ok) {
        setSubmitted(true)
        form.reset()
      } else {
        alert("Une erreur s'est produite. Veuillez appeler directement le centre.")
      }
    } catch {
      alert("Une erreur s'est produite. Veuillez appeler directement le centre.")
    }
  }

  return (
    <div className="relative isolate bg-white px-6 py-24 sm:py-32 lg:px-8">
      <div className="mx-auto max-w-xl lg:max-w-4xl">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900">Contactez Control Technique GACI Boudouaou El Bahri</h2>
        <p className="mt-2 text-lg leading-8 text-gray-600">
          Planifiez votre prochain contrôle technique ou posez-nous vos questions.
        </p>

        {submitted ? (
          <div className="mt-16 bg-green-50 border border-green-200 rounded-2xl p-8 text-center">
            <div className="text-4xl mb-4">✅</div>
            <h3 className="text-xl font-bold text-green-800 mb-2">Demande envoyée avec succès !</h3>
            <p className="text-green-700">Nous vous contacterons très bientôt.</p>
            <button
              onClick={() => setSubmitted(false)}
              className="mt-6 text-sm text-green-600 underline hover:text-green-800"
            >
              Envoyer une autre demande
            </button>
          </div>
        ) : (
          <div className="mt-16 flex flex-col gap-16 sm:gap-y-20 lg:flex-row">
            <div className="lg:flex-auto">
              <form onSubmit={handleSubmit} className="space-y-6 bg-gray-50 p-8 rounded-2xl border border-gray-100">
                <input type="text" name="_gotcha" style={{ display: 'none' }} />

                <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="block text-sm font-semibold leading-6 text-gray-900">
                      Nom Complet
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="text"
                        name="name"
                        id="name"
                        required
                        autoComplete="name"
                        className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold leading-6 text-gray-900">
                      Téléphone
                    </label>
                    <div className="mt-2.5">
                      <input
                        type="tel"
                        name="phone"
                        id="phone"
                        required
                        autoComplete="tel"
                        className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold leading-6 text-gray-900">
                    Email
                  </label>
                  <div className="mt-2.5">
                    <input
                      type="email"
                      name="email"
                      id="email"
                      required
                      autoComplete="email"
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-x-8 gap-y-6 sm:grid-cols-2">
                  <div>
                    <label htmlFor="vehicle" className="block text-sm font-semibold leading-6 text-gray-900">
                      Type de véhicule
                    </label>
                    <div className="mt-2.5">
                      <select
                        id="vehicle"
                        name="vehicle"
                        className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      >
                        <option>Tourisme</option>
                        <option>Utilitaire</option>
                        <option>GPL</option>
                        <option>Camion</option>
                        <option>Autre</option>
                      </select>
                    </div>
                  </div>
                  <div>
                    <label htmlFor="service" className="block text-sm font-semibold leading-6 text-gray-900">
                      Type de contrôle
                    </label>
                    <div className="mt-2.5">
                      <select
                        id="service"
                        name="service"
                        className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      >
                        <option>Périodique</option>
                        <option>Conformité</option>
                        <option>Antipollution</option>
                        <option>Volontaire</option>
                      </select>
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-semibold leading-6 text-gray-900">
                    Message (optionnel)
                  </label>
                  <div className="mt-2.5">
                    <textarea
                      name="message"
                      id="message"
                      rows={4}
                      className="block w-full rounded-md border-0 px-3.5 py-2 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:text-sm sm:leading-6"
                      defaultValue={''}
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="block w-full rounded-md bg-blue-600 px-3.5 py-2.5 text-center text-sm font-semibold text-white shadow-sm hover:bg-blue-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
                >
                  Envoyer ma demande
                </button>

                <p className="text-xs text-gray-500 text-center">
                  Ou contactez-nous directement par email: GACICT56@gmail.com
                </p>
              </form>
            </div>

            <div className="lg:w-80 lg:flex-none">
              <div className="space-y-8">
                <div className="flex gap-x-4">
                  <MapPin className="h-7 w-6 text-blue-600" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Adresse</h3>
                    <p className="mt-1 text-sm text-gray-600">QC63+H5F Boudouaou El Bahri, Wilaya de Boumerdes, Algérie</p>
                  </div>
                </div>
                <div className="flex gap-x-4">
                  <Phone className="h-7 w-6 text-blue-600" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Téléphone</h3>
                    <p className="mt-1 text-sm text-gray-600">+213 771 11 34 75</p>
                  </div>
                </div>
                <div className="flex gap-x-4">
                  <Mail className="h-7 w-6 text-blue-600" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Email</h3>
                    <p className="mt-1 text-sm text-gray-600">GACICT56@gmail.com</p>
                  </div>
                </div>
                <div className="flex gap-x-4">
                  <Clock className="h-7 w-6 text-blue-600" aria-hidden="true" />
                  <div>
                    <h3 className="text-sm font-semibold text-gray-900">Horaires</h3>
                    <dl className="mt-1 space-y-1 text-sm text-gray-600">
                      <div className="flex justify-between gap-4">
                        <dt>Lundi–Jeudi</dt>
                        <dd>07:30 – 16:30</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Vendredi</dt>
                        <dd className="text-red-500">Fermé</dd>
                      </div>
                      <div className="flex justify-between gap-4">
                        <dt>Samedi–Dimanche</dt>
                        <dd>07:30 – 16:30</dd>
                      </div>
                    </dl>
                  </div>
                </div>
              </div>

              {/* Mini Map */}
              <div className="mt-8 rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                <a
                  href="https://www.google.com/maps/search/?api=1&query=QC63%2BH5+Boudouaou+El+Bahri%2C+Alg%C3%A9rie"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <div className="h-48 bg-gray-100 relative">
                    <iframe
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3234.6789!2d3.4003528!3d36.761452!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x128e43a9be2e88fd%3A0x4cdcaffa2c2c854f!2sBoudouaou%20El%20Bahri!5e0!3m2!1sfr!2sdz!4v1700000000000!5m2!1sfr!2sdz"
                      width="100%"
                      height="100%"
                      style={{ border: 0, position: 'absolute', top: 0, left: 0 }}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      title="Localisation"
                    />
                  </div>
                  <div className="bg-blue-50 px-4 py-2 text-center text-sm text-blue-600 font-medium hover:bg-blue-100 transition-colors">
                    Voir sur Google Maps →
                  </div>
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}