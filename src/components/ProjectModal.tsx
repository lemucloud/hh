import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: ProjectItem;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-8 bg-[#141413]/75 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#F7F7F5] rounded-2xl border border-[#E4E4E0] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar inside lightbox */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 px-6 py-4 bg-[#F7F7F5]/95 backdrop-blur-sm border-b border-[#E4E4E0]">
          <div className="flex items-center gap-2 text-xs text-[#52524E] tabular-nums truncate">
            <span>{project.category}</span>
            <span aria-hidden="true">·</span>
            <span>{project.year}</span>
            <span aria-hidden="true">·</span>
            <span className="truncate">{project.client}</span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onPrev}
              aria-label="上一个项目"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E0] bg-white text-[#141413] hover:border-[#141413]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="下一个项目"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg border border-[#E4E4E0] bg-white text-[#141413] hover:border-[#141413]/40 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="关闭项目详情"
              className="w-9 h-9 inline-flex items-center justify-center rounded-lg bg-[#141413] text-white hover:bg-[#1D4ED8] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Visual showcase */}
        <div className="w-full aspect-[16/10] bg-[#ECECE8] overflow-hidden border-b border-[#E4E4E0]">
          <ProjectVisual project={project} />
        </div>

        {/* Case study narrative */}
        <div className="p-6 md:p-10 space-y-8">
          <div>
            <h2
              id="project-modal-title"
              className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#141413]"
            >
              {project.title}
            </h2>
            <p className="mt-2 text-base text-[#52524E]">{project.subtitle}</p>
            <p className="mt-3 text-xs text-[#52524E]">担任角色：{project.role}</p>
          </div>

          <div className="grid grid-cols-3 gap-6 py-6 border-y border-[#E4E4E0]">
            {project.metrics.map((metric) => (
              <div key={metric.label}>
                <p className="font-serif text-2xl md:text-3xl font-semibold text-[#141413] tabular-nums">
                  {metric.value}
                </p>
                <p className="mt-1 text-xs text-[#52524E]">{metric.label}</p>
              </div>
            ))}
          </div>

          <div className="space-y-6 text-[15px] leading-[1.8] text-[#141413]">
            <div>
              <h3 className="text-sm font-semibold text-[#141413] mb-2">项目背景</h3>
              <p className="text-[#52524E]">{project.summary}</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h3 className="text-sm font-semibold text-[#141413] mb-2">核心挑战</h3>
                <p className="text-sm leading-[1.8] text-[#52524E]">{project.challenge}</p>
              </div>
              <div>
                <h3 className="text-sm font-semibold text-[#141413] mb-2">最终结果</h3>
                <p className="text-sm leading-[1.8] text-[#52524E]">{project.outcome}</p>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#E4E4E0] flex flex-wrap items-center justify-between gap-4 text-xs text-[#52524E]">
            <div>
              <span className="text-[#141413] font-medium mr-2">使用工具与技术：</span>
              {project.stack.join(' · ')}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-[#1D4ED8] hover:underline underline-offset-4 cursor-pointer"
            >
              返回作品列表
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
