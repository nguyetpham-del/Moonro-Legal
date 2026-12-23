import { useState } from 'react';
import { CheckCircle2, CreditCard, Lock, QrCode, ShieldCheck, X } from 'lucide-react';
import type { HealthCheckPackage, OrderRecord, PaymentMethod } from '../types/legal';
import {
  buildReferenceCode,
  calculateOrderPricing,
  formatVnd,
  isValidEmail,
  isValidTaxCode,
  isValidVnPhone,
} from '../utils/legalLogic';

interface CheckoutModalProps {
  selectedPackage: HealthCheckPackage | null;
  onClose: () => void;
  onConfirmOrder: (order: Omit<OrderRecord, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  isAuthenticated: boolean;
  defaultEmail?: string;
  defaultName?: string;
}

function DeterministicQrSvg({ seed }: { seed: string }) {
  const size = 21;
  const cells: { x: number; y: number }[] = [];
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i += 1) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r: number, c: number) =>
    (r < 7 && c < 7) || (r < 7 && c >= size - 7) || (r >= size - 7 && c < 7);

  for (let r = 0; r < size; r += 1) {
    for (let c = 0; c < size; c += 1) {
      if (isFinder(r, c)) {
        const lr = r >= size - 7 ? r - (size - 7) : r;
        const lc = c >= size - 7 ? c - (size - 7) : c;
        const border = lr === 0 || lr === 6 || lc === 0 || lc === 6;
        const center = lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4;
        if (border || center) cells.push({ x: c, y: r });
      } else {
        const bit = ((hash ^ (r * 31 + c * 17)) >>> ((r + c) % 16)) & 1;
        if (bit === 1) cells.push({ x: c, y: r });
      }
    }
  }

  return (
    <svg
      viewBox={`0 0 ${size} ${size}`}
      className="h-36 w-36 rounded-md border border-[#E2E4E9] bg-white p-2"
      aria-label={`Mã QR chuyển khoản ${seed}`}
    >
      {cells.map((cell, idx) => (
        <rect key={idx} x={cell.x} y={cell.y} width={0.95} height={0.95} fill="#0B1628" />
      ))}
    </svg>
  );
}

export function CheckoutModal({
  selectedPackage,
  onClose,
  onConfirmOrder,
  isAuthenticated,
  defaultEmail = '',
  defaultName = '',
}: CheckoutModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState(defaultName);
  const [email, setEmail] = useState(defaultEmail);
  const [phone, setPhone] = useState('');
  const [taxCode, setTaxCode] = useState('');
  const [discountInput, setDiscountInput] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState('');
  const [discountMessage, setDiscountMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('vietqr');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [completedOrder, setCompletedOrder] = useState<{
    orderCode: string;
    totalAmount: number;
    paymentMethod: PaymentMethod;
  } | null>(null);

  if (!selectedPackage) return null;

  const pricing = calculateOrderPricing(selectedPackage.priceVnd, appliedDiscount);

  const handleApplyDiscount = () => {
    const check = calculateOrderPricing(selectedPackage.priceVnd, discountInput);
    if (check.discountAmount > 0) {
      setAppliedDiscount(check.discountCode);
      setDiscountMessage(`Đã áp dụng mã ${check.discountCode} (-${formatVnd(check.discountAmount)})`);
    } else {
      setAppliedDiscount('');
      setDiscountMessage('Mã ưu đãi không hợp lệ. Thử: MOONRO10 hoặc SME2026');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (companyName.trim().length < 2) {
      setError('Vui lòng nhập tên doanh nghiệp.');
      return;
    }
    if (contactName.trim().length < 2) {
      setError('Vui lòng nhập họ tên người liên hệ.');
      return;
    }
    if (!isValidEmail(email)) {
      setError('Địa chỉ email doanh nghiệp không hợp lệ.');
      return;
    }
    if (!isValidVnPhone(phone)) {
      setError('Số điện thoại không đúng định dạng Việt Nam (ví dụ 0901234567).');
      return;
    }
    if (!isValidTaxCode(taxCode)) {
      setError('Mã số thuế cần gồm 10 chữ số (hoặc 10-3 số cho chi nhánh).');
      return;
    }

    const orderCode = buildReferenceCode('MR', Date.now());
    setSubmitting(true);
    try {
      await onConfirmOrder({
        orderCode,
        companyName: companyName.trim(),
        contactName: contactName.trim(),
        email: email.trim(),
        phone: phone.trim(),
        taxCode: taxCode.trim(),
        packageId: selectedPackage.id,
        packageName: selectedPackage.name,
        subtotal: pricing.subtotal,
        discountCode: pricing.discountCode,
        discountAmount: pricing.discountAmount,
        vatAmount: pricing.vatAmount,
        totalAmount: pricing.totalAmount,
        paymentMethod,
        paymentStatus: 'cho_thanh_toan',
      });
      setCompletedOrder({
        orderCode,
        totalAmount: pricing.totalAmount,
        paymentMethod,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Không thể khởi tạo đơn hàng. Vui lòng thử lại.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="checkout-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1628]/70 p-4 backdrop-blur-xs"
    >
      <div className="relative max-h-[92vh] w-full max-w-3xl overflow-y-auto rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] shadow-xl">
        <div className="sticky top-0 flex items-center justify-between border-b border-[#E2E4E9] bg-[#FAF9F6] px-6 py-4">
          <div>
            <h2 id="checkout-title" className="font-editorial text-xl font-bold text-[#0B1628]">
              {completedOrder ? 'Xác nhận đơn hàng dịch vụ pháp lý' : 'Thanh toán trực tuyến an toàn'}
            </h2>
            <p className="text-xs text-[#4A5568]">{selectedPackage.name}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ thanh toán"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-[#E2E4E9] text-[#4A5568] hover:bg-[#F3F1EC] hover:text-[#0B1628]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6">
          {completedOrder ? (
            <div className="space-y-6">
              <div className="flex flex-col items-start gap-4 rounded-lg border border-[#0F766E]/25 bg-[#0F766E]/5 p-5 sm:flex-row sm:items-center">
                <CheckCircle2 className="h-8 w-8 shrink-0 text-[#0F766E]" />
                <div>
                  <p className="text-base font-semibold text-[#0B1628]">
                    Đơn hàng {completedOrder.orderCode} đã được ghi nhận
                  </p>
                  <p className="mt-1 text-sm text-[#4A5568]">
                    {isAuthenticated
                      ? 'Hồ sơ đơn hàng và liên hệ đã được đồng bộ vào quản trị CRM bảo mật trên đám mây.'
                      : 'Thông tin đơn hàng đã được lưu tạm trong phiên hiện tại. Đăng nhập Google ở mục Quản trị CRM để đồng bộ lâu dài.'}
                  </p>
                </div>
              </div>

              <div className="grid gap-6 sm:grid-cols-2">
                <div className="flex flex-col items-center justify-center rounded-lg border border-[#E2E4E9] bg-white p-5 text-center">
                  <DeterministicQrSvg seed={`${completedOrder.orderCode}-${completedOrder.totalAmount}`} />
                  <p className="mt-3 text-xs font-medium text-[#0B1628]">
                    Mã chuyển khoản VietQR mô phỏng
                  </p>
                  <p className="mt-1 font-mono text-xs text-[#4A5568]">
                    Nội dung: MOONRO {completedOrder.orderCode}
                  </p>
                </div>

                <div className="space-y-3 rounded-lg border border-[#E2E4E9] bg-white p-5 text-sm">
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F3F1EC] pb-2.5">
                    <span className="shrink-0 text-[#4A5568]">Mã đơn hàng</span>
                    <span className="text-right font-mono font-medium text-[#0B1628]">{completedOrder.orderCode}</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F3F1EC] pb-2.5">
                    <span className="shrink-0 text-[#4A5568]">Ngân hàng</span>
                    <span className="text-right font-medium text-[#0B1628]">Vietcombank — CN Hà Nội</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F3F1EC] pb-2.5">
                    <span className="shrink-0 text-[#4A5568]">Chủ tài khoản</span>
                    <span className="text-right font-medium text-[#0B1628]">CÔNG TY LUẬT MOONRO LEGAL</span>
                  </div>
                  <div className="flex items-baseline justify-between gap-4 border-b border-[#F3F1EC] pb-2.5">
                    <span className="shrink-0 text-[#4A5568]">Tổng tiền (VAT 8%)</span>
                    <span className="text-right font-semibold text-[#9A7B3E] tabular-nums">
                      {formatVnd(completedOrder.totalAmount)}
                    </span>
                  </div>
                  <p className="pt-1 text-xs leading-relaxed text-[#64748B]">
                    Lưu ý: Đây là quy trình thanh toán mô phỏng trong môi trường trình diễn — hệ thống chưa thực hiện trừ tiền thực tế.
                  </p>
                </div>
              </div>

              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={onClose}
                  className="cursor-pointer rounded-md bg-[#0B1628] px-6 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557]"
                >
                  Hoàn tất
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="grid gap-6 md:grid-cols-12" noValidate>
              <div className="space-y-4 md:col-span-7">
                <div>
                  <label htmlFor="chk-company" className="block text-sm font-medium text-[#0B1628]">
                    Tên doanh nghiệp *
                  </label>
                  <input
                    id="chk-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="Ví dụ: Công ty CP Giải pháp Minh Anh"
                    className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none focus:ring-2 focus:ring-[#9A7B3E]/20"
                    required
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="chk-contact" className="block text-sm font-medium text-[#0B1628]">
                      Người đại diện / Liên hệ *
                    </label>
                    <input
                      id="chk-contact"
                      type="text"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Nguyễn Văn A"
                      className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none focus:ring-2 focus:ring-[#9A7B3E]/20"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-phone" className="block text-sm font-medium text-[#0B1628]">
                      Số điện thoại *
                    </label>
                    <input
                      id="chk-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0901234567"
                      className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none focus:ring-2 focus:ring-[#9A7B3E]/20"
                      required
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label htmlFor="chk-email" className="block text-sm font-medium text-[#0B1628]">
                      Email nhận hóa đơn *
                    </label>
                    <input
                      id="chk-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="phapche@congty.vn"
                      className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none focus:ring-2 focus:ring-[#9A7B3E]/20"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="chk-tax" className="block text-sm font-medium text-[#0B1628]">
                      Mã số thuế (xuất VAT)
                    </label>
                    <input
                      id="chk-tax"
                      type="text"
                      value={taxCode}
                      onChange={(e) => setTaxCode(e.target.value)}
                      placeholder="0312345678"
                      className="mt-1.5 w-full rounded-md border border-[#D1D5DB] bg-white px-3.5 py-2.5 text-sm font-mono text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none focus:ring-2 focus:ring-[#9A7B3E]/20"
                    />
                  </div>
                </div>

                <fieldset className="pt-2">
                  <legend className="text-sm font-medium text-[#0B1628]">Phương thức thanh toán</legend>
                  <div className="mt-2 grid gap-2.5 sm:grid-cols-3">
                    {[
                      { id: 'vietqr' as PaymentMethod, label: 'VietQR 24/7', icon: QrCode },
                      { id: 'napas' as PaymentMethod, label: 'Thẻ ATM / Napas', icon: CreditCard },
                      { id: 'visa_mastercard' as PaymentMethod, label: 'Visa / Master', icon: Lock },
                    ].map(({ id, label, icon: Icon }) => {
                      const active = paymentMethod === id;
                      return (
                        <button
                          key={id}
                          type="button"
                          onClick={() => setPaymentMethod(id)}
                          aria-pressed={active}
                          className={`flex cursor-pointer flex-col items-center gap-1.5 rounded-md border px-3 py-3 text-xs font-medium transition-colors ${
                            active
                              ? 'border-[#0B1628] bg-[#0B1628] text-white'
                              : 'border-[#E2E4E9] bg-white text-[#4A5568] hover:border-[#9A7B3E]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                          <span className="whitespace-nowrap">{label}</span>
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                {error && (
                  <p role="alert" className="rounded-md border border-[#B91C1C]/30 bg-[#B91C1C]/5 px-3.5 py-2.5 text-sm text-[#B91C1C]">
                    {error}
                  </p>
                )}
              </div>

              <div className="flex flex-col justify-between rounded-lg border border-[#E2E4E9] bg-white p-5 md:col-span-5">
                <div className="space-y-4">
                  <div>
                    <p className="text-xs font-medium text-[#64748B]">Gói đã chọn</p>
                    <p className="mt-0.5 text-base font-semibold text-[#0B1628]">{selectedPackage.name}</p>
                    <p className="text-xs text-[#64748B]">
                      {selectedPackage.auditScope} · {selectedPackage.turnaround}
                    </p>
                  </div>

                  <div>
                    <label htmlFor="chk-discount" className="block text-xs font-medium text-[#4A5568]">
                      Mã ưu đãi doanh nghiệp
                    </label>
                    <div className="mt-1.5 flex gap-2">
                      <input
                        id="chk-discount"
                        type="text"
                        value={discountInput}
                        onChange={(e) => setDiscountInput(e.target.value)}
                        placeholder="MOONRO10"
                        className="w-full rounded-md border border-[#D1D5DB] px-3 py-2 text-xs font-mono uppercase text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleApplyDiscount}
                        className="cursor-pointer rounded-md border border-[#0B1628] px-3 py-2 text-xs font-medium text-[#0B1628] hover:bg-[#F3F1EC] whitespace-nowrap shrink-0"
                      >
                        Áp dụng
                      </button>
                    </div>
                    {discountMessage && (
                      <p className="mt-1.5 text-xs text-[#4A5568]">{discountMessage}</p>
                    )}
                  </div>

                  <div className="space-y-2 border-t border-[#E2E4E9] pt-4 text-sm">
                    <div className="flex justify-between text-[#4A5568]">
                      <span>Tạm tính</span>
                      <span className="font-mono tabular-nums">{formatVnd(pricing.subtotal)}</span>
                    </div>
                    {pricing.discountAmount > 0 && (
                      <div className="flex justify-between text-[#0F766E]">
                        <span>Ưu đãi ({pricing.discountCode})</span>
                        <span className="font-mono tabular-nums">-{formatVnd(pricing.discountAmount)}</span>
                      </div>
                    )}
                    <div className="flex justify-between text-[#4A5568]">
                      <span>Thuế GTGT (8%)</span>
                      <span className="font-mono tabular-nums">{formatVnd(pricing.vatAmount)}</span>
                    </div>
                    <div className="flex justify-between border-t border-[#E2E4E9] pt-3 text-base font-semibold text-[#0B1628]">
                      <span>Tổng thanh toán</span>
                      <span className="font-mono text-[#9A7B3E] tabular-nums">
                        {formatVnd(pricing.totalAmount)}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-6 space-y-3">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full cursor-pointer rounded-md bg-[#0B1628] px-4 py-3 text-sm font-medium text-white transition-colors hover:bg-[#1D3557] disabled:opacity-60"
                  >
                    {submitting ? 'Đang khởi tạo...' : 'Xác nhận đặt gói & Tạo mã thanh toán'}
                  </button>
                  <div className="flex items-start gap-2 text-xs text-[#64748B]">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7B3E]" />
                    <span>Bảo mật thông tin doanh nghiệp theo thỏa thuận NDA. Môi trường thử nghiệm chưa thu phí thật.</span>
                  </div>
                </div>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
