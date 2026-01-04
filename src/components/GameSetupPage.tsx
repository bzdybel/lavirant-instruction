export function GameSetupPage() {
  const steps = [
    {
      number: 1,
      title: 'Przygotowanie do rozgrywki',
      points: [
        'Każdy z graczy wybiera pionek i ustawia go na polu startowym.',
        'Gracze wybierają jedną osobę, która będzie pełniła rolę prowadzącego.',
        'Prowadzący przygotowuje tablice oraz markery.',
        'Należy uruchomić aplikację Lavirant. Znajdziesz ją używając kodu QR lub w sklepie Google Play i App Store.',
        'Prowadzący odpowiada za przebieg rozgrywki, jednak NIE pełni roli sędziego.'
      ]
    },
    {
      number: 2,
      title: 'Początek rozgrywki',
      points: [
        'Na początku każdej rundy prowadzący losowo rozdaje tablice wszystkim graczom.',
        'Wszystkie tablice wyglądają identycznie z jednym wyjątkiem.',
        'Jedna tablica zawiera napis <span class="text-amber-400 font-semibold">LAVIRANT</span> oraz poprawne odpowiedzi.',
        'Pozostałe tablice zawierają losowe odpowiedzi.',
        'Gracz, który wylosuje tablicę z napisem <span class="text-amber-400 font-semibold">LAVIRANT</span>, zostaje kłamcą w danej rundzie.',
        'Odpowiedzi zapisane na tablicach są tajne – gracze NIE mogą widzieć odpowiedzi innych graczy.'
      ]
    },
    {
      number: 3,
      title: 'Rozgrywka właściwa',
      points: [
        'Runda składa się z tylu pytań, ilu jest graczy biorących udział w rozgrywce.',
        'Wszystkie pytania w rundzie zadaje prowadzący. Prowadzący losuje pytania w aplikacji i odczytuje je wraz z możliwymi odpowiedziami.',
        'Każdy gracz zapisuje wybraną odpowiedź na swojej tablicy.',
        'Po zapisaniu odpowiedzi tablica zostaje zakryta.',
        'Między pytaniami NIE prowadzi się dyskusji.',
        'Typy graczy pozostają niejawne do momentu sprawdzania wyników.'
      ]
    },
    {
      number: 4,
      title: 'Sprawdzanie wyników',
      points: [
        'Po każdym pytaniu prowadzący ujawnia poprawną odpowiedź w aplikacji.',
        'Gracze, którzy odpowiedzieli poprawnie, rzucają kostką i przesuwają się po planszy o wyrzuconą liczbę pól.',
        'Gracze, którzy odpowiedzieli błędnie, NIE wykonują ruchu.'
      ]
    }
  ];

  return (
    <div className="h-full px-8 py-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-12 text-center">
        <h2 className="text-4xl tracking-[0.15em] mb-3 text-amber-100/90">
          PRZYGOTOWANIE I ROZPOCZĘCIE GRY
        </h2>
        <div className="w-32 h-px bg-amber-400/60 mx-auto" />
      </div>

      {/* Steps */}
      <div className="space-y-6">
        {steps.map((step) => (
          <div
            key={step.number}
            className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden hover:border-amber-500/30 transition-all"
          >
            {/* Step header */}
            <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-5 border-b border-slate-700/50">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-amber-500/20 border-2 border-amber-400/50 flex items-center justify-center flex-shrink-0">
                  <span className="text-lg text-amber-400">{step.number}</span>
                </div>
                <h3 className="text-xl text-amber-100/90">{step.title}</h3>
              </div>
            </div>

            {/* Step content */}
            <div className="p-5">
              <ul className="space-y-3">
                {step.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex items-start gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-amber-400/60 flex-shrink-0 mt-2" />
                    <span
                      className="text-slate-200 leading-relaxed text-[15px]"
                      dangerouslySetInnerHTML={{ __html: point }}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
