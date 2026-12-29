import type { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectVisualProps {
  project: ProjectItem;
  className?: string;
}

export function ProjectVisual({ project, className = '' }: ProjectVisualProps) {
  if (project.image) {
    return (
      <ResilientImage
        src={project.image}
        alt={project.imageAlt || project.title}
        fallbackTitle={project.title}
        className={`w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] ${className}`}
      />
    );
  }

  if (project.visualType === 'grid-specimen') {
    return (
      <div
        className={`w-full h-full bg-[#141413] text-[#F7F7F5] p-8 flex flex-col justify-between relative overflow-hidden transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01] ${className}`}
      >
        <div className="grid grid-cols-6 gap-2 opacity-20">
          {Array.from({ length: 18 }).map((_, i) => (
            <div key={i} className="h-4 border border-[#F7F7F5]/60 rounded-[2px]" />
          ))}
        </div>

        <div className="mt-8">
          <p className="font-mono text-xs text-[#A3A39E] tabular-nums mb-2">
            65ch · 1.72 Line Height
          </p>
          <p className="font-serif text-2xl md:text-3xl leading-snug text-white">
            文字的节奏，
            <br />
            决定了阅读的停留。
          </p>
        </div>

        <div className="pt-6 border-t border-white/15 flex items-center justify-between text-xs text-[#A3A39E] font-mono tabular-nums">
          <span>Markdown</span>
          <span className="text-[#60A5FA]">4,800+ Stars</span>
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full bg-[#FFFFFF] text-[#141413] p-8 flex flex-col justify-between border-b border-[#E4E4E0] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.01] ${className}`}
    >
      <div className="flex items-start justify-between">
        <span className="font-serif text-6xl md:text-7xl leading-none font-semibold text-[#141413] tracking-tight">
          Aa
        </span>
        <span className="font-serif text-5xl md:text-6xl leading-none font-normal text-[#1D4ED8]">
          永
        </span>
      </div>

      <div className="space-y-2.5 my-6">
        <div className="flex items-baseline justify-between border-b border-[#E4E4E0] pb-2">
          <span className="font-serif text-xl">Cormorant Garamond</span>
          <span className="font-mono text-[11px] text-[#52524E] tabular-nums">600</span>
        </div>
        <div className="flex items-baseline justify-between border-b border-[#E4E4E0] pb-2">
          <span className="font-serif text-base">Noto Serif SC</span>
          <span className="font-mono text-[11px] text-[#52524E] tabular-nums">400</span>
        </div>
        <div className="flex items-baseline justify-between">
          <span className="font-mono text-xs text-[#52524E] tabular-nums">0123456789</span>
          <span className="font-mono text-[11px] text-[#52524E]">tabular-nums</span>
        </div>
      </div>

      <div className="flex items-center justify-between text-xs text-[#52524E]">
        <span>基线对齐预设</span>
        <span className="font-mono tabular-nums">18 Pairs</span>
      </div>
    </div>
  );
}
