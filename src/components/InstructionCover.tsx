import coverImage from 'figma:asset/2e4c1d896f473ebbce0820ca4098e71146fe2a87.png';

export function InstructionCover() {
  return (
    <div className="relative h-full flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src={coverImage}
          alt="La'Virant background"
          className="w-full h-full object-cover opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-slate-900/50 via-transparent to-slate-900/80" />
      </div>
    </div>
  );
}