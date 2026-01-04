export function GameplayPage() {
  const steps = [
    {
      number: 5,
      title: 'Poruszanie się po planszy',
      points: [
        'Jeżeli gracz zatrzymał się na polu kary lub nagrody, natychmiast wykonuje jego efekt.',
        'W jednej turze gracz może wykonać efekt karty lub nagrody tylko jeden raz, nawet jeśli wykonanie go spowoduje przejście na kolejne pole, które również wymaga wykonania efektu.',
       ]
    },
    {
      number: 6,
      title: 'Kontynuacja rozgrywki',
      points: [
        'Po tym, jak prowadzący odczyta liczbę pytań równą liczbie graczy, runda dobiega końca.',
        'Następnie gracze przechodzą do etapu dyskusji i głosowania. Przed przejściem do pytania każdy gracz musi mieć wyczyszczoną tablicę.'
      ]
    }
  ];

  return (
    <div className="h-full px-8 py-16 max-w-5xl mx-auto">
      {/* Header */}
      <div className="mb-12 text-center">
        <h2 className="text-4xl tracking-[0.15em] mb-3 text-amber-100/90">
          ROZGRYWKA
        </h2>
        <div className="w-32 h-px bg-amber-400/60 mx-auto" />
      </div>

      {/* Steps 5-6 */}
      <div className="space-y-6 mb-12">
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

      {/* Section 7 - Dyskusja i głosowanie */}
      <div className="mb-6">
        <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden hover:border-amber-500/30 transition-all">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-5 border-b border-slate-700/50">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 border-2 border-amber-400/50 flex items-center justify-center flex-shrink-0">
                <span className="text-lg text-amber-400">7</span>
              </div>
              <h3 className="text-xl text-amber-100/90">Dyskusja i głosowanie</h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-5">
            <p className="text-slate-200 leading-relaxed text-[15px] mb-4">
              W tym etapie gracze mogą swobodnie dyskutować i próbować ustalić, kto pełnił rolę kłamcy. W jej ramach głosowanie może przybiec dwa następujące scenariusze, gdzie decyduje ilość głosów na jednego z graczy z oskarżonych:
            </p>

            {/* Voting scenarios */}
            <div className="grid md:grid-cols-2 gap-4 my-6">
              {/* Scenario 1: >50% votes */}
              <div className="bg-slate-900/40 rounded-lg p-5 border border-slate-600/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-300 text-sm">Więcej niż 50%</span>
                  <div className="relative w-16 h-16">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        className="text-slate-700"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        strokeDashoffset={`${2 * Math.PI * 28 * (1 - 0.73)}`}
                        className="text-amber-400"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-amber-400 text-sm">73%</span>
                    </div>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Wytypowana osoba musi odsłonić swoją tablicę i pokazać, czy znajdowały się na niej prawidłowe podpowiedzi
                </p>
              </div>

              {/* Scenario 2: ≤50% votes */}
              <div className="bg-slate-900/40 rounded-lg p-5 border border-slate-600/30">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-slate-300 text-sm">Mniej niż 50%</span>
                  <div className="relative w-16 h-16">
                    <svg className="w-16 h-16 transform -rotate-90">
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        className="text-slate-700"
                      />
                      <circle
                        cx="32"
                        cy="32"
                        r="28"
                        stroke="currentColor"
                        strokeWidth="6"
                        fill="none"
                        strokeDasharray={`${2 * Math.PI * 28}`}
                        strokeDashoffset={`${2 * Math.PI * 28 * (1 - 0.35)}`}
                        className="text-amber-400"
                      />
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-amber-400 text-sm">35%</span>
                    </div>
                  </div>
                </div>
                <p className="text-slate-300 text-sm leading-relaxed">
                  Nikt nie odsłania swojej tablicy, jedna osoba losuje kartę kary grupowej, a następnie rozgrywka rozpoczyna się od nowa. <span className="text-amber-400">od nowa</span>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Section 8 - Konsekwencje */}
      <div className="mb-6">
        <div className="bg-slate-800/40 backdrop-blur-sm rounded-xl border border-slate-700/50 overflow-hidden hover:border-amber-500/30 transition-all">
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500/10 to-transparent p-5 border-b border-slate-700/50">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-amber-500/20 border-2 border-amber-400/50 flex items-center justify-center flex-shrink-0">
                <span className="text-lg text-amber-400">8</span>
              </div>
              <h3 className="text-xl text-amber-100/90">Konsekwencje jednomyślnego głosowania</h3>
            </div>
          </div>

          {/* Content */}
          <div className="p-5 space-y-4">
            <div>
              <p className="text-slate-200 leading-relaxed text-[15px] mb-2">
                <span className="text-amber-400 font-semibold">Jeśli graczom udało się wskazać kłamcy</span>, wtedy kłamca ma do wyboru:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">1.</span>
                  <span className="text-slate-200 text-[15px]">Wrócić na pole start</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">2.</span>
                  <span className="text-slate-200 text-[15px]">Wylosować kartę karty</span>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-slate-200 leading-relaxed text-[15px] mb-2">
                <span className="text-amber-400 font-semibold">Jeśli graczom NIE udało się wskazać kłamcy</span>, tj. {'>'}50% głosów padło na osobę neutralną wtedy:
              </p>
              <ul className="space-y-2 ml-6">
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">1.</span>
                  <span className="text-slate-200 text-[15px]">Kłamca może cofnąć wszystkich pozostałych graczy (z wyjątkiem neutralnego gracza, na którego zagłosowała większość) o wyrzuconą przez kłamcę liczbę oczek lub wylosować kartę nagrody.</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-amber-400">2.</span>
                  <span className="text-slate-200 text-[15px]">Dodatkowo pokrzywdzony gracz (ten, na którego padły głosy, pomimo iż był uczciwy) losuje kartę nagrody.</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-amber-500/10 to-transparent rounded-lg p-4 border-l-4 border-amber-400/50 mt-4">
              <p className="text-slate-200 text-[15px] leading-relaxed">
                Po każdej rundzie należy wyczyścić swoją tablicę oraz rozpocząć rozgrywkę od nowa. Gra kończy się, w momencie, kiedy pierwsza osoba dojdzie na METĘ, lub skończą się pytania. W tym wypadku rozgrywkę wygrywa osoba, która zajęła najdalsze pole.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}