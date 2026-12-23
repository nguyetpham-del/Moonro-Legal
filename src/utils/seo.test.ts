import test from 'node:test';
import assert from 'node:assert/strict';
import { getBlogPostSeo, getSeoForRoute, ROUTE_SEO, SERVICE_TAB_SEO, truncateText } from './seo.ts';
import type { BlogPost } from '../types/legal.ts';

test('all public SEO titles fit within 30-60 characters', () => {
  const entries = [
    ...Object.entries(ROUTE_SEO),
    ...Object.entries(SERVICE_TAB_SEO),
  ];
  for (const [key, meta] of entries) {
    assert.ok(
      meta.title.length >= 30 && meta.title.length <= 60,
      `Title length out of range for ${key}: "${meta.title}" (${meta.title.length})`
    );
  }
});

test('all public SEO meta descriptions fit within 120-160 characters', () => {
  const publicEntries = [
    ...Object.entries(ROUTE_SEO).filter(([key]) => key !== 'crm'),
    ...Object.entries(SERVICE_TAB_SEO),
  ];
  for (const [key, meta] of publicEntries) {
    assert.ok(
      meta.description.length >= 120 && meta.description.length <= 160,
      `Description length out of range for ${key}: "${meta.description}" (${meta.description.length})`
    );
    assert.equal(meta.robots, 'index, follow', `${key} should be indexable`);
  }
  assert.equal(ROUTE_SEO.crm.robots, 'noindex, nofollow');
});

test('getSeoForRoute resolves service tabs distinctly', () => {
  assert.equal(getSeoForRoute('services', 'incorporation').title, SERVICE_TAB_SEO.incorporation.title);
  assert.equal(getSeoForRoute('services', 'ip-brand').title, SERVICE_TAB_SEO['ip-brand'].title);
  assert.equal(getSeoForRoute('services', 'tax-accounting').title, SERVICE_TAB_SEO['tax-accounting'].title);
});

test('getBlogPostSeo clamps long titles and excerpts cleanly', () => {
  const samplePost: BlogPost = {
    id: 'test-1',
    title: 'Hướng dẫn chi tiết thủ tục đăng ký bảo hộ nhãn hiệu độc quyền tại Việt Nam cho doanh nghiệp mới thành lập năm 2026',
    slug: 'huong-dan-dang-ky-nhan-hieu',
    category: 'so_huu_tri_tue',
    excerpt:
      'Phân tích đầy đủ quy trình tra cứu khả năng bảo hộ nhãn hiệu, lựa chọn nhóm hàng hóa dịch vụ theo phân loại Nice, ước tính lệ phí nhà nước và các lưu ý quan trọng khi phản hồi thông báo thẩm định nội dung của Cục Sở hữu trí tuệ.',
    content: '',
    coverImage: '/img.jpg',
    authorUid: 'u1',
    authorName: 'Luật sư Moonro',
    authorTitle: 'Luật sư điều hành',
    tags: ['nhãn hiệu', 'SHTT'],
    readTimeMinutes: 6,
    status: 'published',
    publishedAt: '2026-12-01T00:00:00.000Z',
    createdAt: '2026-12-01T00:00:00.000Z',
    updatedAt: '2026-12-01T00:00:00.000Z',
  };

  const seo = getBlogPostSeo(samplePost);
  assert.ok(seo.title.length <= 60, `Blog title too long: ${seo.title.length}`);
  assert.ok(seo.title.endsWith(' | Moonro Legal'));
  assert.ok(seo.description.length <= 158, `Blog description too long: ${seo.description.length}`);
  assert.equal(seo.ogType, 'article');
  assert.equal(seo.robots, 'index, follow');
  assert.equal(truncateText('Ngắn gọn', 30), 'Ngắn gọn');
});
