import { X } from 'lucide-react';
import { PROFILE, type EssayItem } from '../data/portfolio';

interface EssayModalProps {
  essay: EssayItem;
  onClose: () => void;
}

export function EssayModal({ essay, onClose }: EssayModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#141413]/70 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="essay-modal-title"
      onClick={onClose}
    >
      <article
        className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-white rounded-2xl border border-[#E4E4E0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 md:px-10 py-4 bg-white/95 backdrop-blur-sm border-b border-[#E4E4E0]">
          <div className="flex items-center gap-2 text-xs text-[#52524E] tabular-nums">
            <span>{essay.category}</span>
            <span aria-hidden="true">·</span>
            <span className="font-mono">{essay.date}</span>
            <span aria-hidden="true">·</span>
            <span>{essay.readTime}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭文章"
            className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#141413] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="px-6 md:px-10 py-10">
          <h2
            id="essay-modal-title"
            className="font-serif text-2xl md:text-3xl font-semibold leading-snug tracking-tight text-[#141413]"
          >
            {essay.title}
          </h2>

          <p className="mt-4 text-sm text-[#52524E] pb-6 border-b border-[#E4E4E0]">
            文 / {PROFILE.name}
          </p>

          <div className="mt-8 space-y-6 text-[16px] leading-[1.9] text-[#272724]">
            {essay.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-12 pt-6 border-t border-[#E4E4E0] flex items-center justify-between text-xs text-[#52524E]">
            <span>感谢阅读</span>
            <button
              type="button"
              onClick={onClose}
              className="font-medium text-[#1D4ED8] hover:underline underline-offset-4 cursor-pointer"
            >
              返回随笔目录
            </button>
          </div>
        </div>
      </article>
    </div>
  );
}
