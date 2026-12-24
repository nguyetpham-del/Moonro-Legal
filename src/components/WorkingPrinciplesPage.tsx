import { useState } from 'react';
import { ArrowLeft, Check, Copy, ExternalLink, Printer, ShieldCheck } from 'lucide-react';
import {
  getPrinciplesShareUrl,
  MOONRO_WORKING_PRINCIPLES,
  WORKING_PRINCIPLES_LAST_UPDATED,
} from '../data/workingPrinciples';

interface WorkingPrinciplesPageProps {
  standalone?: boolean;
  onEnterStandalone?: () => void;
  onExitToHome?: () => void;
}

export function WorkingPrinciplesPage({
  standalone = false,
  onEnterStandalone,
  onExitToHome,
}: WorkingPrinciplesPageProps) {
  const [copied, setCopied] = useState(false);

  const shareUrl = getPrinciplesShareUrl();

  const handleCopyShareLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      const temp = document.createElement('textarea');
      temp.value = shareUrl;
      temp.setAttribute('readonly', '');
      temp.style.position = 'fixed';
      temp.style.opacity = '0';
      document.body.appendChild(temp);
      temp.select();
      document.execCommand('copy');
      document.body.removeChild(temp);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <div
      className={
        standalone
          ? 'min-h-screen bg-[#FAF9F6] px-4 py-10 sm:px-6 sm:py-16 print:bg-white print:py-6'
          : 'mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8 print:py-6'
      }
    >
      <div className={standalone ? 'mx-auto max-w-3xl' : ''}>
        {/* Minimal header bar for standalone read-only view */}
        {standalone && (
          <div className="mb-8 flex items-center justify-between gap-4 border-b border-[#E2E4E9] pb-4 print:hidden">
            <span className="text-lg font-bold tracking-tight text-[#0B1628]">Moonro Legal</span>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleCopyShareLink}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E2E4E9] bg-white px-3 py-1.5 text-xs font-medium text-[#0B1628] transition-colors hover:border-[#9A7B3E]"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-[#15803D]" /> : <Copy className="h-3.5 w-3.5 text-[#9A7B3E]" />}
                {copied ? 'Đã sao chép' : 'Sao chép liên kết'}
              </button>
              <button
                type="button"
                onClick={() => window.print()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#E2E4E9] bg-white px-3 py-1.5 text-xs font-medium text-[#0B1628] transition-colors hover:border-[#9A7B3E]"
              >
                <Printer className="h-3.5 w-3.5 text-[#9A7B3E]" />
                In / Lưu PDF
              </button>
            </div>
          </div>
        )}

        {/* Back link when browsing inside the full site */}
        {!standalone && onExitToHome && (
          <button
            type="button"
            onClick={onExitToHome}
            className="mb-6 inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#4A5568] hover:text-[#0B1628] print:hidden"
          >
            <ArrowLeft className="h-4 w-4" />
            Quay lại trang chủ
          </button>
        )}

        {/* Main document sheet */}
        <article className="rounded-lg border border-[#E2E4E9] bg-white p-6 shadow-sm sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <header className="border-b border-[#E2E4E9] pb-6">
            <div className="flex items-center gap-2 text-sm font-medium text-[#9A7B3E]">
              <ShieldCheck className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Moonro Legal · Pháp Lý Doanh Nghiệp Toàn Diện</span>
            </div>
            <h1 className="mt-2.5 text-2xl font-bold leading-snug text-[#0B1628] sm:text-4xl">
              Nguyên tắc làm việc của Moonro
            </h1>
            <p className="mt-3 text-sm leading-relaxed text-[#4A5568] sm:text-base">
              Tài liệu công khai ghi nhận các cam kết và nguyên tắc làm việc cốt lõi mà Moonro Legal áp dụng với mọi khách hàng.
            </p>
            <p className="mt-3 text-xs text-[#64748B]">
              Cập nhật gần nhất: {WORKING_PRINCIPLES_LAST_UPDATED}
            </p>
          </header>

          <ol className="mt-8 space-y-6">
            {MOONRO_WORKING_PRINCIPLES.map((item) => (
              <li
                key={item.id}
                className="flex gap-4 rounded-md border border-[#E2E4E9] bg-[#FAF9F6] p-5 sm:gap-5 sm:p-6"
              >
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-[#0B1628] text-sm font-bold text-white">
                  {String(item.order).padStart(2, '0')}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="text-base font-bold text-[#0B1628] sm:text-lg">{item.title}</h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#2D3748] sm:text-[15px]">
                    {item.content}
                  </p>
                </div>
              </li>
            ))}
          </ol>

          <footer className="mt-10 border-t border-[#E2E4E9] pt-6 text-xs leading-relaxed text-[#64748B] sm:text-sm">
            <p className="font-semibold text-[#0B1628]">Moonro Legal</p>
            <p className="mt-1">
              Mọi thắc mắc hoặc trao đổi trực tiếp vui lòng liên hệ email nguyetpham@moonro.vn hoặc Hotline 1900 6882.
            </p>
          </footer>
        </article>

        {/* Share controls below sheet when viewed inside the regular website */}
        {!standalone && (
          <div className="mt-6 rounded-lg border border-[#9A7B3E]/40 bg-[#9A7B3E]/10 p-5 print:hidden">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <p className="text-sm font-semibold text-[#0B1628]">
                  Liên kết chia sẻ riêng cho khách hàng (chỉ đọc mục này)
                </p>
                <p className="mt-1 truncate text-xs text-[#4A5568]" title={shareUrl}>
                  {shareUrl}
                </p>
              </div>
              <div className="flex flex-wrap items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCopyShareLink}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0B1628] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#1D3557] whitespace-nowrap"
                >
                  {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                  {copied ? 'Đã sao chép liên kết' : 'Sao chép liên kết'}
                </button>
                {onEnterStandalone && (
                  <button
                    type="button"
                    onClick={onEnterStandalone}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-[#0B1628] bg-white px-4 py-2 text-xs font-medium text-[#0B1628] transition-colors hover:bg-[#F3F1EC] whitespace-nowrap"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    Xem bản chỉ đọc
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
