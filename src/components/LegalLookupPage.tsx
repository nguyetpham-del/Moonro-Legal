import { useMemo, useState } from 'react';
import { BookOpen, ChevronDown, ChevronUp, Loader2, Search } from 'lucide-react';
import { BLOG_CATEGORY_LABELS, STATUTE_LIBRARY } from '../data/legalData';
import type { BlogCategory } from '../types/legal';

interface AiLookupCitation {
  documentNumber: string;
  title: string;
  article: string;
  keyPoint: string;
}

interface AiLookupResult {
  summary: string;
  citations: AiLookupCitation[];
  enterpriseActions: string[];
  riskNotice: string;
}

interface LegalLookupPageProps {
  onEscalateToConsult: () => void;
}

export function LegalLookupPage({ onEscalateToConsult }: LegalLookupPageProps) {
  const [filterCategory, setFilterCategory] = useState<'all' | BlogCategory>('all');
  const [localSearch, setLocalSearch] = useState('');
  const [expandedId, setExpandedId] = useState<string>(STATUTE_LIBRARY[0]?.id ?? '');

  // AI Legal Lookup state
  const [aiQuery, setAiQuery] = useState('');
  const [aiLoading, setAiLoading] = useState(false);
  const [aiError, setAiError] = useState('');
  const [aiResult, setAiResult] = useState<AiLookupResult | null>(null);

  const filteredStatutes = useMemo(() => {
    const q = localSearch.trim().toLowerCase();
    return STATUTE_LIBRARY.filter((doc) => {
      if (filterCategory !== 'all' && doc.category !== filterCategory) return false;
      if (!q) return true;
      return (
        doc.title.toLowerCase().includes(q) ||
        doc.documentNumber.toLowerCase().includes(q) ||
        doc.summary.toLowerCase().includes(q) ||
        doc.keyArticles.some((a) => a.content.toLowerCase().includes(q) || a.article.toLowerCase().includes(q))
      );
    });
  }, [filterCategory, localSearch]);

  const handleAiLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = aiQuery.trim();
    if (cleaned.length < 3) {
      setAiError('Vui lòng nhập tối thiểu 3 ký tự để tra cứu chuyên sâu.');
      return;
    }

    setAiLoading(true);
    setAiError('');
    setAiResult(null);

    try {
      const response = await fetch('/api/legal/lookup', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          query: cleaned,
          category: filterCategory === 'all' ? 'Tất cả' : BLOG_CATEGORY_LABELS[filterCategory],
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setAiError(data?.error || 'Không thể thực hiện tra cứu lúc này.');
        return;
      }
      setAiResult(data.result);
    } catch {
      setAiError('Lỗi kết nối máy chủ tra cứu. Vui lòng thử lại sau.');
    } finally {
      setAiLoading(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="max-w-3xl">
        <p className="text-sm font-medium text-[#9A7B3E]">Hệ thống văn bản &amp; Tra cứu AI</p>
        <h1 className="font-editorial mt-2 text-3xl font-bold text-[#0B1628] sm:text-5xl">
          Tra cứu pháp luật doanh nghiệp Việt Nam
        </h1>
        <p className="mt-4 text-base leading-relaxed text-[#4A5568]">
          Tìm nhanh điều khoản cốt lõi trong kho văn bản chuẩn hóa hoặc đặt câu hỏi tình huống để nhận phân tích trích dẫn căn cứ pháp lý tức thì.
        </p>
      </div>

      {/* Live AI Legal Lookup Card */}
      <section className="mt-10 rounded-lg border border-[#E2E4E9] bg-[#0B1628] p-6 text-white sm:p-8">
        <h2 className="font-editorial text-2xl font-bold text-white">Tra cứu tình huống pháp lý trực tuyến</h2>
        <p className="mt-1.5 text-sm text-[#CBD2D9]">
          Nhập câu hỏi (ví dụ: &ldquo;Trần phạt vi phạm hợp đồng thương mại&rdquo; hoặc &ldquo;Thời hạn góp vốn công ty TNHH&rdquo;). Phiên tra cứu không lưu nội dung nhạy cảm.
        </p>
        <form onSubmit={handleAiLookup} className="mt-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
            <input
              type="text"
              value={aiQuery}
              onChange={(e) => setAiQuery(e.target.value)}
              placeholder="Nhập từ khóa hoặc tình huống pháp lý cần tra cứu..."
              aria-label="Câu hỏi tra cứu pháp luật trực tuyến"
              className="w-full rounded-md bg-white py-3 pr-4 pl-10 text-sm text-[#0B1628] placeholder:text-[#64748B] focus:outline-none focus:ring-2 focus:ring-[#B5944E]"
            />
          </div>
          <button
            type="submit"
            disabled={aiLoading}
            className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#9A7B3E] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#87682F] disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {aiLoading && <Loader2 className="h-4 w-4 animate-spin" />}
            {aiLoading ? 'Đang tra cứu...' : 'Phân tích căn cứ'}
          </button>
        </form>

        <div className="mt-4 flex flex-wrap gap-2 text-xs text-[#CBD2D9]">
          <span>Gợi ý:</span>
          {[
            'Thời hạn góp đủ vốn công ty cổ phần',
            'Điều kiện đơn phương chấm dứt hợp đồng lao động',
            'Hồ sơ chuyển dữ liệu cá nhân ra nước ngoài NĐ 13',
          ].map((sample) => (
            <button
              key={sample}
              type="button"
              onClick={() => setAiQuery(sample)}
              className="cursor-pointer underline decoration-white/30 underline-offset-4 hover:text-white"
            >
              {sample}
            </button>
          ))}
        </div>

        {aiError && (
          <p role="alert" className="mt-5 rounded-md border border-[#F59E0B]/40 bg-[#F59E0B]/10 px-4 py-3 text-sm text-[#FDE68A]">
            {aiError}
          </p>
        )}

        {aiResult && (
          <div className="mt-6 space-y-5 rounded-lg bg-white p-6 text-[#0B1628]">
            <div>
              <p className="text-xs font-medium text-[#9A7B3E]">Tóm tắt kết quả phân tích</p>
              <p className="mt-1 text-sm leading-relaxed text-[#2D3748]">{aiResult.summary}</p>
            </div>

            {aiResult.citations?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-[#0B1628]">Văn bản &amp; Điều khoản viện dẫn</p>
                <div className="mt-2.5 divide-y divide-[#E2E4E9] rounded-md border border-[#E2E4E9]">
                  {aiResult.citations.map((cit, idx) => (
                    <div key={idx} className="p-3.5 text-sm">
                      <p className="font-semibold text-[#0B1628]">
                        <span className="font-mono text-[#9A7B3E]">{cit.documentNumber}</span>
                        <span className="mx-2 text-[#CBD2D9]">·</span>
                        <span>{cit.title}</span>
                        <span className="mx-2 text-[#CBD2D9]">·</span>
                        <span>{cit.article}</span>
                      </p>
                      <p className="mt-1 text-[#4A5568]">{cit.keyPoint}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {aiResult.enterpriseActions?.length > 0 && (
              <div>
                <p className="text-xs font-semibold text-[#0B1628]">Khuyến nghị hành động cho doanh nghiệp</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm text-[#2D3748]">
                  {aiResult.enterpriseActions.map((act, idx) => (
                    <li key={idx}>{act}</li>
                  ))}
                </ul>
              </div>
            )}

            <div className="flex flex-col gap-3 border-t border-[#E2E4E9] pt-4 text-xs text-[#64748B] sm:flex-row sm:items-center sm:justify-between">
              <p>{aiResult.riskNotice}</p>
              <button
                type="button"
                onClick={onEscalateToConsult}
                className="cursor-pointer font-medium text-[#0B1628] underline underline-offset-4 hover:text-[#9A7B3E] whitespace-nowrap shrink-0"
              >
                Trao đổi với luật sư 24/7
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Curated Statute Corpus */}
      <section className="mt-12">
        <div className="flex flex-col gap-4 border-b border-[#E2E4E9] pb-5 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <h2 className="font-editorial text-2xl font-bold text-[#0B1628]">
              Kho văn bản pháp luật doanh nghiệp trọng yếu
            </h2>
            <p className="mt-1 text-sm text-[#4A5568]">
              {filteredStatutes.length} văn bản phù hợp
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
              <input
                type="search"
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                placeholder="Lọc theo số hiệu, tên luật..."
                aria-label="Lọc kho văn bản luật"
                className="w-full rounded-md border border-[#D1D5DB] bg-white py-2 pr-3 pl-9 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none sm:w-64"
              />
            </div>
          </div>
        </div>

        {/* Category Filter Tabs (Interactive controls) */}
        <div className="mt-5 flex flex-wrap gap-1.5" role="tablist" aria-label="Lọc lĩnh vực pháp luật">
          <button
            type="button"
            role="tab"
            aria-selected={filterCategory === 'all'}
            onClick={() => setFilterCategory('all')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              filterCategory === 'all'
                ? 'bg-[#0B1628] text-white'
                : 'bg-[#F3F1EC] text-[#4A5568] hover:text-[#0B1628]'
            }`}
          >
            Tất cả
          </button>
          {(Object.keys(BLOG_CATEGORY_LABELS) as BlogCategory[]).map((cat) => (
            <button
              key={cat}
              type="button"
              role="tab"
              aria-selected={filterCategory === cat}
              onClick={() => setFilterCategory(cat)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                filterCategory === cat
                  ? 'bg-[#0B1628] text-white'
                  : 'bg-[#F3F1EC] text-[#4A5568] hover:text-[#0B1628]'
              }`}
            >
              {BLOG_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {filteredStatutes.length === 0 ? (
            <div className="rounded-lg border border-[#E2E4E9] bg-white p-10 text-center">
              <BookOpen className="mx-auto h-7 w-7 text-[#9A7B3E]" />
              <p className="mt-3 text-sm font-medium text-[#0B1628]">
                Không tìm thấy văn bản khớp từ khóa &ldquo;{localSearch}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => {
                  setLocalSearch('');
                  setFilterCategory('all');
                }}
                className="mt-3 cursor-pointer text-sm font-medium text-[#9A7B3E] underline underline-offset-4"
              >
                Xóa bộ lọc
              </button>
            </div>
          ) : (
            filteredStatutes.map((doc) => {
              const expanded = expandedId === doc.id;
              return (
                <article key={doc.id} className="rounded-lg border border-[#E2E4E9] bg-white">
                  <button
                    type="button"
                    onClick={() => setExpandedId(expanded ? '' : doc.id)}
                    aria-expanded={expanded}
                    className="flex w-full cursor-pointer items-start justify-between gap-4 p-5 text-left"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                        <span className="font-mono font-medium text-[#9A7B3E]">{doc.documentNumber}</span>
                        <span aria-hidden="true">·</span>
                        <span>{BLOG_CATEGORY_LABELS[doc.category]}</span>
                        <span aria-hidden="true">·</span>
                        <span>Hiệu lực: {doc.effectiveDate}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-medium text-[#0F766E]">{doc.status}</span>
                      </div>
                      <h3 className="mt-1.5 text-lg font-semibold text-[#0B1628]">{doc.title}</h3>
                      <p className="mt-1 text-sm text-[#4A5568]">{doc.summary}</p>
                    </div>
                    {expanded ? (
                      <ChevronUp className="mt-1 h-5 w-5 shrink-0 text-[#4A5568]" />
                    ) : (
                      <ChevronDown className="mt-1 h-5 w-5 shrink-0 text-[#4A5568]" />
                    )}
                  </button>

                  {expanded && (
                    <div className="grid gap-6 border-t border-[#E2E4E9] bg-[#FAF9F6] p-5 md:grid-cols-12">
                      <div className="space-y-3 md:col-span-7">
                        <p className="text-xs font-semibold text-[#0B1628]">Điều khoản trọng tâm</p>
                        <div className="space-y-2.5">
                          {doc.keyArticles.map((ka) => (
                            <div key={ka.article} className="rounded-md border border-[#E2E4E9] bg-white p-3.5 text-sm">
                              <p className="font-semibold text-[#0B1628]">{ka.article}</p>
                              <p className="mt-1 leading-relaxed text-[#4A5568]">{ka.content}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                      <div className="md:col-span-5">
                        <p className="text-xs font-semibold text-[#0B1628]">Danh mục kiểm tra tuân thủ</p>
                        <ul className="mt-2.5 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[#2D3748]">
                          {doc.enterpriseChecklist.map((item, idx) => (
                            <li key={idx}>{item}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </article>
              );
            })
          )}
        </div>
      </section>
    </div>
  );
}
