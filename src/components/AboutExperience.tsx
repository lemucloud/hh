import { CAPABILITIES, EXPERIENCE } from '../data/portfolio';

export function AboutExperience() {
  return (
    <>
      <section
        id="about"
        className="py-16 md:py-24 border-t border-[#E4E4E0] bg-white scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5">
              <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#141413]">
                关于我
              </h2>
              <p className="mt-6 text-[15px] md:text-base leading-[1.8] text-[#141413]">
                我相信好的数字产品应该像一座采光良好的现代建筑——结构诚实、比例匀称，让人身处其中时几乎察觉不到设计师的刻意，却能自然地完成每一次阅读与操作。
              </p>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#52524E]">
                日常工作中，我既习惯在画板前推敲字阶、网格与微交互，也乐于在编辑器里处理无障碍语义、加载性能与真实的布局边界。工作之外，我在上海清晨散步拍建筑，偶尔写一些关于排版和软件设计的长文。
              </p>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#E4E4E0] border-y border-[#E4E4E0]">
              {CAPABILITIES.map((cap) => (
                <div
                  key={cap.index}
                  className="py-6 grid grid-cols-1 sm:grid-cols-12 gap-2 sm:gap-6 items-baseline"
                >
                  <span className="sm:col-span-2 font-mono text-sm text-[#1D4ED8] tabular-nums">
                    {cap.index}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="text-lg font-semibold text-[#141413] tracking-tight">
                      {cap.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#52524E]">
                      {cap.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="experience" className="py-16 md:py-24 border-t border-[#E4E4E0] scroll-mt-16">
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 md:mb-12">
            <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#141413]">
              工作与教育经历
            </h2>
            <p className="text-sm text-[#52524E]">
              2014 — 2026 · 持续关注设计系统与人机界面
            </p>
          </div>

          <div className="divide-y divide-[#E4E4E0] border-y border-[#E4E4E0]">
            {EXPERIENCE.map((item) => (
              <div
                key={`${item.period}-${item.company}`}
                className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-baseline"
              >
                <div className="md:col-span-3 font-mono text-sm text-[#52524E] tabular-nums">
                  {item.period}
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-base font-semibold text-[#141413]">{item.company}</h3>
                  <p className="mt-1 text-xs text-[#52524E]">
                    <span>{item.role}</span>
                    <span className="mx-1.5" aria-hidden="true">
                      ·
                    </span>
                    <span>{item.location}</span>
                  </p>
                </div>
                <p className="md:col-span-5 text-sm leading-relaxed text-[#52524E]">
                  {item.highlight}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
