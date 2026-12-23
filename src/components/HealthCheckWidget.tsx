import { useState } from 'react';
import { ArrowRight, CheckCircle2, RotateCcw } from 'lucide-react';
import { HEALTH_CHECK_PACKAGES, HEALTH_CHECK_QUESTIONS } from '../data/legalData';
import type { HealthCheckPackage, RiskLevel } from '../types/legal';
import { evaluateHealthCheck, formatVnd, isValidEmail, isValidVnPhone } from '../utils/legalLogic';

interface HealthCheckWidgetProps {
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

export function HealthCheckWidget({ onSelectPackage, onSaveLead }: HealthCheckWidgetProps) {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [leadError, setLeadError] = useState('');
  const [leadSaved, setLeadSaved] = useState(false);
  const [saving, setSaving] = useState(false);

  const answeredCount = Object.keys(answers).length;
  const totalQuestions = HEALTH_CHECK_QUESTIONS.length;
  const allAnswered = answeredCount === totalQuestions;
  const result = evaluateHealthCheck(answers);
  const recommendedPkg =
    HEALTH_CHECK_PACKAGES.find((p) => p.id === result.recommendedPackageId) ?? HEALTH_CHECK_PACKAGES[1];

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
    setLeadSaved(false);
    setLeadError('');
  };

  const handleLeadSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadError('');
    if (companyName.trim().length < 2 || contactName.trim().length < 2) {
      setLeadError('Vui lòng nhập đầy đủ tên doanh nghiệp và người liên hệ.');
      return;
    }
    if (!isValidEmail(email)) {
      setLeadError('Địa chỉ email không hợp lệ.');
      return;
    }
    if (!isValidVnPhone(phone)) {
      setLeadError('Số điện thoại không đúng định dạng Việt Nam.');
      return;
    }

    setSaving(true);
    try {
      await onSaveLead({
        companyName: companyName.trim(),
        contactName: contactName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        packageInterest: recommendedPkg.name,
        riskScore: result.overallScore,
        riskLevel: result.riskLevel,
      });
      setLeadSaved(true);
    } catch (err) {
      setLeadError(err instanceof Error ? err.message : 'Không thể lưu báo cáo lúc này.');
    } finally {
      setSaving(false);
    }
  };

  const riskTone =
    result.riskLevel === 'thap'
      ? 'text-[#0F766E] border-[#0F766E]/30 bg-[#0F766E]/5'
      : result.riskLevel === 'trung_binh'
      ? 'text-[#B45309] border-[#B45309]/30 bg-[#B45309]/5'
      : 'text-[#B91C1C] border-[#B91C1C]/30 bg-[#B91C1C]/5';

  return (
    <div className="rounded-lg border border-[#E2E4E9] bg-white p-6 sm:p-8">
      <div className="flex flex-col gap-2 border-b border-[#E2E4E9] pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h3 className="font-editorial text-2xl font-bold text-[#0B1628]">
            Chẩn đoán nhanh sức khỏe pháp lý doanh nghiệp
          </h3>
          <p className="mt-1 text-sm text-[#4A5568]">
            Hoàn thành 5 câu hỏi trọng yếu để xác định mức độ rủi ro và gói rà soát phù hợp.
          </p>
        </div>
        <p className="font-mono text-xs text-[#64748B] tabular-nums whitespace-nowrap shrink-0">
          Đã trả lời {answeredCount}/{totalQuestions}
        </p>
      </div>

      {!submitted ? (
        <div className="mt-6 space-y-6">
          {HEALTH_CHECK_QUESTIONS.map((q, idx) => (
            <fieldset key={q.id} className="space-y-3 border-b border-[#F3F1EC] pb-5 last:border-b-0">
              <legend className="text-sm font-semibold text-[#0B1628]">
                <span className="mr-2 font-mono text-[#9A7B3E]">0{idx + 1}.</span>
                {q.question}
                <span className="ml-2 text-xs font-normal text-[#64748B]">({q.domain})</span>
              </legend>
              <div className="grid gap-2.5 md:grid-cols-3">
                {q.options.map((opt) => {
                  const selected = answers[q.id] === opt.score;
                  return (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [q.id]: opt.score }))}
                      aria-pressed={selected}
                      className={`cursor-pointer rounded-md border p-3.5 text-left text-sm leading-snug transition-colors ${
                        selected
                          ? 'border-[#0B1628] bg-[#0B1628] text-white'
                          : 'border-[#E2E4E9] bg-[#FAF9F6] text-[#2D3748] hover:border-[#9A7B3E]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </fieldset>
          ))}

          <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
            <p className="text-xs text-[#64748B]">
              Kết quả chỉ mang tính sàng lọc sơ bộ, không thay thế báo cáo thẩm định của luật sư.
            </p>
            <button
              type="button"
              disabled={!allAnswered}
              onClick={() => setSubmitted(true)}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#9A7B3E] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#87682F] disabled:cursor-not-allowed disabled:opacity-45 whitespace-nowrap shrink-0"
            >
              Xem kết quả chẩn đoán
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      ) : (
        <div className="mt-6 grid gap-8 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-6">
            <div className={`rounded-lg border p-5 ${riskTone}`}>
              <div className="flex items-baseline justify-between gap-4">
                <p className="text-sm font-semibold">Chỉ số an toàn pháp lý: {result.riskLabel}</p>
                <p className="font-mono text-3xl font-bold tabular-nums">{result.overallScore}/100</p>
              </div>
              <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-black/10">
                <div
                  className="h-full bg-current transition-all duration-300"
                  style={{ width: `${result.overallScore}%` }}
                />
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[#2D3748]">{result.summary}</p>
            </div>

            <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
              <p className="text-xs font-medium text-[#64748B]">Gói khám được khuyến nghị</p>
              <p className="mt-1 font-editorial text-xl font-bold text-[#0B1628]">{recommendedPkg.name}</p>
              <p className="mt-1 font-mono text-lg font-semibold text-[#9A7B3E] tabular-nums">
                {formatVnd(recommendedPkg.priceVnd)}
              </p>
              <p className="mt-1 text-xs text-[#4A5568]">
                {recommendedPkg.auditScope} · {recommendedPkg.turnaround}
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onSelectPackage(recommendedPkg)}
                  className="cursor-pointer rounded-md bg-[#0B1628] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557]"
                >
                  Đăng ký &amp; Thanh toán gói này
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E2E4E9] bg-white px-4 py-2.5 text-sm font-medium text-[#2D3748] hover:bg-[#F3F1EC]"
                >
                  <RotateCcw className="h-4 w-4" />
                  Đánh giá lại
                </button>
              </div>
            </div>
          </div>

          <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5 lg:col-span-6">
            {leadSaved ? (
              <div className="flex h-full flex-col items-start justify-center space-y-3 py-6">
                <CheckCircle2 className="h-8 w-8 text-[#0F766E]" />
                <p className="text-lg font-semibold text-[#0B1628]">Đã tiếp nhận hồ sơ vào CRM</p>
                <p className="text-sm leading-relaxed text-[#4A5568]">
                  Đội ngũ luật sư doanh nghiệp Moonro Legal đã nhận bản tóm tắt rủi ro của{' '}
                  <strong>{companyName}</strong> và sẽ liên hệ tư vấn trong 2 giờ làm việc.
                </p>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="space-y-3.5" noValidate>
                <p className="text-base font-semibold text-[#0B1628]">
                  Nhận bản đề xuất khắc phục chi tiết (miễn phí)
                </p>
                <p className="text-xs text-[#4A5568]">
                  Thông tin được chuyển thẳng vào hệ thống CRM bảo mật để luật sư chuẩn bị phương án.
                </p>
                <input
                  type="text"
                  value={companyName}
                  onChange={(e) => setCompanyName(e.target.value)}
                  placeholder="Tên doanh nghiệp *"
                  aria-label="Tên doanh nghiệp"
                  className="w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <input
                    type="text"
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="Họ tên liên hệ *"
                    aria-label="Họ tên liên hệ"
                    className="w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Số điện thoại *"
                    aria-label="Số điện thoại"
                    className="w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                </div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email doanh nghiệp *"
                  aria-label="Email doanh nghiệp"
                  className="w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
                {leadError && (
                  <p role="alert" className="text-xs text-[#B91C1C]">
                    {leadError}
                  </p>
                )}
                <button
                  type="submit"
                  disabled={saving}
                  className="w-full cursor-pointer rounded-md bg-[#9A7B3E] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#87682F] disabled:opacity-60"
                >
                  {saving ? 'Đang gửi...' : 'Gửi báo cáo & Nhận tư vấn'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
