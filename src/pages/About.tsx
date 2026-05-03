export default function About() {
  return (
    <div className="bg-white py-24 sm:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mx-auto max-w-2xl lg:mx-0">
          <h2 className="text-base font-semibold leading-7 text-blue-600 uppercase tracking-wide">À Propos</h2>
          <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
            Notre Histoire & Nos Engagements
          </p>
          <p className="mt-6 text-lg leading-8 text-gray-600">
            Fondé pour servir la communauté de Boudouaou et ses environs, Control Technique GACI Boudouaou El Bahri est devenu une référence en matière de contrôle technique automobile dans la région.
          </p>
        </div>

        <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-x-8 gap-y-16 lg:mx-0 lg:max-w-none lg:grid-cols-2">
          <div className="flex flex-col gap-y-10">
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">Notre Équipe</h3>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Notre équipe est composée d'inspecteurs certifiés et formés en permanence aux dernières normes et méthodes de contrôle technique. Nous investissons dans un équipement moderne pour assurer la précision de nos inspections.
              </p>
            </div>
            <div>
              <h3 className="text-2xl font-bold tracking-tight text-gray-900">Notre Mission</h3>
              <p className="mt-4 text-base leading-7 text-gray-600">
                Garantir la sécurité routière en effectuant des contrôles techniques rigoureux et objectifs sur tous les véhicules soumis à l'inspection. La sécurité de vos passagers et des autres usagers de la route est notre priorité absolue.
              </p>
            </div>
          </div>
          
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="rounded-2xl bg-gray-50 p-8 border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Sécurité</h4>
              <p className="text-sm text-gray-600">Priorité absolue pour tous nos clients.</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-8 border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Impartialité</h4>
              <p className="text-sm text-gray-600">Objectivité totale sans aucun compromis.</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-8 border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Qualité</h4>
              <p className="text-sm text-gray-600">Excellence dans chaque contrôle réalisé.</p>
            </div>
            <div className="rounded-2xl bg-gray-50 p-8 border border-gray-100">
              <h4 className="font-bold text-gray-900 mb-2">Service</h4>
              <p className="text-sm text-gray-600">Accueil chaleureux et service rapide.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
