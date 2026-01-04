import { Users, Clock, UserCheck, Smartphone, CheckCircle2 } from 'lucide-react';

export function GeneralInfo() {
  const requirements = [
    {
      icon: Users,
      label: '5-8 graczy',
      description: 'Liczba graczy'
    },
    {
      icon: Clock,
      label: '~45 minut',
      description: 'Średni czas gry'
    },
    {
      icon: UserCheck,
      label: '13-122 lat',
      description: 'Wiek graczy'
    },
    {
      icon: Smartphone,
      label: 'Aplikacja',
      description: 'Lavirant'
    }
  ];

  const contents = [
    'Plansza do gry',
    '9 pionków do gry (w tym jeden zapasowy)',
    '8 tablic na odpowiedzi',
    '8 markerów z gąbką'
  ];

  return (
    <div className="h-full px-8 py-16 max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-16 text-center">
        <h2 className="text-5xl tracking-[0.2em] mb-4 text-amber-100/90">
          INFORMACJE OGÓLNE
        </h2>
        <div className="w-32 h-px bg-amber-400/60 mx-auto" />
      </div>

      {/* About the game - Card style */}
      <div className="mb-12 bg-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50 shadow-xl">
        <p className="text-slate-200 leading-relaxed text-lg">
          Gra Lavirant jest grą planszową przeznaczoną dla{' '}
          <span className="text-amber-400">5-8 graczy w wieku 13+</span>. Średni czas rozgrywki wynosi około{' '}
          <span className="text-amber-400">45 minut</span>. Celem gry jest połączenie wiedzy, dedukcji oraz umiejętności społecznych.
        </p>
        <p className="text-slate-200 leading-relaxed text-lg mt-4">
          Gracze odpowiadają na pytania, poruszają się po planszy oraz próbują zidentyfikować gracza, który w danej rundzie pełni rolę kłamcy.
        </p>
      </div>

      {/* Requirements - Modern grid */}
      <div className="mb-12">
        <h3 className="text-2xl mb-6 text-amber-400/90 tracking-wide">
          Wymagania
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {requirements.map((req, index) => {
            const Icon = req.icon;
            return (
              <div
                key={index}
                className="bg-slate-800/40 backdrop-blur-sm rounded-xl p-6 border border-slate-700/50 hover:border-amber-500/30 transition-all hover:shadow-lg hover:shadow-amber-500/10"
              >
                <div className="flex flex-col items-center text-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-slate-300">{req.label}</p>
                    <p className="text-sm text-slate-500 mt-1">{req.description}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Contents - Clean list */}
      <div className="mb-12">
        <h3 className="text-2xl mb-6 text-amber-400/90 tracking-wide">
          Zawartość
        </h3>
        <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl p-8 border border-slate-700/50">
          <div className="grid md:grid-cols-2 gap-4">
            {contents.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-3 p-3 rounded-lg hover:bg-slate-700/30 transition-colors"
              >
                <CheckCircle2 className="w-5 h-5 text-amber-400 flex-shrink-0 mt-0.5" />
                <span className="text-slate-200">{item}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Game objective */}
      <div className="bg-gradient-to-br from-amber-500/10 to-amber-600/5 backdrop-blur-sm rounded-2xl p-8 border border-amber-500/20">
        <h3 className="text-2xl mb-4 text-amber-400/90 tracking-wide">
          Cel gry
        </h3>
        <p className="text-slate-200 text-lg leading-relaxed">
          Dojść na metę, jako pierwszy
        </p>
      </div>
    </div>
  );
}
