export interface WorkingPrincipleItem {
  id: string;
  order: number;
  title: string;
  content: string;
  updatedAt: string;
}

/**
 * Ngày cập nhật gần nhất của tài liệu Nguyên tắc làm việc.
 * Khi thêm ý mới vào danh sách bên dưới, bạn có thể cập nhật ngày này.
 */
export const WORKING_PRINCIPLES_LAST_UPDATED = '24/12/2026';

/**
 * File riêng lưu toàn bộ "Nguyên tắc làm việc của Moonro".
 * Sau này khi muốn bổ sung nguyên tắc mới, bạn chỉ cần thêm một mục mới
 * vào mảng MOONRO_WORKING_PRINCIPLES bên dưới.
 */
export const MOONRO_WORKING_PRINCIPLES: WorkingPrincipleItem[] = [
  {
    id: 'bao-mat-thong-tin',
    order: 1,
    title: 'Bảo mật tuyệt đối thông tin và dữ liệu khách hàng',
    content:
      'Tuyệt đối bảo mật thông tin và dữ liệu khách hàng, cam kết không chia sẻ cho bất kỳ bên thứ ba nào.',
    updatedAt: '24/12/2026',
  },
  {
    id: 'tu-van-minh-bach',
    order: 2,
    title: 'Tư vấn minh bạch, đúng quy định hiện hành',
    content:
      'Moonro Legal tư vấn minh bạch cái nào chính sách đã bỏ, đã thêm, không vẽ thêm để báo giá khách hàng.',
    updatedAt: '24/12/2026',
  },
];

export const PRINCIPLES_SHARE_SLUG = 'nguyen-tac-lam-viec';

export function getPrinciplesShareUrl(): string {
  if (typeof window === 'undefined') {
    return `https://moonrolegal.com/?muc=${PRINCIPLES_SHARE_SLUG}`;
  }
  const base = `${window.location.origin}${window.location.pathname}`;
  return `${base}?muc=${PRINCIPLES_SHARE_SLUG}`;
}
