import { Check } from 'lucide-react';
import { ASSETS, HEALTH_CHECK_PACKAGES } from '../data/legalData';
import type { HealthCheckPackage, RiskLevel } from '../types/legal';
import { formatVnd } from '../utils/legalLogic';
import { HealthCheckWidget } from './HealthCheckWidget';
import { SafeImage } from './SafeImage';

interface HealthCheckPageProps {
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
}

const PROCESS_STEPS = [
  {
    step: '01.',
    title: 'Tiếp nhận & Ký NDA',
    desc: 'Ký thỏa thuận bảo mật hai chiều và mở thư mục hồ sơ mã hóa riêng cho doanh nghiệp.',
  },
  {
    step: '02.',
    title: 'Thẩm định đa tầng',
    desc: 'Đội ngũ luật sư rà soát điều lệ, hợp đồng, lao động, thuế và dữ liệu cá nhân theo checklist.',
  },
  {
    step: '03.',
    title: 'Bản đồ rủi ro Đỏ, Vàng, Xanh',
    desc: 'Báo cáo định lượng điểm nóng pháp lý, viện dẫn chính xác điều luật và mức phạt dự kiến.',
  },
  {
    step: '04.',
    title: 'Họp giải pháp cùng Ban lãnh đạo',
    desc: 'Bàn giao bộ mẫu khắc phục và trực tiếp đồng hành xử lý các hạng mục ưu tiên cao nhất.',
  },
];

export function HealthCheckPage({ onSelectPackage, onSaveLead }: HealthCheckPageProps) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="grid items-stretch gap-8 border-b border-[#E2E4E9] pb-12 lg:grid-cols-12">
        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-sm font-medium text-[#9A7B3E]">Giải pháp phòng ngừa rủi ro trọng điểm</p>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-[#0B1628] sm:text-5xl">
            Khám sức khỏe pháp lý doanh nghiệp
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#4A5568]">
            Một kỳ rà soát độc lập giúp Hội đồng Quản trị nhìn rõ mọi điểm yếu pháp lý tiềm ẩn trong hồ sơ doanh nghiệp, hợp đồng thương mại, quan hệ lao động, nghĩa vụ thuế và bảo mật dữ liệu.
          </p>
        </div>
        <div className="lg:col-span-5">
          <div className="h-full overflow-hidden rounded-lg border border-[#E2E4E9]">
            <SafeImage
              src={ASSETS.healthCheckReview}
              alt="Luật sư thẩm định hồ sơ khám sức khỏe pháp lý doanh nghiệp"
              className="h-64 w-full object-cover lg:h-full"
            />
          </div>
        </div>
      </div>

      {/* 3 Package Cards */}
      <section className="py-12">
        <div className="grid gap-6 lg:grid-cols-3">
          {HEALTH_CHECK_PACKAGES.map((pkg) => (
            <article
              key={pkg.id}
              className={`flex flex-col justify-between rounded-lg border p-6 sm:p-7 ${
                pkg.highlighted
                  ? 'border-[#0B1628] bg-[#0B1628] text-white'
                  : 'border-[#E2E4E9] bg-white text-[#0B1628]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className={pkg.highlighted ? 'text-[#B5944E]' : 'text-[#9A7B3E]'}>
                    {pkg.auditScope}
                  </span>
                  {pkg.badgeLabel && <span className="font-semibold text-[#B5944E]">{pkg.badgeLabel}</span>}
                </div>
                <h2 className="font-editorial mt-3 text-2xl font-bold">{pkg.name}</h2>
                <p className={`mt-1.5 text-sm ${pkg.highlighted ? 'text-[#CBD2D9]' : 'text-[#4A5568]'}`}>
                  {pkg.audience}
                </p>
                <div className="mt-6 border-y border-current/15 py-4">
                  <p className="font-mono text-2xl font-bold tabular-nums sm:text-3xl">
                    {formatVnd(pkg.priceVnd)}
                  </p>
                  <p className={`mt-1 text-xs ${pkg.highlighted ? 'text-[#CBD2D9]' : 'text-[#64748B]'}`}>
                    {pkg.billingCycle} · Thời gian {pkg.turnaround}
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
                Chọn gói &amp; Thanh toán
              </button>
            </article>
          ))}
        </div>
      </section>

      {/* 4-Step Audit Methodology */}
      <section className="py-10">
        <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
          Quy trình thẩm định 4 bước minh bạch
        </h2>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {PROCESS_STEPS.map((s) => (
            <div key={s.step} className="rounded-lg border border-[#E2E4E9] bg-white p-5">
              <p className="font-mono text-sm font-medium text-[#9A7B3E]">{s.step}</p>
              <h3 className="mt-2 text-base font-semibold text-[#0B1628]">{s.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Comparison Matrix */}
      <section className="py-10">
        <h2 className="font-editorial text-2xl font-bold text-[#0B1628] sm:text-3xl">
          So sánh phạm vi rà soát
        </h2>
        <div className="mt-5 overflow-x-auto rounded-lg border border-[#E2E4E9] bg-white">
          <table className="w-full min-w-[640px] text-left text-sm">
            <thead className="border-b border-[#E2E4E9] bg-[#FAF9F6] text-xs font-semibold text-[#4A5568]">
              <tr>
                <th className="px-5 py-3.5">Hạng mục kiểm toán</th>
                <th className="px-5 py-3.5">Nền tảng SME</th>
                <th className="px-5 py-3.5">Khám tổng thể</th>
                <th className="px-5 py-3.5">M&amp;A &amp; Tập đoàn</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#F3F1EC] text-[#2D3748]">
              <tr>
                <td className="px-5 py-3 font-medium">Số lượng đầu mục</td>
                <td className="px-5 py-3 font-mono tabular-nums">25 mục</td>
                <td className="px-5 py-3 font-mono tabular-nums">60 mục</td>
                <td className="px-5 py-3 font-mono tabular-nums">110+ mục</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">Hợp đồng thương mại rà soát</td>
                <td className="px-5 py-3 font-mono tabular-nums">05 mẫu</td>
                <td className="px-5 py-3 font-mono tabular-nums">15 mẫu</td>
                <td className="px-5 py-3">Toàn bộ giao dịch trọng yếu</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">Tuân thủ NĐ 13/2023 (Dữ liệu cá nhân)</td>
                <td className="px-5 py-3">Kiểm tra sơ bộ</td>
                <td className="px-5 py-3 font-medium text-[#0F766E]">Rà soát đầy đủ</td>
                <td className="px-5 py-3 font-medium text-[#0F766E]">Rà soát &amp; lập DPIA</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">Ngôn ngữ báo cáo</td>
                <td className="px-5 py-3">Tiếng Việt</td>
                <td className="px-5 py-3">Tiếng Việt</td>
                <td className="px-5 py-3">Song ngữ Việt, Anh</td>
              </tr>
              <tr>
                <td className="px-5 py-3 font-medium">Giờ tư vấn Luật sư kèm theo</td>
                <td className="px-5 py-3 font-mono tabular-nums">02 giờ</td>
                <td className="px-5 py-3 font-mono tabular-nums">05 giờ (Partner)</td>
                <td className="px-5 py-3">Đồng hành ưu tiên 24/7</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Diagnostic */}
      <section className="pt-8">
        <HealthCheckWidget onSelectPackage={onSelectPackage} onSaveLead={onSaveLead} />
      </section>
    </div>
  );
}
