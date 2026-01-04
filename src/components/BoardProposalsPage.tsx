import { HexSpiralBoard } from './HexSpiralBoard';

type ProposalVariant = 'minimal' | 'luxe';

function ProposalPreview({ variant }: { variant: ProposalVariant }) {
  return (
    <div className={variant === 'minimal' ? 'proposal-preview' : 'proposal-preview'}>
      <HexSpiralBoard variant={variant} className="proposal-preview__board" />
    </div>
  );
}

function ProposalCard({
  title,
  variant,
  bullets
}: {
  title: string;
  variant: ProposalVariant;
  bullets: string[];
}) {
  return (
    <div className="bg-slate-800/40 backdrop-blur-sm rounded-2xl border border-slate-700/50 shadow-xl overflow-hidden">
      <div className="p-6 border-b border-slate-700/50">
        <h3 className="text-xl tracking-wide text-amber-100/90">{title}</h3>
      </div>
      <div className="p-6">
        <div className="rounded-xl overflow-hidden border border-slate-700/50 bg-slate-950/30">
          <ProposalPreview variant={variant} />
        </div>
        <ul className="mt-5 space-y-2 text-slate-200 leading-relaxed">
          {bullets.map((b, i) => (
            <li key={i} className="flex gap-3">
              <span className="mt-2 h-1.5 w-1.5 rounded-full bg-amber-400/80 flex-shrink-0" />
              <span>{b}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function BoardProposalsPage() {
  return (
    <div className="h-full px-8 py-16 max-w-6xl mx-auto">
      <div className="mb-12 text-center">
        <h2 className="text-5xl tracking-[0.2em] mb-4 text-amber-100/90">PROPOZYCJE PLANSZY</h2>
        <div className="w-32 h-px bg-amber-400/60 mx-auto" />
        <p className="mt-6 text-slate-200/90 text-lg leading-relaxed">
          Dwie wersje tej samej planszy z zachowaniem palety: <span className="text-amber-400">amber</span> +{' '}
          <span className="text-slate-200">slate</span>. Różnią się hierarchią, czytelnością i „materiałem”.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-8">
        <ProposalCard
          title="Proposition A — Premium Minimal"
          variant="minimal"
          bullets={[
            'Uspójnione światło/cień i mniej „bevel” = bardziej nowocześnie.',
            'Wyraźniejsze etykiety START/META i delikatny guide toru (mniej liczenia).',
            'Kontrast i ostrość numerów podbite bez zmiany palety.',
            'Więcej „oddechu” wokół planszy dzięki czystej ramie i winiecie.'
          ]}
        />

        <ProposalCard
          title="Proposition B — Boardgame Luxe"
          variant="luxe"
          bullets={[
            '„Metalowa” prezencja: cieplejszy amber, głębszy slate i elegancka winieta.',
            'Mocniejsza separacja planszy od tła (premium framing).',
            'Delikatny „glow” na punktach kluczowych (START/META) bez nowych kolorów.',
            'Podkreślenie środka planszy — cel jest czytelny przy szybkim skanie wzrokiem.'
          ]}
        />
      </div>

      <style>{`
        .proposal-preview {
          width: 100%;
          aspect-ratio: 1 / 1;
        }

        .proposal-preview__board {
          width: 100%;
          height: 100%;
        }
      `}</style>
    </div>
  );
}
