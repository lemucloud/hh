import { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectVisual } from './ProjectVisual';

interface WorksSectionProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function WorksSection({ onSelectProject }: WorksSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('全部');

  const filteredProjects = useMemo(() => {
    if (activeCategory === '全部') return PROJECTS;
    return PROJECTS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  return (
    <section id="works" className="py-16 md:py-24 scroll-mt-16">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Section header + interactive filter tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 md:mb-12">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#141413]">
              精选作品
            </h2>
            <p className="mt-2.5 text-[15px] text-[#52524E]">
              涵盖产品界面、多端设计系统、创意前端与个人建筑摄影。点击任意项目查看完整复盘。
            </p>
          </div>

          <div
            role="tablist"
            aria-label="筛选作品分类"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#ECECE8] rounded-xl self-start md:self-auto"
          >
            {CATEGORIES.map((category) => {
              const isActive = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category)}
                  className={`px-3.5 py-2 text-xs md:text-[13px] font-medium rounded-lg transition-all duration-200 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] ${
                    isActive
                      ? 'bg-white text-[#141413] shadow-xs'
                      : 'text-[#52524E] hover:text-[#141413]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dynamic Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, index) => {
            const isHeroTile = activeCategory === '全部' && index === 0;
            return (
              <article
                key={project.id}
                className={`group flex flex-col bg-white rounded-2xl border border-[#E4E4E0] overflow-hidden transition-colors duration-200 hover:border-[#141413]/25 ${
                  isHeroTile ? 'md:col-span-2 lg:col-span-2 lg:row-span-2' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="text-left flex flex-col h-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#1D4ED8]"
                >
                  <div
                    className={`w-full overflow-hidden bg-[#ECECE8] ${
                      isHeroTile
                        ? 'aspect-[4/3] lg:aspect-auto lg:flex-1 lg:min-h-[380px]'
                        : 'aspect-[4/3]'
                    }`}
                  >
                    <ProjectVisual project={project} />
                  </div>

                  <div className="p-6 flex flex-col flex-1 justify-between">
                    <div>
                      <div className="flex items-center gap-2 text-xs text-[#52524E] tabular-nums mb-2.5">
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                        <span aria-hidden="true">·</span>
                        <span className="truncate">{project.client}</span>
                      </div>

                      <div className="flex items-start justify-between gap-4">
                        <h3
                          className={`font-serif font-semibold text-[#141413] tracking-tight group-hover:text-[#1D4ED8] transition-colors ${
                            isHeroTile ? 'text-2xl md:text-3xl' : 'text-xl'
                          }`}
                        >
                          {project.title}
                        </h3>
                        <ArrowUpRight className="w-5 h-5 text-[#52524E] shrink-0 mt-1 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#1D4ED8]" />
                      </div>

                      <p className="mt-2 text-sm leading-relaxed text-[#52524E]">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
