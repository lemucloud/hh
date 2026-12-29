import { useState, type FormEvent } from 'react';
import { ArrowUp, Check, Copy, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface SavedInquiry {
  id: string;
  name: string;
  email: string;
  topic: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'lin_zhiyuan_inquiries_v1';

const SOCIAL_LINKS = [
  { label: 'GitHub', href: 'https://github.com' },
  { label: '即刻', href: 'https://okjike.com' },
  { label: 'Read.cv', href: 'https://read.cv' },
  { label: '豆瓣', href: 'https://douban.com' },
];

export function ContactFooter() {
  const [copied, setCopied] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('产品设计咨询');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<SavedInquiry | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('请完整填写姓名、联系邮箱与留言内容。');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('请输入有效的电子邮箱地址。');
      return;
    }

    setError('');
    const inquiry: SavedInquiry = {
      id: `inq_${Date.now()}`,
      name: trimmedName,
      email: trimmedEmail,
      topic,
      message: trimmedMessage,
      createdAt: new Date().toLocaleString('zh-CN', {
        year: 'numeric',
        month: '2-digit',
        day: '2-digit',
        hour: '2-digit',
        minute: '2-digit',
      }),
    };

    try {
      const existingRaw = localStorage.getItem(STORAGE_KEY);
      const existing: SavedInquiry[] = existingRaw ? JSON.parse(existingRaw) : [];
      localStorage.setItem(STORAGE_KEY, JSON.stringify([inquiry, ...existing].slice(0, 10)));
    } catch {
      // Ignore storage quota errors in restricted browsing contexts.
    }

    setSubmitted(inquiry);
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <>
      <section
        id="contact"
        className="py-16 md:py-24 border-t border-[#E4E4E0] bg-[#F7F7F5] scroll-mt-16"
      >
        <div className="max-w-6xl mx-auto px-6 md:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
            <div className="lg:col-span-5 flex flex-col justify-between">
              <div>
                <h2 className="font-serif text-3xl md:text-4xl font-semibold tracking-tight text-[#141413]">
                  期待与你交流
                </h2>
                <p className="mt-4 text-[15px] leading-[1.75] text-[#52524E]">
                  无论是产品重塑、设计系统搭建、独立项目合作，还是关于排版与摄影的随意聊聊，都欢迎发信联系。通常会在两个工作日内回复。
                </p>

                <div className="mt-8 pt-8 border-t border-[#E4E4E0] space-y-5">
                  <div>
                    <p className="text-xs text-[#52524E] mb-2">电子邮箱</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="font-mono text-sm md:text-base text-[#141413] hover:text-[#1D4ED8] transition-colors"
                      >
                        {PROFILE.email}
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#141413] bg-white border border-[#E4E4E0] rounded-lg hover:border-[#141413]/40 transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8]"
                      >
                        {copied ? (
                          <>
                            <Check className="w-3.5 h-3.5 text-[#1D4ED8]" />
                            已复制
                          </>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            复制地址
                          </>
                        )}
                      </button>
                    </div>
                  </div>

                  <div>
                    <p className="text-xs text-[#52524E] mb-1">常驻地点</p>
                    <p className="text-sm text-[#141413]">{PROFILE.location}</p>
                  </div>

                  <div>
                    <p className="text-xs text-[#52524E] mb-2">其他去处</p>
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#141413]">
                      {SOCIAL_LINKS.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border-b border-transparent hover:border-[#1D4ED8] hover:text-[#1D4ED8] transition-colors"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="bg-white border border-[#E4E4E0] rounded-2xl p-6 md:p-8">
                {submitted ? (
                  <div className="py-6 space-y-4">
                    <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-[#1D4ED8]/10 text-[#1D4ED8]">
                      <Check className="w-5 h-5" />
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#141413]">
                      留言已在本地记录
                    </h3>
                    <p className="text-sm leading-relaxed text-[#52524E]">
                      谢谢 {submitted.name}。你的咨询（{submitted.topic}）已保存于当前浏览器，
                      由于此站点为纯静态展示版本，如需实时沟通请直接发送邮件至{' '}
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="text-[#1D4ED8] underline underline-offset-4"
                      >
                        {PROFILE.email}
                      </a>
                      。
                    </p>
                    <div className="pt-4 border-t border-[#E4E4E0] text-xs text-[#52524E] font-mono tabular-nums">
                      提交时间：{submitted.createdAt}
                    </div>
                    <button
                      type="button"
                      onClick={() => setSubmitted(null)}
                      className="mt-2 inline-flex items-center justify-center px-5 py-2.5 text-sm font-medium text-[#141413] border border-[#E4E4E0] rounded-lg hover:bg-[#F7F7F5] transition-colors cursor-pointer"
                    >
                      再写一条留言
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="contact-name"
                          className="block text-xs font-medium text-[#141413] mb-2"
                        >
                          你的称呼
                        </label>
                        <input
                          id="contact-name"
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="例如：陈默"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#141413] placeholder:text-[#8A8A84] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="contact-email"
                          className="block text-xs font-medium text-[#141413] mb-2"
                        >
                          电子邮箱
                        </label>
                        <input
                          id="contact-email"
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="name@company.com"
                          className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#141413] placeholder:text-[#8A8A84] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-topic"
                        className="block text-xs font-medium text-[#141413] mb-2"
                      >
                        合作主题
                      </label>
                      <select
                        id="contact-topic"
                        value={topic}
                        onChange={(e) => setTopic(e.target.value)}
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#141413] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent"
                      >
                        <option value="产品设计咨询">产品设计咨询</option>
                        <option value="设计系统搭建">设计系统搭建</option>
                        <option value="前端项目开发">前端项目开发</option>
                        <option value="摄影与内容合作">摄影与内容合作</option>
                        <option value="随便聊聊">随便聊聊</option>
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-medium text-[#141413] mb-2"
                      >
                        留言内容
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="简要介绍你的项目背景、预期时间或想讨论的问题..."
                        className="w-full px-3.5 py-2.5 text-sm bg-[#F7F7F5] border border-[#E4E4E0] rounded-lg text-[#141413] placeholder:text-[#8A8A84] focus:outline-none focus:ring-2 focus:ring-[#1D4ED8] focus:border-transparent resize-y"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs text-[#B91C1C]">
                        {error}
                      </p>
                    )}

                    <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
                      <span className="text-xs text-[#52524E]">
                        表单提交将在当前浏览器内保存回执
                      </span>
                      <button
                        type="submit"
                        className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium text-white bg-[#141413] rounded-lg hover:bg-[#1D4ED8] transition-colors cursor-pointer whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1D4ED8] focus-visible:ring-offset-2"
                      >
                        发送留言
                        <Send className="w-4 h-4" />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#E4E4E0] bg-white py-8">
        <div className="max-w-6xl mx-auto px-6 md:px-10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#52524E]">
          <p className="tabular-nums">© 2026 {PROFILE.name} · {PROFILE.englishName}</p>

          <div className="flex items-center gap-6">
            <a href="#works" className="hover:text-[#141413] transition-colors">
              精选作品
            </a>
            <a href="#about" className="hover:text-[#141413] transition-colors">
              关于我
            </a>
            <a href="#writing" className="hover:text-[#141413] transition-colors">
              写作随笔
            </a>
            <a
              href="#top"
              className="inline-flex items-center gap-1 hover:text-[#1D4ED8] transition-colors"
            >
              回到顶部
              <ArrowUp className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
