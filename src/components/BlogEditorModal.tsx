import { useState } from 'react';
import { Bold, Heading2, Italic, List, Loader2, Quote, X } from 'lucide-react';
import { ASSETS, BLOG_CATEGORY_LABELS } from '../data/legalData';
import type { BlogCategory, BlogPost, BlogStatus } from '../types/legal';
import { estimateReadingTimeMinutes, generateVietnameseSlug, normalizeTags } from '../utils/legalLogic';
import { MarkdownArticle } from './MarkdownArticle';

interface BlogEditorModalProps {
  initialPost?: BlogPost | null;
  defaultAuthorName: string;
  isAuthenticated: boolean;
  onSignIn: () => Promise<void>;
  onClose: () => void;
  onSavePost: (payload: {
    id?: string;
    title: string;
    slug: string;
    category: BlogCategory;
    excerpt: string;
    content: string;
    coverImage: string;
    authorName: string;
    authorTitle: string;
    tags: string[];
    readTimeMinutes: number;
    status: BlogStatus;
  }) => Promise<void>;
}

const COVER_OPTIONS = [
  { label: 'Phòng họp doanh nghiệp', src: ASSETS.heroBoardroom },
  { label: 'Thẩm định hồ sơ pháp lý', src: ASSETS.healthCheckReview },
  { label: 'Chiến lược M&A', src: ASSETS.blogMaStrategy },
  { label: 'Kiến trúc quản trị', src: ASSETS.corporateGovernance },
];

export function BlogEditorModal({
  initialPost,
  defaultAuthorName,
  isAuthenticated,
  onSignIn,
  onClose,
  onSavePost,
}: BlogEditorModalProps) {
  const [title, setTitle] = useState(initialPost?.title ?? '');
  const [slug, setSlug] = useState(initialPost?.slug ?? '');
  const [slugTouched, setSlugTouched] = useState(Boolean(initialPost));
  const [category, setCategory] = useState<BlogCategory>(initialPost?.category ?? 'phap_ly_doanh_nghiep');
  const [excerpt, setExcerpt] = useState(initialPost?.excerpt ?? '');
  const [content, setContent] = useState(initialPost?.content ?? '');
  const [coverImage, setCoverImage] = useState(initialPost?.coverImage ?? COVER_OPTIONS[1].src);
  const [authorName, setAuthorName] = useState(initialPost?.authorName ?? (defaultAuthorName || 'Ban Biên tập Moonro Legal'));
  const [authorTitle, setAuthorTitle] = useState(initialPost?.authorTitle ?? 'Chuyên gia Pháp lý Doanh nghiệp');
  const [tagsRaw, setTagsRaw] = useState(initialPost?.tags?.join(', ') ?? '');
  const [mode, setMode] = useState<'write' | 'preview'>('write');
  const [error, setError] = useState('');
  const [savingStatus, setSavingStatus] = useState<BlogStatus | null>(null);

  // AI Draft assistant
  const [aiTopic, setAiTopic] = useState('');
  const [draftingAi, setDraftingAi] = useState(false);

  const handleTitleChange = (val: string) => {
    setTitle(val);
    if (!slugTouched) {
      setSlug(generateVietnameseSlug(val));
    }
  };

  const insertSnippet = (snippet: string) => {
    setContent((prev) => (prev ? `${prev}\n${snippet}` : snippet));
  };

  const handleAiDraft = async () => {
    const topicText = aiTopic.trim() || title.trim();
    if (topicText.length < 5) {
      setError('Vui lòng nhập chủ đề hoặc tiêu đề tối thiểu 5 ký tự để tạo bản nháp gợi ý.');
      return;
    }
    setError('');
    setDraftingAi(true);
    try {
      const response = await fetch('/api/legal/draft-blog', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          topic: topicText,
          categoryLabel: BLOG_CATEGORY_LABELS[category],
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setError(data?.error || 'Không thể tạo bản nháp tự động lúc này.');
        return;
      }
      if (data.draft) {
        setTitle(data.draft.title || title);
        setSlug(generateVietnameseSlug(data.draft.title || title));
        setSlugTouched(true);
        setExcerpt(data.draft.excerpt || excerpt);
        setContent(data.draft.content || content);
        if (Array.isArray(data.draft.tags)) {
          setTagsRaw(data.draft.tags.join(', '));
        }
        setMode('write');
      }
    } catch {
      setError('Không thể kết nối máy chủ hỗ trợ soạn thảo AI.');
    } finally {
      setDraftingAi(false);
    }
  };

  const handleSubmit = async (targetStatus: BlogStatus) => {
    setError('');
    const finalTitle = title.trim();
    const rawSlug = generateVietnameseSlug(slug.trim() || finalTitle);
    const finalSlug = rawSlug.length >= 3 ? rawSlug : `${rawSlug}-bai-viet`;
    const finalExcerpt = excerpt.trim();
    const finalContent = content.trim();
    const finalAuthor = authorName.trim();

    if (finalTitle.length < 5) {
      setError('Tiêu đề bài viết cần ít nhất 5 ký tự.');
      return;
    }
    if (finalExcerpt.length < 10) {
      setError('Tóm tắt ngắn (excerpt) cần ít nhất 10 ký tự.');
      return;
    }
    if (finalContent.length < 20) {
      setError('Nội dung bài viết cần ít nhất 20 ký tự.');
      return;
    }
    if (finalAuthor.length < 2) {
      setError('Vui lòng nhập tên tác giả (tối thiểu 2 ký tự).');
      return;
    }

    setSavingStatus(targetStatus);
    try {
      await onSavePost({
        id: initialPost?.id,
        title: finalTitle.slice(0, 200),
        slug: finalSlug.slice(0, 180),
        category,
        excerpt: finalExcerpt.slice(0, 500),
        content: finalContent.slice(0, 30000),
        coverImage,
        authorName: finalAuthor.slice(0, 120),
        authorTitle: authorTitle.trim().slice(0, 120),
        tags: normalizeTags(tagsRaw),
        readTimeMinutes: estimateReadingTimeMinutes(finalContent),
        status: targetStatus,
      });
      onClose();
    } catch (err) {
      console.error('Save blog error:', err);
      setError('Không thể lưu bài viết lên hệ thống. Vui lòng kiểm tra lại kết nối hoặc đăng nhập lại.');
    } finally {
      setSavingStatus(null);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="blog-editor-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1628]/70 p-4 backdrop-blur-xs"
    >
      <div className="flex max-h-[94vh] w-full max-w-5xl flex-col overflow-hidden rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 border-b border-[#E2E4E9] bg-white px-6 py-4">
          <div>
            <h2 id="blog-editor-title" className="font-editorial text-xl font-bold text-[#0B1628]">
              {initialPost ? 'Chỉnh sửa bài viết blog' : 'Viết & Đăng bài blog pháp lý'}
            </h2>
            <p className="text-xs text-[#64748B]">
              Ước tính thời gian đọc: {estimateReadingTimeMinutes(content)} phút
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng trình soạn thảo blog"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E2E4E9] text-[#4A5568] hover:bg-[#F3F1EC]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6">
          {!isAuthenticated && (
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#9A7B3E]/40 bg-[#9A7B3E]/10 px-4 py-3 text-xs text-[#0B1628]">
              <p className="leading-relaxed">
                <strong>Bạn chưa đăng nhập Google.</strong> Bài viết vẫn được lưu trên trình duyệt này (không mất khi tải lại trang), nhưng chỉ hiển thị công khai cho mọi người sau khi đăng nhập &amp; đồng bộ.
              </p>
              <button
                type="button"
                onClick={() => void onSignIn()}
                className="cursor-pointer rounded-md bg-[#0B1628] px-3 py-1.5 font-medium text-white hover:bg-[#1D3557] whitespace-nowrap shrink-0"
              >
                Đăng nhập Google
              </button>
            </div>
          )}
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Main Editor Column */}
            <div className="space-y-4 lg:col-span-8">
              <div>
                <label htmlFor="blog-title" className="block text-xs font-semibold text-[#0B1628]">
                  Tiêu đề bài viết *
                </label>
                <input
                  id="blog-title"
                  type="text"
                  value={title}
                  onChange={(e) => handleTitleChange(e.target.value)}
                  placeholder="Ví dụ: Quy định mới về đại diện theo pháp luật của doanh nghiệp"
                  className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-base font-medium text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="blog-excerpt" className="block text-xs font-semibold text-[#0B1628]">
                  Tóm tắt ngắn (hiển thị trên danh sách blog) *
                </label>
                <textarea
                  id="blog-excerpt"
                  rows={2}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Tóm gọn 1–2 câu nêu giá trị chính của bài viết..."
                  className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>

              {/* Editor Toolbar + Write/Preview Tabs */}
              <div className="rounded-lg border border-[#D1D5DB] bg-white">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E4E9] bg-[#FAF9F6] px-3 py-2">
                  <div className="flex items-center gap-1">
                    <button
                      type="button"
                      onClick={() => insertSnippet('## Đề mục mới\n')}
                      title="Thêm tiêu đề mục"
                      aria-label="Thêm tiêu đề mục"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#4A5568] hover:bg-[#E2E4E9] hover:text-[#0B1628]"
                    >
                      <Heading2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertSnippet('**Nội dung in đậm**')}
                      title="In đậm"
                      aria-label="In đậm"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#4A5568] hover:bg-[#E2E4E9] hover:text-[#0B1628]"
                    >
                      <Bold className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertSnippet('*Nội dung in nghiêng*')}
                      title="In nghiêng"
                      aria-label="In nghiêng"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#4A5568] hover:bg-[#E2E4E9] hover:text-[#0B1628]"
                    >
                      <Italic className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertSnippet('- Luận điểm pháp lý quan trọng')}
                      title="Danh sách gạch đầu dòng"
                      aria-label="Danh sách gạch đầu dòng"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#4A5568] hover:bg-[#E2E4E9] hover:text-[#0B1628]"
                    >
                      <List className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => insertSnippet('> Lưu ý pháp lý từ Moonro Legal: ')}
                      title="Trích dẫn lưu ý pháp lý"
                      aria-label="Trích dẫn lưu ý pháp lý"
                      className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded text-[#4A5568] hover:bg-[#E2E4E9] hover:text-[#0B1628]"
                    >
                      <Quote className="h-4 w-4" />
                    </button>
                  </div>

                  <div className="flex rounded-md bg-[#E2E4E9]/60 p-0.5 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => setMode('write')}
                      className={`cursor-pointer rounded px-3 py-1 transition-colors ${
                        mode === 'write' ? 'bg-white text-[#0B1628] shadow-xs' : 'text-[#4A5568]'
                      }`}
                    >
                      Soạn thảo
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode('preview')}
                      className={`cursor-pointer rounded px-3 py-1 transition-colors ${
                        mode === 'preview' ? 'bg-white text-[#0B1628] shadow-xs' : 'text-[#4A5568]'
                      }`}
                    >
                      Xem trước
                    </button>
                  </div>
                </div>

                {mode === 'write' ? (
                  <textarea
                    id="blog-content"
                    rows={13}
                    value={content}
                    onChange={(e) => setContent(e.target.value)}
                    placeholder="Viết nội dung bài blog tại đây. Hỗ trợ cú pháp ## Đề mục, **in đậm**, - gạch đầu dòng, > trích dẫn lưu ý..."
                    aria-label="Nội dung bài viết blog"
                    className="w-full resize-y px-4 py-3 text-sm leading-relaxed text-[#0B1628] focus:outline-none"
                  />
                ) : (
                  <div className="min-h-[300px] p-5">
                    {content.trim() ? (
                      <MarkdownArticle content={content} />
                    ) : (
                      <p className="text-sm italic text-[#64748B]">Chưa có nội dung để xem trước.</p>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Metadata Sidebar Column */}
            <div className="space-y-4 lg:col-span-4">
              <div className="rounded-lg border border-[#E2E4E9] bg-white p-4">
                <p className="text-xs font-semibold text-[#0B1628]">Gợi ý dàn ý &amp; bản nháp tự động</p>
                <input
                  type="text"
                  value={aiTopic}
                  onChange={(e) => setAiTopic(e.target.value)}
                  placeholder="Nhập chủ đề ngắn..."
                  aria-label="Chủ đề gợi ý bản nháp AI"
                  className="mt-2 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-xs text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
                <button
                  type="button"
                  onClick={handleAiDraft}
                  disabled={draftingAi}
                  className="mt-2 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-md border border-[#9A7B3E] px-3 py-2 text-xs font-medium text-[#87682F] hover:bg-[#9A7B3E]/10 disabled:opacity-60"
                >
                  {draftingAi && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                  {draftingAi ? 'Đang soạn nháp...' : 'Tạo bản nháp bằng AI'}
                </button>
              </div>

              <div className="space-y-3.5 rounded-lg border border-[#E2E4E9] bg-white p-4">
                <div>
                  <label htmlFor="blog-category" className="block text-xs font-semibold text-[#0B1628]">
                    Chuyên mục
                  </label>
                  <select
                    id="blog-category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as BlogCategory)}
                    className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  >
                    {(Object.keys(BLOG_CATEGORY_LABELS) as BlogCategory[]).map((cat) => (
                      <option key={cat} value={cat}>
                        {BLOG_CATEGORY_LABELS[cat]}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="blog-slug" className="block text-xs font-semibold text-[#0B1628]">
                    Đường dẫn (Slug URL)
                  </label>
                  <input
                    id="blog-slug"
                    type="text"
                    value={slug}
                    onChange={(e) => {
                      setSlugTouched(true);
                      setSlug(e.target.value);
                    }}
                    className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 font-mono text-xs text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="blog-tags" className="block text-xs font-semibold text-[#0B1628]">
                    Từ khóa (ngăn cách bởi dấu phẩy)
                  </label>
                  <input
                    id="blog-tags"
                    type="text"
                    value={tagsRaw}
                    onChange={(e) => setTagsRaw(e.target.value)}
                    placeholder="Hợp đồng, SME, Tuân thủ"
                    className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-xs text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="blog-author" className="block text-xs font-semibold text-[#0B1628]">
                    Tác giả *
                  </label>
                  <input
                    id="blog-author"
                    type="text"
                    value={authorName}
                    onChange={(e) => setAuthorName(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-xs text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="blog-author-title" className="block text-xs font-semibold text-[#0B1628]">
                    Chức danh
                  </label>
                  <input
                    id="blog-author-title"
                    type="text"
                    value={authorTitle}
                    onChange={(e) => setAuthorTitle(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-xs text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#0B1628]">Ảnh bìa bài viết</p>
                  <div className="mt-2 grid grid-cols-2 gap-2">
                    {COVER_OPTIONS.map((opt) => (
                      <button
                        key={opt.src}
                        type="button"
                        onClick={() => setCoverImage(opt.src)}
                        aria-pressed={coverImage === opt.src}
                        className={`overflow-hidden rounded border-2 cursor-pointer transition-colors ${
                          coverImage === opt.src ? 'border-[#9A7B3E]' : 'border-transparent opacity-75 hover:opacity-100'
                        }`}
                      >
                        <img
                          src={opt.src}
                          alt={opt.label}
                          referrerPolicy="no-referrer"
                          className="h-14 w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {error && (
            <p role="alert" className="mt-4 rounded-md border border-[#B91C1C]/30 bg-[#B91C1C]/5 px-4 py-2.5 text-sm text-[#B91C1C]">
              {error}
            </p>
          )}
        </div>

        {/* Footer Actions */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E4E9] bg-white px-6 py-4">
          <button
            type="button"
            onClick={onClose}
            className="cursor-pointer rounded-md border border-[#E2E4E9] px-4 py-2 text-sm font-medium text-[#4A5568] hover:bg-[#F3F1EC]"
          >
            Hủy
          </button>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              disabled={savingStatus !== null}
              onClick={() => handleSubmit('draft')}
              className="cursor-pointer rounded-md border border-[#0B1628] px-4 py-2 text-sm font-medium text-[#0B1628] hover:bg-[#F3F1EC] disabled:opacity-50"
            >
              {savingStatus === 'draft' ? 'Đang lưu...' : 'Lưu bản nháp'}
            </button>
            <button
              type="button"
              disabled={savingStatus !== null}
              onClick={() => handleSubmit('published')}
              className="cursor-pointer rounded-md bg-[#0B1628] px-5 py-2 text-sm font-medium text-white hover:bg-[#1D3557] disabled:opacity-50"
            >
              {savingStatus === 'published' ? 'Đang đăng...' : 'Đăng bài ngay'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
