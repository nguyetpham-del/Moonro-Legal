import { useMemo, useState } from 'react';
import { Check, CheckCircle2 } from 'lucide-react';
import {
  ASSETS,
  POLICY_TRANSPARENCY_UPDATES,
  TAX_ACCOUNTING_PACKAGES,
  TAX_COMPLIANCE_STEPS,
  TAX_FILING_DEADLINES,
} from '../data/legalData';
import type { HealthCheckPackage, LeadSource, RiskLevel } from '../types/legal';
import {
  estimateTaxAccountingFee,
  formatVnd,
  isValidEmail,
  isValidTaxCode,
  isValidVnPhone,
  type TaxBusinessSector,
} from '../utils/legalLogic';
import { AccountingPriceTable } from './AccountingPriceTable';
import { SafeImage } from './SafeImage';

interface TaxAccountingTabProps {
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

const SECTOR_OPTIONS: { id: TaxBusinessSector; label: string }[] = [
  { id: 'service_tech', label: 'Dịch vụ & Công nghệ' },
  { id: 'trading', label: 'Thương mại & Phân phối' },
  { id: 'manufacturing_fdi', label: 'Sản xuất / FDI' },
];

export function TaxAccountingTab({
  onSelectPackage,
  onSaveServiceLead,
  onNavigateConsult,
}: TaxAccountingTabProps) {
  const [sector, setSector] = useState<TaxBusinessSector>('service_tech');
  const [invoicesPerQuarter, setInvoicesPerQuarter] = useState(60);
  const [includePayrollBhxh, setIncludePayrollBhxh] = useState(true);
  const [includeAnnualSettlement, setIncludeAnnualSettlement] = useState(true);
  const [includeTransferPricingOrRefund, setIncludeTransferPricingOrRefund] = useState(false);

  const [companyName, setCompanyName] = useState('');
  const [taxCode, setTaxCode] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');
  const [saving, setSaving] = useState(false);
  const [done, setDone] = useState(false);

  const estimate = useMemo(
    () =>
      estimateTaxAccountingFee({
        sector,
        invoicesPerQuarter,
        includePayrollBhxh,
        includeAnnualSettlement,
        includeTransferPricingOrRefund,
      }),
    [sector, invoicesPerQuarter, includePayrollBhxh, includeAnnualSettlement, includeTransferPricingOrRefund]
  );

  const recommendedPkg = useMemo(
    () =>
      TAX_ACCOUNTING_PACKAGES.find((p) => p.id === estimate.recommendedPackageId) ??
      TAX_ACCOUNTING_PACKAGES[1],
    [estimate.recommendedPackageId]
  );

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (companyName.trim().length < 2) {
      setError('Vui lòng nhập tên doanh nghiệp (tối thiểu 2 ký tự).');
      return;
    }
    if (!isValidTaxCode(taxCode)) {
      setError('Mã số thuế chưa đúng định dạng (10 chữ số hoặc 10-3 chữ số).');
      return;
    }
    if (contactName.trim().length < 2) {
      setError('Vui lòng nhập họ tên người liên hệ.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Địa chỉ email không hợp lệ.');
      return;
    }
    if (!isValidVnPhone(phone)) {
      setError('Số điện thoại Việt Nam chưa hợp lệ.');
      return;
    }

    const sectorLabel = SECTOR_OPTIONS.find((s) => s.id === sector)?.label ?? 'Dịch vụ';
    setSaving(true);
    try {
      await onSaveServiceLead({
        companyName: companyName.trim(),
        contactName: contactName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        packageInterest: `Kế toán thuế: ${recommendedPkg.name}`,
        riskScore: 0,
        riskLevel: 'chua_danh_gia',
        source: 'tu_van_24_7',
        notes: `MST: ${taxCode.trim() || 'Chưa cung cấp'}. Lĩnh vực: ${sectorLabel}. Ước tính ${invoicesPerQuarter} hóa đơn/quý. BHXH/TNCN: ${
          includePayrollBhxh ? 'Có' : 'Không'
        }. BCTC năm: ${includeAnnualSettlement ? 'Có' : 'Không'}. Giao dịch liên kết/hoàn thuế: ${
          includeTransferPricingOrRefund ? 'Có' : 'Không'
        }. Dự toán: ${formatVnd(estimate.estimatedQuarterlyFeeVnd)}/quý.`,
      });
      setDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể gửi yêu cầu lúc này.');
    } finally {
      setSaving(false);
    }
  };

  return (
    <div role="tabpanel" aria-label="Kế toán và báo cáo thuế">
      {/* Editorial Intro Split */}
      <section className="grid items-stretch gap-8 py-10 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-sm leading-relaxed text-[#4A5568] sm:text-base">
            Kết hợp chuyên môn kế toán trưởng và luật sư thuế doanh nghiệp nhằm kiểm soát chặt chẽ hóa đơn điện tử, kê khai GTGT, TNCN, TNDN đúng hạn, tối ưu chi phí hợp lý hợp lệ và bảo vệ doanh nghiệp an toàn trước các đợt thanh tra, quyết toán thuế.
          </p>

          <div className="mt-7 grid grid-cols-3 gap-4 border-y border-[#E2E4E9] py-5">
            <div>
              <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">05 ngày</p>
              <p className="mt-0.5 text-xs text-[#64748B]">Gửi dự thảo tờ khai trước hạn</p>
            </div>
            <div>
              <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">100%</p>
              <p className="mt-0.5 text-xs text-[#64748B]">Soát xét hóa đơn &amp; chứng từ</p>
            </div>
            <div>
              <p className="font-editorial text-2xl font-bold text-[#0B1628] tabular-nums">Định kỳ</p>
              <p className="mt-0.5 text-xs text-[#64748B]">Lưu sổ điện tử sẵn sàng quyết toán</p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onSelectPackage(TAX_ACCOUNTING_PACKAGES[1])}
              className="cursor-pointer rounded-md bg-[#0B1628] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] whitespace-nowrap"
            >
              Đăng ký Kế toán thuế trọn gói
            </button>
            <button
              type="button"
              onClick={onNavigateConsult}
              className="cursor-pointer border-b border-[#0B1628] py-1 text-sm font-medium text-[#0B1628] hover:border-[#9A7B3E] hover:text-[#9A7B3E] whitespace-nowrap"
            >
              Hỏi luật sư về giải trình thuế
            </button>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-lg border border-[#E2E4E9]">
            <SafeImage
              src={ASSETS.taxAccountingDesk}
              alt="Sổ sách kế toán và báo cáo thuế doanh nghiệp tại Moonro Legal"
              className="h-64 w-full object-cover sm:h-80 lg:h-full"
            />
          </div>
        </div>
      </section>

      {/* 3 Tax Accounting Packages */}
      <section className="py-8">
        <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
          Bảng gói dịch vụ kế toán &amp; Báo cáo thuế
        </h2>
        <p className="mt-2 text-sm text-[#4A5568]">
          Biểu phí tham khảo minh bạch theo quý, kết nối thanh toán trực tuyến và lưu trữ biên lai tờ khai trực tiếp trên CRM.
        </p>

        <div className="mt-7 grid gap-6 lg:grid-cols-3">
          {TAX_ACCOUNTING_PACKAGES.map((pkg) => (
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
                    {pkg.billingCycle}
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

        <AccountingPriceTable
          onScrollToQuoteForm={() => {
            document.getElementById('bao-gia-ke-toan')?.scrollIntoView({ behavior: 'smooth' });
          }}
        />
      </section>

      {/* Interactive Fee Estimator + Tax Intake Form */}
      <section
        id="bao-gia-ke-toan"
        className="mt-8 scroll-mt-20 grid gap-8 rounded-lg border border-[#E2E4E9] bg-white p-6 sm:p-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-7">
          <p className="text-sm font-medium text-[#9A7B3E]">Dự toán chi phí theo quy mô chứng từ</p>
          <h2 className="font-editorial mt-1.5 text-2xl font-bold text-[#0B1628]">
            Ước tính phí kế toán thuế hàng quý
          </h2>

          <div className="mt-5 space-y-5">
            <div>
              <p className="text-xs font-semibold text-[#0B1628]">Lĩnh vực hoạt động chính</p>
              <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-3">
                {SECTOR_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSector(opt.id)}
                    className={`cursor-pointer rounded-md border px-3 py-2 text-xs font-medium transition-colors ${
                      sector === opt.id
                        ? 'border-[#0B1628] bg-[#0B1628] text-white'
                        : 'border-[#D1D5DB] bg-[#FAF9F6] text-[#2D3748] hover:border-[#9A7B3E]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <label htmlFor="tax-invoices" className="text-xs font-semibold text-[#0B1628]">
                Số hóa đơn đầu vào + đầu ra / quý:{' '}
                <span className="font-mono text-sm text-[#9A7B3E] tabular-nums">
                  {invoicesPerQuarter} hóa đơn
                </span>
              </label>
              <input
                id="tax-invoices"
                type="range"
                min={10}
                max={400}
                step={10}
                value={invoicesPerQuarter}
                onChange={(e) => setInvoicesPerQuarter(Number(e.target.value))}
                className="w-full accent-[#0B1628] sm:w-52"
              />
            </div>

            <div className="space-y-2 border-t border-[#F3F1EC] pt-4 text-sm text-[#2D3748]">
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includePayrollBhxh}
                  onChange={(e) => setIncludePayrollBhxh(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                />
                <span>Tính lương, kê khai thuế TNCN &amp; theo dõi BHXH nhân sự</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includeAnnualSettlement}
                  onChange={(e) => setIncludeAnnualSettlement(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                />
                <span>Bao gồm Báo cáo tài chính &amp; Quyết toán thuế năm</span>
              </label>
              <label className="flex cursor-pointer items-center gap-2.5">
                <input
                  type="checkbox"
                  checked={includeTransferPricingOrRefund}
                  onChange={(e) => setIncludeTransferPricingOrRefund(e.target.checked)}
                  className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
                />
                <span>Có giao dịch liên kết (NĐ 132), thuế nhà thầu hoặc hoàn thuế GTGT</span>
              </label>
            </div>

            <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
              <div className="grid gap-4 border-b border-[#E2E4E9] pb-4 sm:grid-cols-2">
                <div>
                  <p className="text-xs text-[#64748B]">Dự toán dịch vụ hàng quý</p>
                  <p className="mt-1 font-mono text-xl font-bold text-[#9A7B3E] tabular-nums">
                    {formatVnd(estimate.estimatedQuarterlyFeeVnd)}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#64748B]">Ước tính ngân sách cả năm (4 quý)</p>
                  <p className="mt-1 font-mono text-lg font-semibold text-[#0B1628] tabular-nums">
                    {formatVnd(estimate.estimatedAnnualTotalVnd)}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-[#0B1628]">{estimate.filingCadence}</p>
              <ul className="mt-3 space-y-1.5 text-xs leading-relaxed text-[#2D3748]">
                {estimate.riskNotes.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#9A7B3E]" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-4 pt-3">
                <button
                  type="button"
                  onClick={() => onSelectPackage(recommendedPkg)}
                  className="cursor-pointer rounded-md bg-[#9A7B3E] px-4 py-2 text-xs font-medium text-white hover:bg-[#87682F]"
                >
                  Đặt gói khuyến nghị: {recommendedPkg.name}
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-[#E2E4E9] pt-6 lg:col-span-5 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <h3 className="text-base font-semibold text-[#0B1628]">
            Đăng ký rà soát sổ sách &amp; Báo giá kế toán thuế
          </h3>
          <p className="mt-1 text-xs text-[#64748B]">
            Chuyên gia thuế &amp; Kế toán trưởng sẽ liên hệ xác minh tình trạng tờ khai các kỳ trước và gửi báo giá chi tiết.
          </p>

          {done ? (
            <div className="mt-6 space-y-3 rounded-lg border border-[#0F766E]/25 bg-[#0F766E]/5 p-5">
              <CheckCircle2 className="h-6 w-6 text-[#0F766E]" />
              <p className="text-sm font-semibold text-[#0B1628]">
                Đã tiếp nhận yêu cầu kế toán thuế
              </p>
              <p className="text-sm text-[#4A5568]">
                Hồ sơ của {companyName} đã được lưu vào CRM. Kế toán trưởng phụ trách sẽ phản hồi qua email {email}.
              </p>
              <button
                type="button"
                onClick={() => {
                  setDone(false);
                  setCompanyName('');
                  setTaxCode('');
                }}
                className="cursor-pointer text-xs font-medium text-[#0B1628] underline underline-offset-4"
              >
                Gửi yêu cầu cho doanh nghiệp khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-5 space-y-3.5" noValidate>
              <div>
                <label htmlFor="tax-company" className="block text-xs font-medium text-[#0B1628]">
                  Tên doanh nghiệp *
                </label>
                <input
                  id="tax-company"
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Ví dụ: Công ty TNHH Thương mại Minh Phát"
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="tax-code" className="block text-xs font-medium text-[#0B1628]">
                  Mã số thuế (tùy chọn)
                </label>
                <input
                  id="tax-code"
                  type="text"
                  value={taxCode}
                  onChange={(e) => setTaxCode(e.target.value)}
                  placeholder="0312345678"
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 font-mono text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="tax-contact" className="block text-xs font-medium text-[#0B1628]">
                  Họ tên người liên hệ *
                </label>
                <input
                  id="tax-contact"
                  type="text"
                  value={contactName}
                  onChange={(e) => setContactName(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="tax-email" className="block text-xs font-medium text-[#0B1628]">
                  Email nhận báo giá *
                </label>
                <input
                  id="tax-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>
              <div>
                <label htmlFor="tax-phone" className="block text-xs font-medium text-[#0B1628]">
                  Số điện thoại *
                </label>
                <input
                  id="tax-phone"
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0901234567"
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>
              {error && (
                <p role="alert" className="text-xs text-[#B91C1C]">
                  {error}
                </p>
              )}
              <button
                type="submit"
                disabled={saving}
                className="w-full cursor-pointer rounded-md bg-[#0B1628] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] disabled:opacity-60"
              >
                {saving ? 'Đang gửi yêu cầu...' : 'Gửi yêu cầu báo giá kế toán thuế'}
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Transparent Policy Updates: Abolished vs Newly Added */}
      <section className="mt-10 rounded-lg border border-[#E2E4E9] bg-white p-6 sm:p-8">
        <p className="text-xs font-semibold uppercase tracking-wide text-[#9A7B3E]">
          Cam kết tư vấn minh bạch của Moonro Legal
        </p>
        <h2 className="mt-1.5 text-2xl font-bold text-[#0B1628] sm:text-3xl">
          Chính sách nào đã bỏ, chính sách nào đã thêm
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-[#4A5568]">
          Moonro Legal tư vấn minh bạch dựa trên văn bản đang có hiệu lực thực tế, chỉ rõ quy định nào đã bãi bỏ và quy định nào mới bổ sung, tuyệt đối không vẽ thêm thủ tục để báo giá khách hàng.
        </p>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
            <h3 className="text-sm font-bold text-[#0B1628]">Đã bãi bỏ / Đã thay thế (không tính phí)</h3>
            <ul className="mt-3 space-y-3 text-sm text-[#2D3748]">
              {POLICY_TRANSPARENCY_UPDATES.filter((i) => i.status === 'removed').map((item) => (
                <li key={item.title} className="border-b border-[#E2E4E9] pb-3 last:border-b-0 last:pb-0">
                  <p className="font-semibold text-[#0B1628]">{item.title}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#9A7B3E]">{item.basis}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5568]">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
            <h3 className="text-sm font-bold text-[#0B1628]">Mới bổ sung / Đang áp dụng</h3>
            <ul className="mt-3 space-y-3 text-sm text-[#2D3748]">
              {POLICY_TRANSPARENCY_UPDATES.filter((i) => i.status === 'added').map((item) => (
                <li key={item.title} className="border-b border-[#E2E4E9] pb-3 last:border-b-0 last:pb-0">
                  <p className="font-semibold text-[#0B1628]">{item.title}</p>
                  <p className="mt-0.5 text-xs font-medium text-[#0F766E]">{item.basis}</p>
                  <p className="mt-1 text-xs leading-relaxed text-[#4A5568]">{item.detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Statutory Tax Filing Deadlines Table */}
      <section className="py-10">
        <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
          Lịch hạn nộp báo cáo thuế định kỳ tại Việt Nam
        </h2>
        <div className="mt-5 overflow-x-auto rounded-lg border border-[#E2E4E9] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#E2E4E9] bg-[#FAF9F6] text-xs font-semibold text-[#4A5568]">
              <tr>
                <th className="px-5 py-3.5">Loại tờ khai / Báo cáo</th>
                <th className="px-5 py-3.5">Kỳ kê khai</th>
                <th className="px-5 py-3.5">Thời hạn nộp quy định</th>
                <th className="px-5 py-3.5">Lưu ý quan trọng</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1EC] text-[#2D3748]">
              {TAX_FILING_DEADLINES.map((row) => {
                const isAbolished = row.report.includes('Đã bãi bỏ');
                return (
                  <tr key={row.report} className={isAbolished ? 'bg-[#FAF9F6] text-[#64748B]' : ''}>
                    <td className={`px-5 py-3.5 font-medium ${isAbolished ? 'text-[#64748B]' : 'text-[#0B1628]'}`}>
                      {row.report}
                    </td>
                    <td className="px-5 py-3.5 text-xs text-[#64748B]">{row.cadence}</td>
                    <td className="px-5 py-3.5 font-medium tabular-nums">{row.deadline}</td>
                    <td className="px-5 py-3.5 text-xs text-[#4A5568]">{row.note}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      {/* 4-Step Tax Compliance Workflow */}
      <section className="py-8">
        <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
          Quy trình kế toán thuế 4 bước khép kín
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TAX_COMPLIANCE_STEPS.map((s) => (
            <div key={s.step} className="rounded-lg border border-[#E2E4E9] bg-white p-5">
              <p className="font-mono text-sm font-medium text-[#9A7B3E]">{s.step}</p>
              <h3 className="mt-2 text-base font-semibold text-[#0B1628]">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
