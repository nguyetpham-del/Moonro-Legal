import { useState } from 'react';
import {
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Factory,
  Image as ImageIcon,
  Info,
  Phone,
  Store,
  X,
} from 'lucide-react';
import {
  ACCOUNTING_HOTLINES,
  ACCOUNTING_INCLUDED_SERVICES,
  ACCOUNTING_REFERENCE_PRICE_TABLES,
  type AccountingPriceCategory,
} from '../data/legalData';
import { SafeImage } from './SafeImage';

interface AccountingPriceTableProps {
  onScrollToQuoteForm: () => void;
}

const CATEGORY_ICON: Record<AccountingPriceCategory['id'], typeof Store> = {
  trading: Store,
  service: Briefcase,
  manufacturing: Factory,
};

export function AccountingPriceTable({ onScrollToQuoteForm }: AccountingPriceTableProps) {
  const [activeId, setActiveId] = useState<AccountingPriceCategory['id']>('trading');
  const [showPosters, setShowPosters] = useState(false);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  const activeCategory =
    ACCOUNTING_REFERENCE_PRICE_TABLES.find((c) => c.id === activeId) ??
    ACCOUNTING_REFERENCE_PRICE_TABLES[0];
  const ActiveIcon = CATEGORY_ICON[activeCategory.id];

  return (
    <section
      id="bang-gia-ke-toan"
      className="mt-10 scroll-mt-20 overflow-hidden rounded-lg border border-[#E2E4E9] bg-white"
    >
      {/* Header & Reference Price Notice */}
      <div className="border-b border-[#E2E4E9] bg-[#FAF9F6] px-5 py-6 sm:px-8">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-[#9A7B3E]">
              Moonro Accounting · Linh hoạt · Minh bạch · Tận tâm
            </p>
            <h3 className="font-editorial mt-1.5 text-2xl font-bold text-[#0B1628] sm:text-3xl">
              Bảng giá chi tiết theo số lượng hóa đơn
            </h3>
          </div>
          <button
            type="button"
            onClick={onScrollToQuoteForm}
            className="inline-flex cursor-pointer items-center justify-center rounded-md bg-[#0B1628] px-4 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D3557] whitespace-nowrap self-start lg:self-auto"
          >
            Trao đổi riêng để nhận báo giá
          </button>
        </div>

        {/* Prominent disclaimer per user instruction */}
        <div className="mt-5 flex items-start gap-3 rounded-md border border-[#9A7B3E]/40 bg-[#9A7B3E]/10 px-4 py-3.5 text-sm leading-relaxed text-[#0B1628]">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7B3E]" aria-hidden="true" />
          <div className="space-y-1">
            <p>
              <strong className="font-semibold">Lưu ý quan trọng:</strong> Bảng giá dưới đây chỉ là{' '}
              <strong className="font-semibold">mức giá tham khảo chung</strong>. Để có mức giá chính
              xác (tăng hoặc giảm) phù hợp với từng hộ kinh doanh và doanh nghiệp, chúng ta cần trao
              đổi riêng để hiểu rõ đặc thù hoạt động và nhu cầu thực tế của nhau hơn.
            </p>
            <p className="font-medium text-[#0B1628]">
              Moonro Legal tư vấn minh bạch cái nào chính sách đã bỏ, đã thêm, không vẽ thêm để báo giá khách hàng.
            </p>
          </div>
        </div>
      </div>

      {/* Category Switcher Tabs */}
      <div className="px-5 pt-6 sm:px-8">
        <div
          role="tablist"
          aria-label="Chọn nhóm ngành dịch vụ kế toán"
          className="grid grid-cols-1 gap-2 sm:grid-cols-3"
        >
          {ACCOUNTING_REFERENCE_PRICE_TABLES.map((cat) => {
            const Icon = CATEGORY_ICON[cat.id];
            const isActive = cat.id === activeId;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveId(cat.id)}
                className={`flex cursor-pointer items-center justify-center gap-2 rounded-md border px-4 py-3 text-sm font-semibold transition-colors ${
                  isActive
                    ? 'border-[#0B1628] bg-[#0B1628] text-white'
                    : 'border-[#E2E4E9] bg-[#FAF9F6] text-[#2D3748] hover:border-[#9A7B3E] hover:text-[#0B1628]'
                }`}
              >
                <Icon className={`h-4 w-4 shrink-0 ${isActive ? 'text-[#B5944E]' : 'text-[#9A7B3E]'}`} />
                <span>
                  {cat.order}. {cat.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Active Price Table */}
        <div className="mt-6 overflow-hidden rounded-lg border border-[#E2E4E9]">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#0B1628] text-white">
              <tr>
                <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                  Số lượng hóa đơn bán ra / quý
                </th>
                <th scope="col" className="px-4 py-3.5 font-semibold sm:px-5">
                  Giá theo quý
                </th>
                <th scope="col" className="hidden px-5 py-3.5 font-semibold sm:table-cell">
                  Tương đương / tháng
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2E4E9]">
              {activeCategory.rows.map((row, idx) => {
                const isLastRow = idx === activeCategory.rows.length - 1;
                return (
                  <tr
                    key={row.invoices}
                    className={idx % 2 === 0 ? 'bg-white' : 'bg-[#FAF9F6]'}
                  >
                    <td className="px-4 py-3 font-medium text-[#0B1628] sm:px-5">{row.invoices}</td>
                    {row.monthlyEquivalent ? (
                      <>
                        <td className="px-4 py-3 sm:px-5">
                          <span className="font-mono font-semibold text-[#0B1628] tabular-nums">
                            {row.quarterlyPrice}
                          </span>
                          <span className="mt-0.5 block font-mono text-xs text-[#64748B] tabular-nums sm:hidden">
                            ({row.monthlyEquivalent})
                          </span>
                        </td>
                        <td className="hidden px-5 py-3 font-mono text-[#4A5568] tabular-nums sm:table-cell">
                          ({row.monthlyEquivalent})
                        </td>
                      </>
                    ) : (
                      <td
                        colSpan={2}
                        className={`px-4 py-3 font-medium sm:px-5 ${
                          isLastRow
                            ? 'text-[#9A7B3E]'
                            : 'font-mono font-semibold text-[#0B1628] tabular-nums'
                        }`}
                      >
                        {row.quarterlyPrice}
                      </td>
                    )}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <p className="mt-2.5 text-xs italic text-[#64748B]">
          * Lưu ý: Số lượng hóa đơn được tính dựa trên hóa đơn bán ra phát sinh trong quý.
        </p>

        {/* Applicable Business Types + Included Services */}
        <div className="mt-6 grid gap-5 md:grid-cols-2">
          <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-[#0B1628]">
              <ActiveIcon className="h-4 w-4 text-[#9A7B3E]" />
              {activeCategory.applicableTypesHeading}
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#2D3748]">
              {activeCategory.applicableTypes.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B3E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] p-5">
            <h4 className="flex items-center gap-2 text-sm font-semibold text-[#0B1628]">
              <CheckCircle2 className="h-4 w-4 text-[#0F766E]" />
              Giá này đã bao gồm:
            </h4>
            <ul className="mt-3 space-y-2 text-sm text-[#2D3748]">
              {ACCOUNTING_INCLUDED_SERVICES.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#0F766E]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Toggle Original Uploaded Price Sheet Posters */}
        <div className="mt-6 border-t border-[#E2E4E9] pt-5 pb-6">
          <button
            type="button"
            onClick={() => setShowPosters((prev) => !prev)}
            className="inline-flex cursor-pointer items-center gap-2 text-sm font-medium text-[#0B1628] hover:text-[#9A7B3E]"
          >
            <ImageIcon className="h-4 w-4 text-[#9A7B3E]" />
            <span>{showPosters ? 'Ẩn ảnh bảng giá gốc' : 'Xem ảnh bảng giá gốc (Moonro Accounting)'}</span>
            {showPosters ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showPosters && (
            <div className="mt-4 grid gap-4 sm:grid-cols-3">
              {ACCOUNTING_REFERENCE_PRICE_TABLES.map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setLightboxImage({ src: cat.posterImage, alt: cat.posterAlt })}
                  className="group cursor-pointer overflow-hidden rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] text-left transition-colors hover:border-[#9A7B3E]"
                >
                  <SafeImage
                    src={cat.posterImage}
                    alt={cat.posterAlt}
                    className="h-64 w-full object-cover object-top transition-transform duration-200 group-hover:scale-[1.02]"
                  />
                  <div className="border-t border-[#E2E4E9] px-3 py-2 text-xs font-medium text-[#0B1628]">
                    {cat.order}. {cat.label} (bấm để phóng to)
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Hotline Footer Strip */}
      <div className="border-t border-[#0B1628] bg-[#0B1628] px-5 py-4 text-center text-white sm:px-8">
        <p className="text-xs text-[#E2E8F0] sm:text-sm">
          Mỗi loại hình có đặc thù nghiệp vụ riêng, vì vậy mức giá sẽ được xây dựng phù hợp để đảm
          bảo hiệu quả và chính xác nhất.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm font-semibold">
          <span className="inline-flex items-center gap-1.5 text-[#B5944E]">
            <Phone className="h-4 w-4" />
            Hotline / Zalo:
          </span>
          {ACCOUNTING_HOTLINES.map((contact, idx) => (
            <span key={contact.tel} className="inline-flex items-center gap-1.5">
              <a
                href={`tel:${contact.tel}`}
                className="font-mono text-white underline decoration-[#B5944E]/60 underline-offset-4 hover:text-[#B5944E]"
              >
                {contact.phone}
              </a>
              <span className="text-xs font-normal text-[#CBD2D9]">({contact.name})</span>
              {idx < ACCOUNTING_HOTLINES.length - 1 && (
                <span className="ml-2 text-[#64748B]" aria-hidden="true">
                  ·
                </span>
              )}
            </span>
          ))}
        </div>
      </div>

      {/* In-page Lightbox Modal for Poster Images */}
      {lightboxImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxImage.alt}
          onClick={() => setLightboxImage(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1628]/85 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[92vh] max-w-3xl overflow-auto rounded-lg bg-white p-2 shadow-2xl"
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Đóng ảnh bảng giá"
              className="sticky top-2 float-right z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#0B1628] text-white hover:bg-[#1D3557]"
            >
              <X className="h-5 w-5" />
            </button>
            <SafeImage
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              className="block h-auto w-full rounded"
            />
          </div>
        </div>
      )}
    </section>
  );
}
