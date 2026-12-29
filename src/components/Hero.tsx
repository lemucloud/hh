import { ArrowRight } from 'lucide-react';
import { HERO_PORTRAIT, MARQUEE_ITEMS, PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function Hero() {
  return (
    <section id="top" className="pt-10 md:pt-16 pb-12 md:pb-16">
      <div className="max-w-6xl mx-auto px-6 md:px-10">
        {/* Split-screen hero with matched vertical height */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between py-2 lg:py-6">
            <div>
              <p className="text-sm text-[#52524E] tracking-wide mb-6">
                {PROFILE.kicker}
              </p>

              <h1 className="font-serif text-[clamp(2.35rem,4.4vw,3.85rem)] font-semibold leading-[1.16] tracking-tight text-[#141413] max-w-2xl">
                {PROFILE.headline}
              </h1>

              <p className="mt-6 text-[15px] md:text-base leading-[1.75] text-[#52524E] max-w-xl">
                {PROFILE.lead}
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#E4E4E0] flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#works"
                className="inline-flex items-center gap-2 px-6 py-3 text-sm font-medium text-white bg-[#1D4ED8] rounded-lg hover:bg-[#1E40AF] transition-colors duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F7F7F5]"
              >
                查看精选作品
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#writing"
                className="py-2 text-sm font-medium text-[#141413] border-b border-[#141413]/30 hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] rounded-sm"
              >
                阅读写作随笔
              </a>

              <span className="text-xs text-[#52524E] md:ml-auto">
                {PROFILE.availability}
              </span>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="h-full min-h-[380px] lg:min-h-[500px] rounded-2xl overflow-hidden bg-[#ECECE8] border border-[#E4E4E0]">
              <ResilientImage
                src={HERO_PORTRAIT}
                alt="林知远在上海工作室窗边的自然光肖像"
                fallbackTitle={`${PROFILE.name} · ${PROFILE.englishName}`}
                className="w-full h-full object-cover"
                objectPosition="object-top"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column key metrics strip below the hero split */}
        <div className="mt-12 md:mt-16 pt-8 pb-2 border-t border-[#E4E4E0] grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-6">
          {PROFILE.metrics.map((metric) => (
            <div key={metric.label} className="flex flex-col">
              <span className="font-serif text-3xl md:text-[2.15rem] font-semibold tracking-tight text-[#141413] tabular-nums">
                {metric.value}
              </span>
              <span className="mt-1.5 text-xs md:text-[13px] text-[#52524E]">
                {metric.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle editorial marquee divider */}
      <div
        className="mt-12 md:mt-16 border-y border-[#E4E4E0] bg-white/60 overflow-hidden py-3.5"
        aria-hidden="true"
      >
        <div className="marquee-track text-[13px] text-[#52524E] tracking-wide">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, idx) => (
              <span key={`${item}-${idx}`} className="flex items-center whitespace-nowrap">
                <span className="px-6">{item}</span>
                <span className="text-[#B8B8B2]">·</span>
              </span>
            ),
          )}
        </div>
      </div>
    </section>
  );
}
