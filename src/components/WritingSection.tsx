import { ArrowUpRight } from 'lucide-react';
import { ESSAYS, type EssayItem } from '../data/portfolio';

interface WritingSectionProps {
  onSelectEssay: (essay: EssayItem) => void;
}

export function WritingSection({ onSelectEssay }: WritingSectionProps) {
  return (
    <section
      id="writing"
      className="py-16 md:py-24 border-t border-[#E4E4E0] bg-white scroll-mt-16"
    >
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#141413]">
              写作随笔
            </h2>
            <p className="mt-2.5 text-[15px] text-[#52524E]">
              记录关于设计秩序、网页排版、前端工程与清晨摄影的阶段性观察。
            </p>
          </div>
          <span className="text-xs text-[#52524E] tabular-nums">
            共 {ESSAYS.length} 篇精选文章
          </span>
        </div>

        <div className="divide-y divide-[#E4E4E0] border-y border-[#E4E4E0]">
          {ESSAYS.map((essay) => (
            <button
              key={essay.id}
              type="button"
              onClick={() => onSelectEssay(essay)}
              className="group w-full text-left py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start cursor-pointer transition-colors hover:bg-[#F7F7F5]/70 px-2 -mx-2 rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <div className="md:col-span-3 flex items-center md:flex-col md:items-start gap-2 md:gap-1 text-xs text-[#52524E]">
                <span className="font-mono tabular-nums">{essay.date}</span>
                <span className="md:hidden" aria-hidden="true">
                  ·
                </span>
                <span>
                  {essay.category} · {essay.readTime}
                </span>
              </div>

              <div className="md:col-span-8">
                <h3 className="font-serif text-xl md:text-2xl font-semibold tracking-tight text-[#141413] group-hover:text-[#1D4ED8] transition-colors">
                  {essay.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#52524E] max-w-2xl">
                  {essay.excerpt}
                </p>
              </div>

              <div className="hidden md:flex md:col-span-1 justify-end pt-1">
                <ArrowUpRight className="w-5 h-5 text-[#52524E] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
