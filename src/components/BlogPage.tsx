import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, Pencil, PenLine, Search, Trash2 } from 'lucide-react';
import { BLOG_CATEGORY_LABELS } from '../data/legalData';
import type { BlogCategory, BlogPost } from '../types/legal';
import { applySeoMeta, getBlogPostSeo, getSeoForRoute } from '../utils/seo';
import { MarkdownArticle } from './MarkdownArticle';
import { SafeImage } from './SafeImage';

interface BlogPageProps {
  posts: BlogPost[];
  localPostCount: number;
  isAuthenticated: boolean;
  syncingLocal: boolean;
  onSyncLocal: () => Promise<void>;
  onOpenEditor: (post?: BlogPost | null) => void;
  onDeletePost: (post: BlogPost) => Promise<void>;
  canManagePost: (post: BlogPost) => boolean;
}

export function BlogPage({
  posts,
  localPostCount,
  isAuthenticated,
  syncingLocal,
  onSyncLocal,
  onOpenEditor,
  onDeletePost,
  canManagePost,
}: BlogPageProps) {
  const [categoryFilter, setCategoryFilter] = useState<'all' | BlogCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  useEffect(() => {
    if (selectedPost) {
      applySeoMeta(getBlogPostSeo(selectedPost));
    } else {
      applySeoMeta(getSeoForRoute('blog', 'incorporation'));
    }
  }, [selectedPost]);

  const publishedAndManageable = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return posts.filter((post) => {
      if (post.status !== 'published' && !canManagePost(post)) return false;
      if (categoryFilter !== 'all' && post.category !== categoryFilter) return false;
      if (!q) return true;
      return (
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.authorName.toLowerCase().includes(q) ||
        post.tags.some((t) => t.toLowerCase().includes(q))
      );
    });
  }, [posts, categoryFilter, searchQuery, canManagePost]);

  const formatDate = (iso: string | null) => {
    if (!iso) return 'Bản nháp';
    try {
      return new Date(iso).toLocaleDateString('vi-VN', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
      });
    } catch {
      return iso;
    }
  };

  const handleDelete = async (post: BlogPost) => {
    setDeletingId(post.id);
    try {
      await onDeletePost(post);
      if (selectedPost?.id === post.id) setSelectedPost(null);
    } finally {
      setDeletingId(null);
    }
  };

  if (selectedPost) {
    return (
      <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => setSelectedPost(null)}
          className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#4A5568] hover:text-[#0B1628]"
        >
          <ArrowLeft className="h-4 w-4" />
          Quay lại danh sách bài viết
        </button>

        <header className="mt-6 border-b border-[#E2E4E9] pb-6">
          <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
            <span className="font-medium text-[#9A7B3E]">{BLOG_CATEGORY_LABELS[selectedPost.category]}</span>
            <span aria-hidden="true">·</span>
            <span>{formatDate(selectedPost.publishedAt || selectedPost.createdAt)}</span>
            <span aria-hidden="true">·</span>
            <span>{selectedPost.readTimeMinutes} phút đọc</span>
            {selectedPost.status === 'draft' && (
              <>
                <span aria-hidden="true">·</span>
                <span className="font-semibold text-[#B45309]">Bản nháp</span>
              </>
            )}
          </div>
          <h1 className="font-editorial mt-3 text-3xl font-bold leading-tight text-[#0B1628] sm:text-4xl">
            {selectedPost.title}
          </h1>
          <p className="mt-4 text-base leading-relaxed text-[#4A5568]">{selectedPost.excerpt}</p>
          <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
            <div className="text-sm">
              <p className="font-semibold text-[#0B1628]">{selectedPost.authorName}</p>
              <p className="text-xs text-[#64748B]">{selectedPost.authorTitle}</p>
            </div>
            {canManagePost(selectedPost) && (
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    onOpenEditor(selectedPost);
                    setSelectedPost(null);
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E2E4E9] bg-white px-3 py-1.5 text-xs font-medium text-[#0B1628] hover:bg-[#F3F1EC]"
                >
                  <Pencil className="h-3.5 w-3.5" />
                  Chỉnh sửa
                </button>
                <button
                  type="button"
                  disabled={deletingId === selectedPost.id}
                  onClick={() => handleDelete(selectedPost)}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#B91C1C]/30 bg-white px-3 py-1.5 text-xs font-medium text-[#B91C1C] hover:bg-[#B91C1C]/5"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                  Xóa
                </button>
              </div>
            )}
          </div>
        </header>

        <div className="mt-8 overflow-hidden rounded-lg border border-[#E2E4E9]">
          <SafeImage
            src={selectedPost.coverImage}
            alt={selectedPost.title}
            className="aspect-[16/9] w-full object-cover"
          />
        </div>

        <div className="mt-8">
          <MarkdownArticle content={selectedPost.content} />
        </div>

        {selectedPost.tags.length > 0 && (
          <div className="mt-10 border-t border-[#E2E4E9] pt-5 text-xs text-[#64748B]">
            <span>Từ khóa: </span>
            {selectedPost.tags.join(' · ')}
          </div>
        )}
      </article>
    );
  }

  const featuredPost = publishedAndManageable[0];
  const restPosts = publishedAndManageable.slice(1);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-5 border-b border-[#E2E4E9] pb-8 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[#9A7B3E]">Góc nhìn pháp chế &amp; Thực tiễn</p>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-[#0B1628] sm:text-5xl">
            Blog pháp lý doanh nghiệp
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4A5568]">
            Bài phân tích chuyên sâu, cập nhật chính sách mới và hướng dẫn quản trị rủi ro dành cho CEO, CFO và bộ phận pháp chế.
          </p>
        </div>

        <button
          type="button"
          onClick={() => onOpenEditor(null)}
          className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-md bg-[#0B1628] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D3557] whitespace-nowrap shrink-0"
        >
          <PenLine className="h-4 w-4" />
          Viết bài mới
        </button>
      </div>

      {localPostCount > 0 && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-md border border-[#9A7B3E]/40 bg-[#9A7B3E]/10 px-4 py-3 text-sm text-[#0B1628]">
          <p>
            Có <strong>{localPostCount} bài viết</strong> đang lưu trên trình duyệt này (chưa đồng bộ công khai).
          </p>
          <button
            type="button"
            disabled={syncingLocal}
            onClick={() => void onSyncLocal()}
            className="cursor-pointer rounded-md bg-[#0B1628] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[#1D3557] disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            {syncingLocal
              ? 'Đang đồng bộ...'
              : isAuthenticated
              ? 'Đồng bộ lên hệ thống'
              : 'Đăng nhập để đồng bộ'}
          </button>
        </div>
      )}

      {/* Filters & Search */}
      <div className="mt-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Lọc chuyên mục blog">
          <button
            type="button"
            role="tab"
            aria-selected={categoryFilter === 'all'}
            onClick={() => setCategoryFilter('all')}
            className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
              categoryFilter === 'all'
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
              aria-selected={categoryFilter === cat}
              onClick={() => setCategoryFilter(cat)}
              className={`cursor-pointer rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap ${
                categoryFilter === cat
                  ? 'bg-[#0B1628] text-white'
                  : 'bg-[#F3F1EC] text-[#4A5568] hover:text-[#0B1628]'
              }`}
            >
              {BLOG_CATEGORY_LABELS[cat]}
            </button>
          ))}
        </div>

        <div className="relative">
          <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm bài viết, tác giả..."
            aria-label="Tìm kiếm bài viết blog"
            className="w-full rounded-md border border-[#D1D5DB] bg-white py-2 pr-3 pl-9 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none sm:w-64"
          />
        </div>
      </div>

      {publishedAndManageable.length === 0 ? (
        <div className="mt-10 rounded-lg border border-[#E2E4E9] bg-white p-12 text-center">
          <p className="text-base font-medium text-[#0B1628]">Chưa có bài viết phù hợp bộ lọc hiện tại.</p>
          <button
            type="button"
            onClick={() => onOpenEditor(null)}
            className="mt-4 inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#9A7B3E] px-4 py-2 text-sm font-medium text-white hover:bg-[#87682F]"
          >
            <PenLine className="h-4 w-4" />
            Viết bài viết đầu tiên
          </button>
        </div>
      ) : (
        <div className="mt-8 space-y-10">
          {/* Featured Article */}
          {featuredPost && (
            <article className="grid items-stretch overflow-hidden rounded-lg border border-[#E2E4E9] bg-white lg:grid-cols-12">
              <div className="lg:col-span-6">
                <SafeImage
                  src={featuredPost.coverImage}
                  alt={featuredPost.title}
                  className="h-64 w-full object-cover lg:h-full"
                />
              </div>
              <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                    <span className="font-medium text-[#9A7B3E]">
                      {BLOG_CATEGORY_LABELS[featuredPost.category]}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{formatDate(featuredPost.publishedAt || featuredPost.createdAt)}</span>
                    <span aria-hidden="true">·</span>
                    <span>{featuredPost.readTimeMinutes} phút đọc</span>
                    {featuredPost.status === 'draft' && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#B45309]">Bản nháp</span>
                      </>
                    )}
                  </div>
                  <h2 className="font-editorial mt-3 text-2xl font-bold leading-snug text-[#0B1628] sm:text-3xl">
                    <button
                      type="button"
                      onClick={() => setSelectedPost(featuredPost)}
                      className="cursor-pointer text-left hover:text-[#9A7B3E]"
                    >
                      {featuredPost.title}
                    </button>
                  </h2>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5568]">{featuredPost.excerpt}</p>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-[#F3F1EC] pt-4">
                  <div className="text-xs">
                    <p className="font-semibold text-[#0B1628]">{featuredPost.authorName}</p>
                    <p className="text-[#64748B]">{featuredPost.authorTitle}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSelectedPost(featuredPost)}
                    className="cursor-pointer text-sm font-semibold text-[#0B1628] underline underline-offset-4 hover:text-[#9A7B3E]"
                  >
                    Đọc bài viết
                  </button>
                </div>
              </div>
            </article>
          )}

          {/* Secondary Article Grid */}
          {restPosts.length > 0 && (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {restPosts.map((post) => (
                <article
                  key={post.id}
                  className="flex flex-col overflow-hidden rounded-lg border border-[#E2E4E9] bg-white"
                >
                  <SafeImage
                    src={post.coverImage}
                    alt={post.title}
                    className="aspect-[4/3] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="flex flex-wrap items-center gap-1.5 text-xs text-[#64748B]">
                        <span className="font-medium text-[#9A7B3E]">
                          {BLOG_CATEGORY_LABELS[post.category]}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{post.readTimeMinutes} phút đọc</span>
                        {post.status === 'draft' && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#B45309]">Bản nháp</span>
                          </>
                        )}
                      </div>
                      <h3 className="mt-2 font-editorial text-xl font-bold leading-snug text-[#0B1628]">
                        <button
                          type="button"
                          onClick={() => setSelectedPost(post)}
                          className="cursor-pointer text-left hover:text-[#9A7B3E]"
                        >
                          {post.title}
                        </button>
                      </h3>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#4A5568]">
                        {post.excerpt}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-[#F3F1EC] pt-3 text-xs">
                      <span className="font-medium text-[#0B1628]">{post.authorName}</span>
                      <div className="flex items-center gap-3">
                        {canManagePost(post) && (
                          <button
                            type="button"
                            onClick={() => onOpenEditor(post)}
                            className="cursor-pointer text-[#64748B] hover:text-[#0B1628]"
                          >
                            Sửa
                          </button>
                        )}
                        <button
                          type="button"
                          onClick={() => setSelectedPost(post)}
                          className="cursor-pointer font-semibold text-[#0B1628] hover:text-[#9A7B3E]"
                        >
                          Đọc tiếp
                        </button>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
