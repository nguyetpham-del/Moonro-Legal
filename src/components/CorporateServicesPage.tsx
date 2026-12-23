import { useMemo, useState } from 'react';
import { Building2, Calculator, Check, CheckCircle2, Shield, Sparkles } from 'lucide-react';
import { TaxAccountingTab } from './TaxAccountingTab';
import {
  ASSETS,
  INCORPORATION_PACKAGES,
  INCORPORATION_STEPS,
  IP_BRAND_PACKAGES,
  IP_REGISTRATION_STEPS,
  NICE_INDUSTRY_PRESETS,
} from '../data/legalData';
import type { HealthCheckPackage, LeadSource, RiskLevel, ServiceTab } from '../types/legal';
import {
  estimateTrademarkFiling,
  formatVnd,
  isValidEmail,
  isValidVnPhone,
  recommendEntityType,
} from '../utils/legalLogic';
import { SafeImage } from './SafeImage';

interface CorporateServicesPageProps {
  activeTab: ServiceTab;
  onChangeTab: (tab: ServiceTab) => void;
  onSelectPackage: (pkg: HealthCheckPackage) => void;
  onSaveServiceLead: (payload: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    packageInterest: string;
    riskScore: number;
    riskLevel: RiskLevel | 'chua_danh_gia';
    source: LeadSource;
    notes: string;
  }) => Promise<void>;
  onNavigateConsult: () => void;
}

export function CorporateServicesPage({
  activeTab,
  onChangeTab,
  onSelectPackage,
  onSaveServiceLead,
  onNavigateConsult,
}: CorporateServicesPageProps) {
  // Incorporation advisor state
  const [founders, setFounders] = useState<'1' | '2_50' | '50_plus'>('2_50');
  const [hasForeignCapital, setHasForeignCapital] = useState(false);
  const [planFundraising, setPlanFundraising] = useState(false);

  // Incorporation intake form
  const [incNameOption, setIncNameOption] = useState('');
  const [incBusinessLine, setIncBusinessLine] = useState('');
  const [incContact, setIncContact] = useState('');
  const [incEmail, setIncEmail] = useState('');
  const [incPhone, setIncPhone] = useState('');
  const [incError, setIncError] = useState('');
  const [incSaving, setIncSaving] = useState(false);
  const [incDone, setIncDone] = useState(false);

  // IP & Brand estimator state
  const [brandName, setBrandName] = useState('');
  const [selectedIndustry, setSelectedIndustry] = useState(NICE_INDUSTRY_PRESETS[0].id);
  const [niceClasses, setNiceClasses] = useState(2);
  const [includeLogoCopyright, setIncludeLogoCopyright] = useState(true);
  const [includeSoftwareCopyright, setIncludeSoftwareCopyright] = useState(false);
  const [includeIndustrialDesign, setIncludeIndustrialDesign] = useState(false);

  // IP intake form
  const [ipCompany, setIpCompany] = useState('');
  const [ipContact, setIpContact] = useState('');
  const [ipEmail, setIpEmail] = useState('');
  const [ipPhone, setIpPhone] = useState('');
  const [ipError, setIpError] = useState('');
  const [ipSaving, setIpSaving] = useState(false);
  const [ipDone, setIpDone] = useState(false);

  const entityAdvice = useMemo(
    () => recommendEntityType({ founders, hasForeignCapital, planFundraising }),
    [founders, hasForeignCapital, planFundraising]
  );

  const recommendedIncPackage = useMemo(
    () =>
      INCORPORATION_PACKAGES.find((p) => p.id === entityAdvice.recommendedPackageId) ??
      INCORPORATION_PACKAGES[1],
    [entityAdvice.recommendedPackageId]
  );

  const trademarkEstimate = useMemo(
    () =>
      estimateTrademarkFiling({
        brandName,
        niceClasses,
        includeLogoCopyright,
        includeSoftwareCopyright,
        includeIndustrialDesign,
      }),
    [brandName, niceClasses, includeLogoCopyright, includeSoftwareCopyright, includeIndustrialDesign]
  );

  const recommendedIpPackage = useMemo(
    () =>
      IP_BRAND_PACKAGES.find((p) => p.id === trademarkEstimate.recommendedPackageId) ??
      IP_BRAND_PACKAGES[1],
    [trademarkEstimate.recommendedPackageId]
  );

  const handleSubmitIncorporation = async (e: React.FormEvent) => {
    e.preventDefault();
    setIncError('');
    if (incNameOption.trim().length < 2) {
      setIncError('Vui lòng nhập tên công ty dự kiến (tối thiểu 2 ký tự).');
      return;
    }
    if (incContact.trim().length < 2) {
      setIncError('Vui lòng nhập họ tên người liên hệ.');
      return;
    }
    if (!isValidEmail(incEmail)) {
      setIncError('Địa chỉ email không hợp lệ.');
      return;
    }
    if (!isValidVnPhone(incPhone)) {
      setIncError('Số điện thoại Việt Nam chưa hợp lệ.');
      return;
    }

    setIncSaving(true);
    try {
      await onSaveServiceLead({
        companyName: incNameOption.trim(),
        contactName: incContact.trim(),
        email: incEmail.trim(),
        phone: incPhone.trim(),
        packageInterest: `Thành lập DN — ${entityAdvice.entityType}`,
        riskScore: 0,
        riskLevel: 'chua_danh_gia',
        source: 'tu_van_24_7',
        notes: `Yêu cầu thành lập doanh nghiệp (${entityAdvice.entityType}). Ngành nghề: ${
          incBusinessLine.trim() || 'Chưa ghi rõ'
        }. Vốn nước ngoài: ${hasForeignCapital ? 'Có' : 'Không'}. Gọi vốn: ${
          planFundraising ? 'Có' : 'Không'
        }.`,
      });
      setIncDone(true);
    } catch (err) {
      setIncError(err instanceof Error ? err.message : 'Không thể gửi yêu cầu lúc này.');
    } finally {
      setIncSaving(false);
    }
  };

  const handleSubmitIpLookup = async (e: React.FormEvent) => {
    e.preventDefault();
    setIpError('');
    if (brandName.trim().length < 2) {
      setIpError('Vui lòng nhập tên nhãn hiệu / thương hiệu cần tra cứu ở khung phía trên.');
      return;
    }
    if (ipContact.trim().length < 2) {
      setIpError('Vui lòng nhập họ tên người liên hệ.');
      return;
    }
    if (!isValidEmail(ipEmail)) {
      setIpError('Địa chỉ email không hợp lệ.');
      return;
    }
    if (!isValidVnPhone(ipPhone)) {
      setIpError('Số điện thoại Việt Nam chưa hợp lệ.');
      return;
    }

    const industryLabel =
      NICE_INDUSTRY_PRESETS.find((x) => x.id === selectedIndustry)?.label ?? 'Đa ngành';
    const extras = [
      includeLogoCopyright ? 'Bản quyền logo' : '',
      includeSoftwareCopyright ? 'Bản quyền phần mềm' : '',
      includeIndustrialDesign ? 'Kiểu dáng công nghiệp' : '',
    ]
      .filter(Boolean)
      .join(', ');

    setIpSaving(true);
    try {
      await onSaveServiceLead({
        companyName: ipCompany.trim() || `Chủ thương hiệu ${brandName.trim()}`,
        contactName: ipContact.trim(),
        email: ipEmail.trim(),
        phone: ipPhone.trim(),
        packageInterest: `SHTT & Thương hiệu — ${recommendedIpPackage.name}`,
        riskScore: 0,
        riskLevel: 'chua_danh_gia',
        source: 'tu_van_24_7',
        notes: `Tra cứu nhãn hiệu "${brandName.trim()}" (${niceClasses} nhóm Nice · Ngành ${industryLabel})${
          extras ? `. Kèm: ${extras}` : ''
        }. Dự toán tham khảo: ${formatVnd(trademarkEstimate.estimatedTotalVnd)}.`,
      });
      setIpDone(true);
    } catch (err) {
      setIpError(err instanceof Error ? err.message : 'Không thể gửi yêu cầu tra cứu lúc này.');
    } finally {
      setIpSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
      {/* Service Area Switcher */}
      <div className="flex flex-col gap-5 border-b border-[#E2E4E9] pb-8 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-medium text-[#9A7B3E]">Dịch vụ pháp lý doanh nghiệp</p>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-[#0B1628] sm:text-4xl">
            {activeTab === 'incorporation'
              ? 'Thành lập doanh nghiệp chuẩn hóa từ ngày đầu'
              : activeTab === 'ip-brand'
              ? 'Đăng ký sở hữu trí tuệ & Bảo hộ thương hiệu'
              : 'Kế toán thuế & Báo cáo tài chính doanh nghiệp'}
          </h1>
        </div>

        <div
          role="tablist"
          aria-label="Chọn mảng dịch vụ doanh nghiệp"
          className="inline-flex flex-wrap rounded-lg border border-[#E2E4E9] bg-white p-1 shrink-0"
        >
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'incorporation'}
            onClick={() => onChangeTab('incorporation')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'incorporation'
                ? 'bg-[#0B1628] text-white'
                : 'text-[#4A5568] hover:text-[#0B1628]'
            }`}
          >
            <Building2 className="h-4 w-4" />
            Thành lập DN
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'ip-brand'}
            onClick={() => onChangeTab('ip-brand')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'ip-brand'
                ? 'bg-[#0B1628] text-white'
                : 'text-[#4A5568] hover:text-[#0B1628]'
            }`}
          >
            <Shield className="h-4 w-4" />
            SHTT &amp; Thương hiệu
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={activeTab === 'tax-accounting'}
            onClick={() => onChangeTab('tax-accounting')}
            className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
              activeTab === 'tax-accounting'
                ? 'bg-[#0B1628] text-white'
                : 'text-[#4A5568] hover:text-[#0B1628]'
            }`}
          >
            <Calculator className="h-4 w-4" />
            Kế toán thuế
          </button>
        </div>
      </div>

      {/* TAB 1: INCORPORATION */}
      {activeTab === 'incorporation' && (
        <div role="tabpanel" aria-label="Thành lập doanh nghiệp">
          {/* Editorial Intro Split */}
          <section className="grid items-stretch gap-8 py-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
                Khởi tạo cấu trúc pháp nhân vững chắc theo Luật Doanh nghiệp 2020 và Luật Đầu tư 2020. Moonro Legal đồng hành từ khâu tra cứu tên công ty, chuẩn hóa điều lệ, đăng ký thuế ban đầu đến thiết lập thỏa thuận cổ đông nền tảng cho startup, SME và nhà đầu tư FDI.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#E2E4E9] py-5">
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">03–05</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Ngày ra giấy phép nội địa</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">100%</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Soạn hồ sơ đúng mã ngành</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">90 ngày</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Nhắc hạn góp vốn tự động</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectPackage(INCORPORATION_PACKAGES[1])}
                  className="cursor-pointer rounded-md bg-[#0B1628] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] whitespace-nowrap"
                >
                  Đặt gói Thành lập trọn gói
                </button>
                <button
                  type="button"
                  onClick={() => onChangeTab('ip-brand')}
                  className="cursor-pointer border-b border-[#0B1628] py-1 text-sm font-medium text-[#0B1628] hover:border-[#9A7B3E] hover:text-[#9A7B3E] whitespace-nowrap"
                >
                  Đăng ký thêm nhãn hiệu thương hiệu
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[#E2E4E9]">
                <SafeImage
                  src={ASSETS.incorporationDesk}
                  alt="Hồ sơ điều lệ và giấy phép thành lập doanh nghiệp tại Moonro Legal"
                  className="h-64 w-full object-cover sm:h-80 lg:h-full"
                />
              </div>
            </div>
          </section>

          {/* 3 Incorporation Packages */}
          <section className="py-8">
            <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
              Bảng gói dịch vụ thành lập doanh nghiệp
            </h2>
            <p className="mt-2 text-sm text-[#4A5568]">
              Minh bạch chi phí, kết nối thanh toán trực tuyến VietQR / Napas / thẻ và theo dõi hồ sơ trên CRM.
            </p>

            <div className="mt-7 grid gap-6 lg:grid-cols-3">
              {INCORPORATION_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-lg border p-6 sm:p-7 ${
                    pkg.highlighted
                      ? 'border-[#0B1628] bg-[#0B1628] text-white'
                      : 'border-[#E2E4E9] bg-white text-[#0B1628]'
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
                    <div className="mt-6 border-y border-current/15 py-4">
                      <p className="font-mono text-2xl font-bold tabular-nums sm:text-3xl">
                        {formatVnd(pkg.priceVnd)}
                      </p>
                      <p className={`mt-1 text-xs ${pkg.highlighted ? 'text-[#CBD2D9]' : 'text-[#64748B]'}`}>
                        {pkg.billingCycle} · {pkg.turnaround}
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
                          <span className={pkg.highlighted ? 'text-[#E2E8F0]' : 'text-[#2D3748]'}>
                            {item}
                          </span>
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
                    Chọn gói &amp; Thanh toán
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* Interactive Entity Advisor + Intake Form */}
          <section className="mt-8 grid gap-8 rounded-lg border border-[#E2E4E9] bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <p className="text-sm font-medium text-[#9A7B3E]">Công cụ sàng lọc nhanh</p>
              <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#0B1628]">
                Gợi ý loại hình doanh nghiệp phù hợp
              </h2>

              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-xs font-semibold text-[#0B1628]">Số lượng nhà sáng lập / cổ đông</p>
                  <div className="mt-2 grid grid-cols-3 gap-2">
                    {[
                      { id: '1' as const, label: '01 người' },
                      { id: '2_50' as const, label: '2–50 người' },
                      { id: '50_plus' as const, label: 'Trên 50' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setFounders(opt.id)}
                        className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                          founders === opt.id
                            ? 'border-[#0B1628] bg-[#0B1628] text-white'
                            : 'border-[#D1D5DB] bg-[#FAF9F6] text-[#2D3748] hover:border-[#9A7B3E]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5 border-t border-[#F3F1EC] pt-4">
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2D3748]">
                    <input
                      type="checkbox"
                      checked={hasForeignCapital}
                      onChange={(e) => setHasForeignCapital(e.target.checked)}
                      className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                    />
                    <span>Có nhà đầu tư hoặc cổ đông nước ngoài góp vốn</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2.5 text-sm text-[#2D3748]">
                    <input
                      type="checkbox"
                      checked={planFundraising}
                      onChange={(e) => setPlanFundraising(e.target.checked)}
                      className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                    />
                    <span>Dự kiến phát hành ESOP hoặc gọi vốn quỹ đầu tư</span>
                  </label>
                </div>

                <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
                  <p className="text-xs text-[#64748B]">
                    Loại hình khuyến nghị · Dự kiến {entityAdvice.timeline}
                  </p>
                  <p className="font-editorial mt-1 text-xl font-bold text-[#0B1628]">
                    {entityAdvice.entityType}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5568]">{entityAdvice.summary}</p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#2D3748]">
                    {entityAdvice.keyNotes.map((n) => (
                      <li key={n} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7B3E]" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[#E2E4E9] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(recommendedIncPackage)}
                      className="cursor-pointer rounded-md bg-[#9A7B3E] px-4 py-2 text-xs font-medium text-white hover:bg-[#87682F]"
                    >
                      Chọn {recommendedIncPackage.name} ({formatVnd(recommendedIncPackage.priceVnd)})
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E4E9] pt-6 lg:col-span-6 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <h3 className="text-base font-semibold text-[#0B1628]">
                Yêu cầu kiểm tra tên công ty &amp; Tư vấn thành lập
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Hồ sơ tự động chuyển vào CRM để Luật sư rà soát mã ngành &amp; tên không trùng lặp.
              </p>

              {incDone ? (
                <div className="mt-6 space-y-3 rounded-lg border border-[#0F766E]/25 bg-[#0F766E]/5 p-5">
                  <CheckCircle2 className="h-6 w-6 text-[#0F766E]" />
                  <p className="text-sm font-semibold text-[#0B1628]">
                    Đã ghi nhận yêu cầu thành lập doanh nghiệp
                  </p>
                  <p className="text-sm text-[#4A5568]">
                    Luật sư phụ trách sẽ phản hồi kết quả kiểm tra tên dự kiến và danh mục hồ sơ cần chuẩn bị qua email {incEmail}.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIncDone(false);
                      setIncNameOption('');
                      setIncBusinessLine('');
                    }}
                    className="cursor-pointer text-xs font-medium text-[#0B1628] underline underline-offset-4"
                  >
                    Gửi thêm phương án tên khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitIncorporation} className="mt-5 space-y-3.5" noValidate>
                  <div>
                    <label htmlFor="inc-name" className="block text-xs font-medium text-[#0B1628]">
                      Tên công ty dự kiến *
                    </label>
                    <input
                      id="inc-name"
                      type="text"
                      value={incNameOption}
                      onChange={(e) => setIncNameOption(e.target.value)}
                      placeholder="Ví dụ: Công ty CP Công nghệ Ánh Dương"
                      className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="inc-line" className="block text-xs font-medium text-[#0B1628]">
                      Ngành nghề kinh doanh chính
                    </label>
                    <input
                      id="inc-line"
                      type="text"
                      value={incBusinessLine}
                      onChange={(e) => setIncBusinessLine(e.target.value)}
                      placeholder="Ví dụ: Phát triển phần mềm, thương mại điện tử..."
                      className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="inc-contact" className="block text-xs font-medium text-[#0B1628]">
                      Họ tên người liên hệ *
                    </label>
                    <input
                      id="inc-contact"
                      type="text"
                      value={incContact}
                      onChange={(e) => setIncContact(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label htmlFor="inc-email" className="block text-xs font-medium text-[#0B1628]">
                        Email nhận phản hồi *
                      </label>
                      <input
                        id="inc-email"
                        type="email"
                        value={incEmail}
                        onChange={(e) => setIncEmail(e.target.value)}
                        className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label htmlFor="inc-phone" className="block text-xs font-medium text-[#0B1628]">
                        Số điện thoại *
                      </label>
                      <input
                        id="inc-phone"
                        type="tel"
                        value={incPhone}
                        onChange={(e) => setIncPhone(e.target.value)}
                        placeholder="0901234567"
                        className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                      />
                    </div>
                  </div>
                  {incError && (
                    <p role="alert" className="text-xs text-[#B91C1C]">
                      {incError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={incSaving}
                    className="w-full cursor-pointer rounded-md bg-[#0B1628] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] disabled:opacity-60"
                  >
                    {incSaving ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu tra cứu & Thành lập'}
                  </button>
                </form>
              )}
            </div>
          </section>

          {/* 4-Step Roadmap */}
          <section className="py-12">
            <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
              Quy trình thành lập doanh nghiệp 4 bước
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {INCORPORATION_STEPS.map((s) => (
                <div key={s.step} className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <p className="font-mono text-sm font-medium text-[#9A7B3E]">{s.step}</p>
                  <h3 className="mt-2 text-base font-semibold text-[#0B1628]">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 2: IP & BRAND PROTECTION */}
      {activeTab === 'ip-brand' && (
        <div role="tabpanel" aria-label="Sở hữu trí tuệ và thương hiệu">
          {/* Editorial Intro Split */}
          <section className="grid items-stretch gap-8 py-10 lg:grid-cols-12">
            <div className="flex flex-col justify-center lg:col-span-6">
              <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
                Xác lập độc quyền pháp lý cho tên thương hiệu, logo, kiểu dáng bao bì, phần mềm và bí mật kinh doanh theo Luật Sở hữu trí tuệ sửa đổi 2022. Bảo vệ sớm theo nguyên tắc nộp đơn đầu tiên giúp tránh tranh chấp và mất quyền sở hữu tên hiệu khi mở rộng chuỗi.
              </p>

              <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#E2E4E9] py-5">
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">10 năm</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Hiệu lực văn bằng nhãn hiệu</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">48 giờ</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Nộp đơn lấy ngày ưu tiên</p>
                </div>
                <div>
                  <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">45 nhóm</p>
                  <p className="mt-0.5 text-xs text-[#64748B]">Phân loại chuẩn Nice / WIPO</p>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onSelectPackage(IP_BRAND_PACKAGES[1])}
                  className="cursor-pointer rounded-md bg-[#0B1628] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] whitespace-nowrap"
                >
                  Đăng ký bảo hộ thương hiệu
                </button>
                <button
                  type="button"
                  onClick={onNavigateConsult}
                  className="cursor-pointer border-b border-[#0B1628] py-1 text-sm font-medium text-[#0B1628] hover:border-[#9A7B3E] hover:text-[#9A7B3E] whitespace-nowrap"
                >
                  Hỏi luật sư về tranh chấp nhãn hiệu
                </button>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="h-full overflow-hidden rounded-lg border border-[#E2E4E9]">
                <SafeImage
                  src={ASSETS.ipBrandStudio}
                  alt="Tài liệu bảo hộ thương hiệu và hồ sơ sở hữu trí tuệ"
                  className="h-64 w-full object-cover sm:h-80 lg:h-full"
                />
              </div>
            </div>
          </section>

          {/* 3 IP & Brand Packages */}
          <section className="py-8">
            <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
              Bảng gói đăng ký sở hữu trí tuệ &amp; Thương hiệu
            </h2>
            <p className="mt-2 text-sm text-[#4A5568]">
              Bao gồm tra cứu đối chứng tại Cục SHTT, phân nhóm Nice chuẩn xác và theo dõi toàn bộ lộ trình cấp văn bằng.
            </p>

            <div className="mt-7 grid gap-6 lg:grid-cols-3">
              {IP_BRAND_PACKAGES.map((pkg) => (
                <article
                  key={pkg.id}
                  className={`flex flex-col justify-between rounded-lg border p-6 sm:p-7 ${
                    pkg.highlighted
                      ? 'border-[#0B1628] bg-[#0B1628] text-white'
                      : 'border-[#E2E4E9] bg-white text-[#0B1628]'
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
                    <div className="mt-6 border-y border-current/15 py-4">
                      <p className="font-mono text-2xl font-bold tabular-nums sm:text-3xl">
                        {formatVnd(pkg.priceVnd)}
                      </p>
                      <p className={`mt-1 text-xs ${pkg.highlighted ? 'text-[#CBD2D9]' : 'text-[#64748B]'}`}>
                        {pkg.billingCycle} · {pkg.turnaround}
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
                          <span className={pkg.highlighted ? 'text-[#E2E8F0]' : 'text-[#2D3748]'}>
                            {item}
                          </span>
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
                    Chọn gói &amp; Thanh toán
                  </button>
                </article>
              ))}
            </div>
          </section>

          {/* Interactive Nice Classification Estimator + IP Lookup Request */}
          <section className="mt-8 grid gap-8 rounded-lg border border-[#E2E4E9] bg-white p-6 sm:p-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="text-sm font-medium text-[#9A7B3E]">Dự toán &amp; Sẵn sàng nộp đơn</p>
              <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#0B1628]">
                Ước tính chi phí đăng ký nhãn hiệu &amp; Bảo hộ SHTT
              </h2>

              <div className="mt-5 space-y-5">
                <div>
                  <label htmlFor="ip-brand-name" className="block text-xs font-semibold text-[#0B1628]">
                    Tên nhãn hiệu / thương hiệu dự kiến đăng ký
                  </label>
                  <input
                    id="ip-brand-name"
                    type="text"
                    value={brandName}
                    onChange={(e) => setBrandName(e.target.value)}
                    placeholder="Ví dụ: Moonro Coffee, Lumina Skincare..."
                    className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold text-[#0B1628]">Gợi ý nhóm Nice theo ngành</p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {NICE_INDUSTRY_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          setSelectedIndustry(preset.id);
                          setNiceClasses(preset.recommendedCount);
                        }}
                        className={`cursor-pointer rounded-md border px-3 py-1.5 text-xs font-medium transition-colors ${
                          selectedIndustry === preset.id
                            ? 'border-[#0B1628] bg-[#0B1628] text-white'
                            : 'border-[#D1D5DB] bg-[#FAF9F6] text-[#2D3748] hover:border-[#9A7B3E]'
                        }`}
                      >
                        {preset.label}
                      </button>
                    ))}
                  </div>
                  <p className="mt-2 text-xs text-[#64748B]">
                    Phân nhóm tham khảo:{' '}
                    <span className="font-medium text-[#0B1628]">
                      {NICE_INDUSTRY_PRESETS.find((x) => x.id === selectedIndustry)?.classes}
                    </span>
                  </p>
                </div>

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <label htmlFor="ip-nice-count" className="text-xs font-semibold text-[#0B1628]">
                    Số nhóm sản phẩm / dịch vụ (Nice):{' '}
                    <span className="font-mono text-sm text-[#9A7B3E] tabular-nums">{niceClasses} nhóm</span>
                  </label>
                  <input
                    id="ip-nice-count"
                    type="range"
                    min={1}
                    max={6}
                    value={niceClasses}
                    onChange={(e) => setNiceClasses(Number(e.target.value))}
                    className="w-full accent-[#0B1628] sm:w-48"
                  />
                </div>

                <div className="space-y-2 border-t border-[#F3F1EC] pt-4 text-sm text-[#2D3748]">
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includeLogoCopyright}
                      onChange={(e) => setIncludeLogoCopyright(e.target.checked)}
                      className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                    />
                    <span>Đăng ký kèm Quyền tác giả logo / bộ nhận diện thương hiệu</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includeSoftwareCopyright}
                      onChange={(e) => setIncludeSoftwareCopyright(e.target.checked)}
                      className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                    />
                    <span>Đăng ký Quyền tác giả phần mềm / mã nguồn ứng dụng</span>
                  </label>
                  <label className="flex cursor-pointer items-center gap-2.5">
                    <input
                      type="checkbox"
                      checked={includeIndustrialDesign}
                      onChange={(e) => setIncludeIndustrialDesign(e.target.checked)}
                      className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                    />
                    <span>Bảo hộ Kiểu dáng công nghiệp (bao bì / sản phẩm độc đáo)</span>
                  </label>
                </div>

                <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
                  <div className="grid gap-4 border-b border-[#E2E4E9] pb-4 sm:grid-cols-3">
                    <div>
                      <p className="text-xs text-[#64748B]">Lệ phí Nhà nước dự kiến</p>
                      <p className="mt-1 font-mono text-base font-semibold text-[#0B1628] tabular-nums">
                        {formatVnd(trademarkEstimate.estimatedStateFeeVnd)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#64748B]">Phí dịch vụ Luật sư</p>
                      <p className="mt-1 font-mono text-base font-semibold text-[#0B1628] tabular-nums">
                        {formatVnd(trademarkEstimate.estimatedServiceFeeVnd)}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-[#64748B]">Tổng ước tính tham khảo</p>
                      <p className="mt-1 font-mono text-lg font-bold text-[#9A7B3E] tabular-nums">
                        {formatVnd(trademarkEstimate.estimatedTotalVnd)}
                      </p>
                    </div>
                  </div>
                  <p className="mt-3 text-xs text-[#64748B]">
                    Thời gian dự kiến: {trademarkEstimate.estimatedDuration} · Chi phí thực tế chốt sau tra cứu chuyên sâu.
                  </p>
                  <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#2D3748]">
                    {trademarkEstimate.readinessNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2">
                        <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7B3E]" />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4 pt-3">
                    <button
                      type="button"
                      onClick={() => onSelectPackage(recommendedIpPackage)}
                      className="cursor-pointer rounded-md bg-[#9A7B3E] px-4 py-2 text-xs font-medium text-white hover:bg-[#87682F]"
                    >
                      Đặt gói khuyến nghị: {recommendedIpPackage.name}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="border-t border-[#E2E4E9] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
              <h3 className="text-base font-semibold text-[#0B1628]">
                Gửi yêu cầu tra cứu nhãn hiệu chuyên sâu
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">
                Đội ngũ đại diện SHTT kiểm tra trùng lặp theo dữ liệu Cục SHTT &amp; phản hồi kèm đánh giá tỷ lệ bảo hộ.
              </p>

              {ipDone ? (
                <div className="mt-6 space-y-3 rounded-lg border border-[#0F766E]/25 bg-[#0F766E]/5 p-5">
                  <CheckCircle2 className="h-6 w-6 text-[#0F766E]" />
                  <p className="text-sm font-semibold text-[#0B1628]">
                    Đã tiếp nhận yêu cầu tra cứu “{brandName}”
                  </p>
                  <p className="text-sm text-[#4A5568]">
                    Báo cáo tra cứu đối chứng sơ bộ và phân nhóm Nice sẽ được gửi đến {ipEmail}. Hồ sơ đã đồng bộ vào CRM.
                  </p>
                  <button
                    type="button"
                    onClick={() => setIpDone(false)}
                    className="cursor-pointer text-xs font-medium text-[#0B1628] underline underline-offset-4"
                  >
                    Tra cứu thêm nhãn hiệu khác
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmitIpLookup} className="mt-5 space-y-3.5" noValidate>
                  <div>
                    <label htmlFor="ip-company" className="block text-xs font-medium text-[#0B1628]">
                      Tên doanh nghiệp / Chủ sở hữu
                    </label>
                    <input
                      id="ip-company"
                      type="text"
                      value={ipCompany}
                      onChange={(e) => setIpCompany(e.target.value)}
                      placeholder="Có thể để trống nếu đứng tên cá nhân"
                      className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ip-contact" className="block text-xs font-medium text-[#0B1628]">
                      Họ tên người liên hệ *
                    </label>
                    <input
                      id="ip-contact"
                      type="text"
                      value={ipContact}
                      onChange={(e) => setIpContact(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ip-email" className="block text-xs font-medium text-[#0B1628]">
                      Email nhận báo cáo tra cứu *
                    </label>
                    <input
                      id="ip-email"
                      type="email"
                      value={ipEmail}
                      onChange={(e) => setIpEmail(e.target.value)}
                      className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label htmlFor="ip-phone" className="block text-xs font-medium text-[#0B1628]">
                      Số điện thoại *
                    </label>
                    <input
                      id="ip-phone"
                      type="tel"
                      value={ipPhone}
                      onChange={(e) => setIpPhone(e.target.value)}
                      placeholder="0901234567"
                      className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  {ipError && (
                    <p role="alert" className="text-xs text-[#B91C1C]">
                      {ipError}
                    </p>
                  )}
                  <button
                    type="submit"
                    disabled={ipSaving}
                    className="w-full cursor-pointer rounded-md bg-[#0B1628] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] disabled:opacity-60"
                  >
                    {ipSaving ? 'Đang gửi yêu cầu...' : 'Yêu cầu tra cứu nhãn hiệu'}
                  </button>
                </form>
              )}
            </div>
          </section>

          {/* 4-Stage Registration Timeline */}
          <section className="py-12">
            <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
              Lộ trình đăng ký nhãn hiệu tại Cục Sở hữu trí tuệ
            </h2>
            <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {IP_REGISTRATION_STEPS.map((s) => (
                <div key={s.step} className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <p className="font-mono text-sm font-medium text-[#9A7B3E]">{s.step}</p>
                  <h3 className="mt-2 text-base font-semibold text-[#0B1628]">{s.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">{s.desc}</p>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* TAB 3: TAX ACCOUNTING & REPORTING */}
      {activeTab === 'tax-accounting' && (
        <TaxAccountingTab
          onSelectPackage={onSelectPackage}
          onSaveServiceLead={onSaveServiceLead}
          onNavigateConsult={onNavigateConsult}
        />
      )}
    </div>
  );
}
