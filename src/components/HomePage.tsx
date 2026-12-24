import { ArrowRight, Check, Lock, PenLine, ShieldCheck } from 'lucide-react';
import { ASSETS, BLOG_CATEGORY_LABELS, HEALTH_CHECK_PACKAGES, PRACTICE_AREAS } from '../data/legalData';
import type { BlogPost, HealthCheckPackage, PageRoute, RiskLevel, ServiceTab } from '../types/legal';
import { formatVnd } from '../utils/legalLogic';
import { HealthCheckWidget } from './HealthCheckWidget';
import { SafeImage } from './SafeImage';

interface HomePageProps {
  onNavigate: (route: PageRoute) => void;
  onOpenServiceTab: (tab: ServiceTab) => void;
  onSelectPackage: (pkg: HealthCheckPackage) => void;
  onSaveLead: (payload: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    packageInterest: string;
    riskScore: number;
    riskLevel: RiskLevel;
  }) => Promise<void>;
  latestPosts: BlogPost[];
  onOpenBlogEditor: () => void;
}

export function HomePage({
  onNavigate,
  onOpenServiceTab,
  onSelectPackage,
  onSaveLead,
  latestPosts,
  onOpenBlogEditor,
}: HomePageProps) {
  const go = (route: PageRoute) => {
    onNavigate(route);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div>
      {/* Hero Split Section */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-10 sm:px-6 lg:px-8 lg:pt-11 lg:pb-12">
        <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-medium text-[#9A7B3E]">
              Moonro Legal · Pháp Lý Doanh Nghiệp Toàn Diện
            </p>
            <h1 className="font-editorial mt-4 text-[clamp(2.25rem,4.2vw,3.75rem)] font-bold leading-[1.12] tracking-tight text-[#0B1628]">
              Pháp Lý Doanh Nghiệp Toàn Diện cho Doanh Nghiệp Tăng Trưởng
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4A5568]">
              Từ tư vấn thành lập doanh nghiệp, kế toán báo cáo thuế, kế toán trọn gói, bảo hiểm xã hội, đến khám sức khỏe pháp lý doanh nghiệp. Tất cả được đồng bộ trên một nền tảng xuyên suốt và thống nhất toàn diện.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => go('health-check')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B1628] px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D3557] whitespace-nowrap"
              >
                Khám sức khỏe pháp lý ngay
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => go('principles')}
                className="inline-flex cursor-pointer items-center gap-2 border-b border-[#0B1628] py-1.5 text-sm font-medium text-[#0B1628] transition-colors hover:border-[#9A7B3E] hover:text-[#9A7B3E] whitespace-nowrap"
              >
                <ShieldCheck className="h-4 w-4" />
                Nguyên tắc làm việc
              </button>
            </div>

            <div className="mt-7 flex items-start gap-2.5 border-t border-[#E2E4E9] pt-5">
              <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
              <div className="max-w-xl text-xs leading-relaxed text-[#2D3748] sm:text-sm">
                <p>
                  <strong className="font-semibold text-[#0B1628]">Nguyên tắc làm việc của Moonro:</strong>{' '}
                  Tuyệt đối bảo mật thông tin và dữ liệu khách hàng, cam kết không chia sẻ cho bất kỳ bên thứ ba nào. Moonro Legal tư vấn minh bạch cái nào chính sách đã bỏ, đã thêm, không vẽ thêm để báo giá khách hàng.
                </p>
                <button
                  type="button"
                  onClick={() => go('principles')}
                  className="mt-1.5 inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#9A7B3E] underline-offset-4 hover:text-[#0B1628] hover:underline"
                >
                  Xem riêng trang Nguyên tắc làm việc để chia sẻ
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-lg border border-[#E2E4E9] bg-[#0B1628]">
              <SafeImage
                src={ASSETS.heroBoardroom}
                alt="Phòng họp điều hành pháp lý doanh nghiệp tại Moonro Legal"
                className="h-72 w-full object-cover sm:h-96 lg:h-full"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column Outcome Strip directly below hero split */}
        <div className="mt-9 grid grid-cols-2 gap-6 border-y border-[#E2E4E9] py-6 lg:grid-cols-4">
          <div>
            <p className="font-editorial text-3xl font-bold tracking-tight text-[#0B1628] tabular-nums">420+</p>
            <p className="mt-1 text-xs leading-snug text-[#4A5568]">Doanh nghiệp khám sức khỏe pháp lý định kỳ</p>
          </div>
          <div>
            <p className="font-editorial text-3xl font-bold tracking-tight text-[#0B1628] tabular-nums">24/7</p>
            <p className="mt-1 text-xs leading-snug text-[#4A5568]">Kênh tư vấn bảo mật NDA trực tuyến</p>
          </div>
          <div>
            <p className="font-editorial text-3xl font-bold tracking-tight text-[#0B1628] tabular-nums">&lt; 2 giờ</p>
            <p className="mt-1 text-xs leading-snug text-[#4A5568]">Thời gian phản hồi yêu cầu khẩn cấp từ Luật sư</p>
          </div>
          <div>
            <p className="font-editorial text-3xl font-bold tracking-tight text-[#0B1628] tabular-nums">3.800 tỷ</p>
            <p className="mt-1 text-xs leading-snug text-[#4A5568]">Giá trị thương vụ M&amp;A đã thẩm định (VND)</p>
          </div>
        </div>
      </section>

      {/* Spotlight: Corporate Legal Health Check Packages */}
      <section className="border-b border-[#E2E4E9] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-medium text-[#9A7B3E]">Dịch vụ trọng tâm</p>
              <h2 className="font-editorial mt-2 text-3xl font-bold text-[#0B1628] sm:text-4xl">
                Gói khám sức khỏe pháp lý doanh nghiệp
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#4A5568]">
                Phát hiện sớm lỗ hổng điều lệ, hợp đồng, lao động, thuế và dữ liệu cá nhân trước khi rủi ro trở thành tranh chấp hoặc xử phạt.
              </p>
            </div>
            <button
              type="button"
              onClick={() => go('health-check')}
              className="cursor-pointer text-sm font-semibold text-[#0B1628] underline underline-offset-4 hover:text-[#9A7B3E] whitespace-nowrap shrink-0"
            >
              Xem bảng so sánh chi tiết
            </button>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {HEALTH_CHECK_PACKAGES.map((pkg) => (
              <article
                key={pkg.id}
                className={`flex flex-col justify-between rounded-lg border p-6 sm:p-7 ${
                  pkg.highlighted
                    ? 'border-[#0B1628] bg-[#0B1628] text-white'
                    : 'border-[#E2E4E9] bg-[#FAF9F6] text-[#0B1628]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className={pkg.highlighted ? 'text-[#B5944E]' : 'text-[#9A7B3E]'}>
                      {pkg.auditScope}
                    </span>
                    {pkg.badgeLabel && (
                      <span className="font-semibold text-[#B5944E]">{pkg.badgeLabel}</span>
                    )}
                  </div>
                  <h3 className="font-editorial mt-3 text-2xl font-bold">{pkg.name}</h3>
                  <p className={`mt-1.5 text-sm ${pkg.highlighted ? 'text-[#CBD2D9]' : 'text-[#4A5568]'}`}>
                    {pkg.audience}
                  </p>

                  <div className="mt-6 border-y py-4 border-current/15">
                    <p className="font-mono text-2xl font-bold tabular-nums sm:text-3xl">
                      {formatVnd(pkg.priceVnd)}
                    </p>
                    <p className={`mt-1 text-xs ${pkg.highlighted ? 'text-[#CBD2D9]' : 'text-[#64748B]'}`}>
                      {pkg.billingCycle} · Hoàn tất trong {pkg.turnaround}
                    </p>
                  </div>

                  <ul className="mt-5 space-y-3 text-sm leading-snug">
                    {pkg.deliverables.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <Check
                          className={`mt-0.5 h-4 w-4 shrink-0 ${
                            pkg.highlighted ? 'text-[#B5944E]' : 'text-[#9A7B3E]'
                          }`}
                        />
                        <span className={pkg.highlighted ? 'text-[#E2E8F0]' : 'text-[#2D3748]'}>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  onClick={() => onSelectPackage(pkg)}
                  className={`mt-8 w-full cursor-pointer rounded-md px-4 py-3 text-sm font-medium transition-colors ${
                    pkg.highlighted
                      ? 'bg-[#9A7B3E] text-white hover:bg-[#B5944E]'
                      : 'bg-[#0B1628] text-white hover:bg-[#1D3557]'
                  }`}
                >
                  Đăng ký &amp; Thanh toán trực tuyến
                </button>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Dedicated Services: Business Incorporation, IP / Brand Protection & Tax Accounting */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm font-medium text-[#9A7B3E]">Hệ sinh thái doanh nghiệp</p>
            <h2 className="font-editorial mt-1.5 text-3xl font-bold text-[#0B1628]">
              Thành lập, Sở hữu trí tuệ &amp; Kế toán thuế
            </h2>
          </div>
          <p className="max-w-md text-sm text-[#4A5568]">
            Đồng bộ pháp nhân, bảo hộ thương hiệu và tuân thủ báo cáo thuế trên một nền tảng CRM duy nhất.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          <article className="flex flex-col overflow-hidden rounded-lg border border-[#E2E4E9] bg-white">
            <SafeImage
              src={ASSETS.incorporationDesk}
              alt="Dịch vụ thành lập doanh nghiệp TNHH, Cổ phần và FDI"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-medium text-[#9A7B3E]">Từ 3.500.000 ₫ · 03–05 ngày làm việc</p>
                <h3 className="font-editorial mt-2 text-xl font-bold text-[#0B1628]">
                  Thành lập doanh nghiệp trọn gói
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                  Chọn loại hình (TNHH, Cổ phần, FDI), soạn điều lệ, đăng ký ERC/IRC, khắc dấu và thuế ban đầu.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F3F1EC] pt-4">
                <span className="text-xs text-[#64748B]">Gợi ý loại hình</span>
                <button
                  type="button"
                  onClick={() => {
                    onOpenServiceTab('incorporation');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0B1628] hover:text-[#9A7B3E] whitespace-nowrap"
                >
                  Xem gói thành lập
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-lg border border-[#E2E4E9] bg-white">
            <SafeImage
              src={ASSETS.ipBrandStudio}
              alt="Dịch vụ đăng ký sở hữu trí tuệ và bảo hộ nhãn hiệu thương hiệu"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-medium text-[#9A7B3E]">Từ 4.200.000 ₫ · Bảo hộ 10 năm</p>
                <h3 className="font-editorial mt-2 text-xl font-bold text-[#0B1628]">
                  Sở hữu trí tuệ &amp; Thương hiệu
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                  Tra cứu Cục SHTT, phân nhóm Nice, đăng ký nhãn hiệu, quyền tác giả logo/phần mềm và kiểu dáng.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F3F1EC] pt-4">
                <span className="text-xs text-[#64748B]">Dự toán nhóm Nice</span>
                <button
                  type="button"
                  onClick={() => {
                    onOpenServiceTab('ip-brand');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0B1628] hover:text-[#9A7B3E] whitespace-nowrap"
                >
                  Xem gói SHTT
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>

          <article className="flex flex-col overflow-hidden rounded-lg border border-[#E2E4E9] bg-white">
            <SafeImage
              src={ASSETS.taxAccountingDesk}
              alt="Dịch vụ kế toán thuế và báo cáo tài chính doanh nghiệp"
              className="aspect-[16/10] w-full object-cover"
            />
            <div className="flex flex-1 flex-col justify-between p-6">
              <div>
                <p className="text-xs font-medium text-[#9A7B3E]">Từ 1.500.000 ₫ / quý · Đúng hạn</p>
                <h3 className="font-editorial mt-2 text-xl font-bold text-[#0B1628]">
                  Kế toán &amp; Báo cáo thuế
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">
                  Kê khai GTGT, TNCN, tạm tính TNDN, soát xét hóa đơn, BCTC năm và đồng hành giải trình thanh tra.
                </p>
              </div>
              <div className="mt-6 flex items-center justify-between border-t border-[#F3F1EC] pt-4">
                <span className="text-xs text-[#64748B]">Lịch hạn &amp; Dự toán</span>
                <button
                  type="button"
                  onClick={() => {
                    onOpenServiceTab('tax-accounting');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-[#0B1628] hover:text-[#9A7B3E] whitespace-nowrap"
                >
                  Xem gói thuế
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </article>
        </div>
      </section>

      {/* Interactive Diagnostic Tool Section */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <HealthCheckWidget onSelectPackage={onSelectPackage} onSaveLead={onSaveLead} />
      </section>

      {/* Core Corporate Legal Practice Areas (Asymmetric Grid) */}
      <section className="border-y border-[#E2E4E9] bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-medium text-[#9A7B3E]">Chuyên môn cốt lõi</p>
              <h2 className="font-editorial mt-2 text-3xl font-bold text-[#0B1628] sm:text-4xl">
                Đồng hành xuyên suốt vòng đời doanh nghiệp
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4A5568]">
                Mỗi doanh nghiệp được phân công một Luật sư điều phối riêng kết hợp cổng CRM theo dõi tiến độ hồ sơ, hóa đơn và lịch tư vấn minh bạch.
              </p>
              <div className="mt-6 overflow-hidden rounded-lg border border-[#E2E4E9]">
                <SafeImage
                  src={ASSETS.corporateGovernance}
                  alt="Không gian kiến trúc trụ sở tư vấn pháp lý doanh nghiệp"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-7">
              {PRACTICE_AREAS.map((area) => (
                <div
                  key={area.index}
                  className="flex flex-col justify-between rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-6"
                >
                  <div>
                    <p className="font-mono text-sm font-medium text-[#9A7B3E]">{area.index}</p>
                    <h3 className="mt-2 font-editorial text-xl font-bold text-[#0B1628]">{area.title}</h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5568]">{area.description}</p>
                  </div>
                  <p className="mt-5 border-t border-[#E2E4E9] pt-3 text-xs font-medium text-[#0B1628]">
                    {area.outcome}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Security & 24/7 Advisory + Blog Highlight */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-8 rounded-lg border border-[#E2E4E9] bg-[#0B1628] p-8 text-white lg:grid-cols-12 lg:items-center lg:p-10">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-4 text-xs text-[#B5944E]">
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-3.5 w-3.5" />
                Tuyệt đối bảo mật thông tin &amp; dữ liệu khách hàng
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-3.5 w-3.5" />
                Cam kết không chia sẻ cho bên thứ ba
              </span>
            </div>
            <h2 className="font-editorial mt-3 text-2xl font-bold text-white sm:text-3xl">
              Cần giải đáp gấp một rủi ro hợp đồng hoặc thanh tra?
            </h2>
            <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#CBD2D9]">
              Nguyên tắc bất biến của Moonro là tuyệt đối bảo mật thông tin khách hàng và dữ liệu doanh nghiệp, không chia sẻ cho bất kỳ bên thứ ba nào. Kết nối ngay kênh tư vấn 24/7 cùng Luật sư thành viên của chúng tôi.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-4 lg:justify-end">
            <button
              type="button"
              onClick={() => go('consult')}
              className="cursor-pointer rounded-md bg-[#9A7B3E] px-5 py-3 text-sm font-medium text-white hover:bg-[#B5944E] whitespace-nowrap"
            >
              Mở tư vấn 24/7
            </button>
          </div>
        </div>

        {/* Latest Blog Articles */}
        <div className="mt-16">
          <div className="flex flex-col gap-4 border-b border-[#E2E4E9] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-medium text-[#9A7B3E]">Xuất bản định kỳ</p>
              <h2 className="font-editorial mt-1 text-3xl font-bold text-[#0B1628]">
                Blog &amp; Phân tích pháp lý
              </h2>
            </div>
            <div className="flex items-center gap-4">
              <button
                type="button"
                onClick={onOpenBlogEditor}
                className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-medium text-[#9A7B3E] hover:text-[#0B1628] whitespace-nowrap"
              >
                <PenLine className="h-4 w-4" />
                Viết bài mới
              </button>
              <button
                type="button"
                onClick={() => go('blog')}
                className="cursor-pointer text-sm font-semibold text-[#0B1628] underline underline-offset-4 hover:text-[#9A7B3E] whitespace-nowrap"
              >
                Xem toàn bộ blog
              </button>
            </div>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {latestPosts.slice(0, 3).map((post) => (
              <article key={post.id} className="flex flex-col overflow-hidden rounded-lg border border-[#E2E4E9] bg-white">
                <SafeImage
                  src={post.coverImage}
                  alt={post.title}
                  className="aspect-[4/3] w-full object-cover"
                />
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <p className="text-xs text-[#64748B]">
                      <span className="font-medium text-[#9A7B3E]">
                        {BLOG_CATEGORY_LABELS[post.category]}
                      </span>
                      <span className="mx-1.5">·</span>
                      <span>{post.readTimeMinutes} phút đọc</span>
                    </p>
                    <h3 className="mt-2 font-editorial text-lg font-bold leading-snug text-[#0B1628]">
                      <button
                        type="button"
                        onClick={() => go('blog')}
                        className="cursor-pointer text-left hover:text-[#9A7B3E]"
                      >
                        {post.title}
                      </button>
                    </h3>
                    <p className="mt-2 line-clamp-2 text-sm text-[#4A5568]">{post.excerpt}</p>
                  </div>
                  <p className="mt-4 text-xs font-medium text-[#0B1628]">{post.authorName}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
