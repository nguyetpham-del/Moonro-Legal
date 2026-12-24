import type { PageRoute, ServiceTab } from '../types/legal';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onOpenServiceTab: (tab: ServiceTab) => void;
}

export function Footer({ onNavigate, onOpenServiceTab }: FooterProps) {
  const go = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goService = (tab: ServiceTab) => {
    onOpenServiceTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer id="lien-he" className="scroll-mt-16 border-t border-[#E2E4E9] bg-[#0B1628] text-[#E2E4E9]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="font-editorial text-2xl font-bold tracking-tight text-white">Moonro Legal</p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[#CBD2D9]">
              Hãng luật chuyên sâu về pháp lý doanh nghiệp, thành lập công ty, bảo hộ sở hữu trí tuệ, khám sức khỏe pháp lý và M&amp;A tại Việt Nam. Cam kết bảo mật NDA tuyệt đối cho mọi hồ sơ khách hàng.
            </p>
            <p className="mt-4 text-xs text-[#9AA5B1]">
              moonrolegal.com · nguyetpham@moonro.vn · Hotline: 1900 6882
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-sm font-semibold text-white">Chuyên mục</p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#CBD2D9]">
              <li>
                <button type="button" onClick={() => go('health-check')} className="cursor-pointer hover:text-white">
                  Khám sức khỏe pháp lý
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goService('incorporation')} className="cursor-pointer hover:text-white">
                  Thành lập doanh nghiệp
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goService('ip-brand')} className="cursor-pointer hover:text-white">
                  Sở hữu trí tuệ &amp; Thương hiệu
                </button>
              </li>
              <li>
                <button type="button" onClick={() => goService('tax-accounting')} className="cursor-pointer hover:text-white">
                  Kế toán &amp; Báo cáo thuế
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('lookup')} className="cursor-pointer hover:text-white">
                  Tra cứu văn bản luật
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('consult')} className="cursor-pointer hover:text-white">
                  Tư vấn trực tuyến 24/7
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('blog')} className="cursor-pointer hover:text-white">
                  Blog &amp; Phân tích pháp lý
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('principles')} className="cursor-pointer hover:text-white">
                  Nguyên tắc làm việc
                </button>
              </li>
              <li>
                <button type="button" onClick={() => go('crm')} className="cursor-pointer hover:text-white">
                  Cổng quản trị CRM
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-sm font-semibold text-white">Văn phòng</p>
            <div className="mt-4 space-y-3 text-sm leading-relaxed text-[#CBD2D9]">
              <div>
                <p className="font-medium text-white">Hà Nội</p>
                <p>Tầng 12, Tòa nhà Capital Place, 29 Liễu Giai, Ba Đình</p>
              </div>
              <div>
                <p className="font-medium text-white">TP. Hồ Chí Minh</p>
                <p>Tầng 18, Tòa nhà Deutsches Haus, 33 Lê Duẩn, Quận 1</p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-[#9AA5B1] sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Công ty Luật TNHH Moonro Legal. Bảo lưu mọi quyền.</p>
          <p>Nội dung trên website phục vụ mục đích tham khảo pháp lý và không thay thế ý kiến luật sư bằng văn bản.</p>
        </div>
      </div>
    </footer>
  );
}
