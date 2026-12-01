import React from 'react';

interface CreatorSignatureProps {
  variant?: 'footer' | 'watermark';
}

const GITHUB_URL = 'https://github.com/CodeStrikerMayank/DesginList';

export const CreatorSignature: React.FC<CreatorSignatureProps> = ({ variant = 'footer' }) => {
  if (variant === 'watermark') {
    return (
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="StyleLab — Built & designed by Mayank"
        className="fixed bottom-3.5 right-4 z-30 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#0b0c10]/75 hover:bg-[#12141c]/95 backdrop-blur-md border border-white/10 hover:border-white/25 text-[11px] text-white/55 hover:text-white transition-all shadow-lg select-none"
      >
        <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white text-[9px] font-bold flex items-center justify-center shadow-sm">
          M
        </span>
        <span className="tracking-tight">
          by <strong className="font-semibold text-white/85">Mayank</strong>
        </span>
      </a>
    );
  }

  return (
    <div className="inline-flex flex-wrap items-center justify-center sm:justify-start gap-2.5">
      <a
        href={GITHUB_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-indigo-400/40 transition-all"
        title="View Mayank's DesignList / StyleLab repository"
      >
        <span className="w-4 h-4 rounded-full bg-gradient-to-tr from-indigo-500 to-violet-500 text-white text-[9px] font-extrabold flex items-center justify-center shadow-sm shadow-indigo-500/30">
          M
        </span>
        <span className="text-xs text-white/65 group-hover:text-white/95 transition-colors">
          Crafted by <strong className="font-semibold text-white">Mayank</strong>
        </span>
        <span className="text-white/25 hidden sm:inline">·</span>
        <span className="text-[11px] text-white/45 group-hover:text-indigo-300/80 transition-colors hidden sm:inline">
          Design Systems &amp; Living Theme Engine
        </span>
      </a>
    </div>
  );
};
