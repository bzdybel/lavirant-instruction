import { InstructionCover } from './components/InstructionCover';
import { GeneralInfo } from './components/GeneralInfo';
import { GameSetupPage } from './components/GameSetupPage';
import { GameplayPage } from './components/GameplayPage';
import { BoardProposalsPage } from './components/BoardProposalsPage';
import { BackCover } from './components/BackCover';

export default function App() {
  const pages = [
    <InstructionCover key="cover" />,
    <GeneralInfo key="info" />,
    <GameSetupPage key="setup" />,
    <GameplayPage key="gameplay" />,
    <BoardProposalsPage key="board-proposals" />,
    <BackCover key="back" />
  ];

  return (
    <div className="bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900">
      {/* All pages displayed vertically with separators */}
      <div>
        {pages.map((page, index) => (
          <div key={index}>
            <div className="page-shell">
              <div id={`page-${index + 1}`} className="page">
                {page}
              </div>
            </div>
            {/* Separator between pages (except after last page) */}
            {index < pages.length - 1 && (
              <div className="separator" />
            )}
          </div>
        ))}
      </div>

      <style>{`
        :root {
          --design-page-width: 1240px;
          --design-page-height: 1754px;
          --print-zoom: 0.64;
        }

        .page-shell {
          width: var(--design-page-width);
          margin: 0 auto;
        }

        .page {
          width: var(--design-page-width);
          height: var(--design-page-height);
          position: relative;
          background-color: var(--color-slate-950);
          overflow: hidden;
        }

        .separator {
          height: 4px;
          background: linear-gradient(to right, transparent, var(--color-amber-500), transparent);
          margin: 0 auto;
          width: var(--design-page-width);
        }

        @media print {
          /* Print the exact on-screen layout, scaled to A4, one app-page per printed page. */
          .page-shell {
            width: 210mm;
            height: 297mm;
            margin: 0;
            overflow: hidden;
          }

          .page-shell:not(:last-child) {
            page-break-after: always;
            break-after: page;
          }

          .page {
            zoom: var(--print-zoom);
          }

          .separator {
            display: none;
          }

          body {
            margin: 0;
            padding: 0;
          }

          @page {
            size: A4;
            margin: 0;
          }
        }
      `}</style>
    </div>
  );
}