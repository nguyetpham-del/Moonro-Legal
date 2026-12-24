import type { BlogPost, PageRoute, ServiceTab } from '../types/legal';

export const SITE_BRAND = 'Moonro Legal';
export const SITE_URL = 'https://moonrolegal.com';
export const DEFAULT_OG_IMAGE = '/src/assets/images/hero_legal_boardroom_1797783899213.jpg';

export interface SeoMeta {
  title: string;
  description: string;
  keywords: string;
  robots: 'index, follow' | 'noindex, nofollow';
  ogType?: 'website' | 'article';
  ogImage?: string;
}

export const ROUTE_SEO: Record<Exclude<PageRoute, 'services'>, SeoMeta> = {
  home: {
    title: 'Moonro Legal | Pháp lý Doanh nghiệp, Thuế & SHTT',
    description:
      'Dịch vụ thành lập doanh nghiệp, đăng ký nhãn hiệu, kế toán thuế & khám sức khỏe pháp lý trọn gói. Luật sư tư vấn bảo mật 24/7 tại HN & TP.HCM.',
    keywords:
      'pháp lý doanh nghiệp, thành lập doanh nghiệp trọn gói, đăng ký nhãn hiệu, kế toán thuế, khám sức khỏe pháp lý, luật sư tư vấn 24/7',
    robots: 'index, follow',
    ogType: 'website',
  },
  'health-check': {
    title: 'Khám Sức Khỏe Pháp Lý Doanh Nghiệp | Moonro Legal',
    description:
      'Rà soát rủi ro điều lệ, hợp đồng, lao động & thuế cho SME đến tập đoàn. Báo cáo đỏ-vàng-xanh chi tiết trong 7 ngày làm việc. Đặt lịch ngay.',
    keywords:
      'khám sức khỏe pháp lý doanh nghiệp, rà soát rủi ro pháp lý, thẩm định hợp đồng, tư vấn tuân thủ doanh nghiệp',
    robots: 'index, follow',
    ogType: 'website',
  },
  lookup: {
    title: 'Tra Cứu Văn Bản Pháp Luật Doanh Nghiệp | Moonro Legal',
    description:
      'Tra cứu nhanh Luật Doanh nghiệp, Thuế, Lao động, Hợp đồng & SHTT kèm tóm tắt điều khoản trọng yếu và checklist tuân thủ mới nhất.',
    keywords:
      'tra cứu văn bản pháp luật, luật doanh nghiệp, luật thuế, bộ luật lao động, checklist tuân thủ',
    robots: 'index, follow',
    ogType: 'website',
  },
  consult: {
    title: 'Tư Vấn Luật Sư Doanh Nghiệp 24/7 | Moonro Legal',
    description:
      'Kết nối luật sư tư vấn pháp lý doanh nghiệp trực tuyến 24/7 cam kết bảo mật NDA. Phản hồi nhanh cho hợp đồng, M&A, thuế & lao động.',
    keywords:
      'tư vấn luật sư trực tuyến 24/7, luật sư doanh nghiệp, tư vấn bảo mật NDA, tư vấn M&A',
    robots: 'index, follow',
    ogType: 'website',
  },
  blog: {
    title: 'Blog Pháp Lý Doanh Nghiệp & Thuế | Moonro Legal',
    description:
      'Cập nhật phân tích chuyên sâu về quản trị công ty, M&A, thuế, lao động và sở hữu trí tuệ từ đội ngũ luật sư Moonro Legal tại Việt Nam.',
    keywords:
      'blog pháp lý doanh nghiệp, phân tích pháp luật, kiến thức thuế doanh nghiệp, sở hữu trí tuệ',
    robots: 'index, follow',
    ogType: 'website',
  },
  principles: {
    title: 'Nguyên Tắc Làm Việc Của Moonro | Moonro Legal',
    description:
      'Cam kết nguyên tắc làm việc của Moonro Legal: tuyệt đối bảo mật dữ liệu khách hàng, tư vấn minh bạch chính sách đã bỏ, đã thêm, không vẽ thêm báo giá.',
    keywords:
      'nguyên tắc làm việc moonro, bảo mật dữ liệu khách hàng, tư vấn minh bạch, moonro legal',
    robots: 'index, follow',
    ogType: 'website',
  },
  crm: {
    title: 'Cổng Quản Trị CRM Nội Bộ | Moonro Legal',
    description:
      'Cổng quản trị hồ sơ khách hàng, đơn dịch vụ, phiếu tư vấn bảo mật và quản lý xuất bản bài viết nội bộ dành cho đội ngũ Moonro Legal.',
    keywords: 'moonro legal crm',
    robots: 'noindex, nofollow',
    ogType: 'website',
  },
};

export const SERVICE_TAB_SEO: Record<ServiceTab, SeoMeta> = {
  incorporation: {
    title: 'Thành Lập Doanh Nghiệp Trọn Gói | Moonro Legal',
    description:
      'Tư vấn chọn loại hình công ty, soạn hồ sơ GPKD, khắc dấu, mở tài khoản & kê khai ban đầu nhanh chóng. Chi phí minh bạch, luật sư đồng hành.',
    keywords:
      'thành lập doanh nghiệp trọn gói, thành lập công ty TNHH, thành lập công ty cổ phần, đăng ký kinh doanh',
    robots: 'index, follow',
    ogType: 'website',
  },
  'ip-brand': {
    title: 'Đăng Ký Nhãn Hiệu & Bảo Hộ SHTT | Moonro Legal',
    description:
      'Tra cứu khả năng bảo hộ, dự toán lệ phí theo nhóm Nice và nộp đơn đăng ký nhãn hiệu, bản quyền thương hiệu chuyên sâu tại Cục SHTT.',
    keywords:
      'đăng ký nhãn hiệu, bảo hộ thương hiệu, đăng ký sở hữu trí tuệ, tra cứu nhãn hiệu Cục SHTT',
    robots: 'index, follow',
    ogType: 'website',
  },
  'tax-accounting': {
    title: 'Dịch Vụ Kế Toán & Báo Cáo Thuế | Moonro Legal',
    description:
      'Kế toán thuế trọn gói, kê khai GTGT, TNDN, TNCN & quyết toán năm đúng hạn cho doanh nghiệp. Báo phí minh bạch, tối ưu chi phí hợp lệ.',
    keywords:
      'dịch vụ kế toán thuế trọn gói, báo cáo thuế hàng quý, quyết toán thuế doanh nghiệp, đại lý thuế',
    robots: 'index, follow',
    ogType: 'website',
  },
};

export function getSeoForRoute(route: PageRoute, serviceTab: ServiceTab): SeoMeta {
  if (route === 'services') {
    return SERVICE_TAB_SEO[serviceTab];
  }
  return ROUTE_SEO[route];
}

export function truncateText(text: string, maxLen: number): string {
  const clean = text.replace(/\s+/g, ' ').trim();
  if (clean.length <= maxLen) return clean;
  const sliced = clean.slice(0, maxLen - 1);
  const lastSpace = sliced.lastIndexOf(' ');
  const base = lastSpace > Math.floor(maxLen * 0.6) ? sliced.slice(0, lastSpace) : sliced;
  return `${base.replace(/[,.;:–—-]+$/g, '')}…`;
}

export function getBlogPostSeo(post: BlogPost): SeoMeta {
  const suffix = ` | ${SITE_BRAND}`;
  const maxTitleBase = 60 - suffix.length;
  const titleBase = truncateText(post.title, maxTitleBase);
  const rawDesc = post.excerpt || post.title;
  return {
    title: `${titleBase}${suffix}`,
    description: truncateText(rawDesc, 158),
    keywords: post.tags.join(', ') || 'pháp lý doanh nghiệp, moonro legal',
    robots: post.status === 'published' ? 'index, follow' : 'noindex, nofollow',
    ogType: 'article',
    ogImage: post.coverImage || DEFAULT_OG_IMAGE,
  };
}

function upsertMeta(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(href: string): void {
  let link = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function applySeoMeta(meta: SeoMeta): void {
  if (typeof document === 'undefined') return;

  const canonicalUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : `${SITE_URL}/`;
  const imagePath = meta.ogImage || DEFAULT_OG_IMAGE;
  const resolvedImage =
    typeof window !== 'undefined' && imagePath.startsWith('/')
      ? `${window.location.origin}${imagePath}`
      : imagePath;

  document.title = meta.title;
  upsertMeta('name', 'description', meta.description);
  upsertMeta('name', 'keywords', meta.keywords);
  upsertMeta('name', 'robots', meta.robots);

  upsertMeta('property', 'og:type', meta.ogType || 'website');
  upsertMeta('property', 'og:site_name', SITE_BRAND);
  upsertMeta('property', 'og:title', meta.title);
  upsertMeta('property', 'og:description', meta.description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', resolvedImage);

  upsertMeta('name', 'twitter:card', 'summary_large_image');
  upsertMeta('name', 'twitter:title', meta.title);
  upsertMeta('name', 'twitter:description', meta.description);
  upsertMeta('name', 'twitter:image', resolvedImage);

  upsertCanonical(canonicalUrl);
}
