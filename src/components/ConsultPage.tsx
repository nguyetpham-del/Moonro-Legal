import { useState } from 'react';
import { CheckCircle2, Loader2, Lock, Send, ShieldCheck } from 'lucide-react';
import { ASSETS } from '../data/legalData';
import type { ConsultationTicket, UrgencyLevel } from '../types/legal';
import { buildReferenceCode, isValidEmail } from '../utils/legalLogic';
import { SafeImage } from './SafeImage';

interface ChatMessage {
  role: 'user' | 'assistant';
  content: string;
}

interface ConsultPageProps {
  onCreateTicket: (ticket: Omit<ConsultationTicket, 'id' | 'ownerId' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  isAuthenticated: boolean;
  defaultEmail?: string;
  defaultName?: string;
}

const DOMAINS = [
  'Pháp lý doanh nghiệp',
  'Khám sức khỏe pháp lý',
  'Thành lập doanh nghiệp',
  'Đăng ký sở hữu trí tuệ & thương hiệu',
  'Kế toán & Báo cáo thuế',
  'M&A & Đầu tư',
  'Hợp đồng thương mại',
  'Lao động & Nhân sự',
  'Bảo mật dữ liệu & IP',
];

export function ConsultPage({
  onCreateTicket,
  isAuthenticated,
  defaultEmail = '',
  defaultName = '',
}: ConsultPageProps) {
  const [domain, setDomain] = useState(DOMAINS[0]);
  const [ndaAccepted, setNdaAccepted] = useState(true);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'assistant',
      content:
        'Xin chào Quý khách. Đây là kênh tư vấn pháp lý doanh nghiệp trực tuyến 24/7 của Moonro Legal. Mọi câu hỏi trong phiên này được xử lý phi trạng thái (không lưu lại trên máy chủ AI). Quý khách vui lòng mô tả vấn đề pháp lý cần phân tích.',
    },
  ]);
  const [draftMsg, setDraftMsg] = useState('');
  const [sendingChat, setSendingChat] = useState(false);
  const [chatError, setChatError] = useState('');

  // Lawyer escalation ticket form
  const [clientName, setClientName] = useState(defaultName);
  const [companyName, setCompanyName] = useState('');
  const [email, setEmail] = useState(defaultEmail);
  const [urgency, setUrgency] = useState<UrgencyLevel>('uu_tien');
  const [subject, setSubject] = useState('');
  const [summary, setSummary] = useState('');
  const [ticketError, setTicketError] = useState('');
  const [ticketSaving, setTicketSaving] = useState(false);
  const [ticketCodeDone, setTicketCodeDone] = useState('');

  const handleSendChat = async (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = draftMsg.trim();
    if (!cleaned || sendingChat) return;
    if (!ndaAccepted) {
      setChatError('Vui lòng xác nhận cam kết bảo mật trước khi gửi câu hỏi.');
      return;
    }

    const nextMessages: ChatMessage[] = [...messages, { role: 'user', content: cleaned }];
    setMessages(nextMessages);
    setDraftMsg('');
    setChatError('');
    setSendingChat(true);

    try {
      const response = await fetch('/api/legal/consult', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          domain,
          messages: nextMessages.slice(-8),
        }),
      });
      const data = await response.json();
      if (!response.ok) {
        setChatError(data?.error || 'Không thể kết nối cố vấn trực tuyến lúc này.');
        return;
      }
      setMessages((prev) => [...prev, { role: 'assistant', content: data.reply }]);
    } catch {
      setChatError('Đường truyền tư vấn bị gián đoạn. Vui lòng thử lại hoặc gửi hồ sơ trực tiếp cho luật sư.');
    } finally {
      setSendingChat(false);
    }
  };

  const handleSubmitTicket = async (e: React.FormEvent) => {
    e.preventDefault();
    setTicketError('');
    if (clientName.trim().length < 2) {
      setTicketError('Vui lòng nhập họ tên người yêu cầu.');
      return;
    }
    if (!isValidEmail(email)) {
      setTicketError('Địa chỉ email không hợp lệ.');
      return;
    }
    if (subject.trim().length < 3) {
      setTicketError('Vui lòng nhập tiêu đề vụ việc (tối thiểu 3 ký tự).');
      return;
    }
    if (summary.trim().length < 10) {
      setTicketError('Vui lòng mô tả vắn tắt nội dung vụ việc (tối thiểu 10 ký tự).');
      return;
    }
    if (!ndaAccepted) {
      setTicketError('Vui lòng đồng ý điều khoản bảo mật thông tin NDA.');
      return;
    }

    const ticketCode = buildReferenceCode('TV', Date.now());
    setTicketSaving(true);
    try {
      await onCreateTicket({
        ticketCode,
        clientName: clientName.trim(),
        companyName: companyName.trim(),
        email: email.trim(),
        domain,
        urgency,
        subject: subject.trim(),
        summary: summary.trim(),
        ndaAccepted: true,
        status: 'cho_phan_hoi',
      });
      setTicketCodeDone(ticketCode);
      setSubject('');
      setSummary('');
    } catch (err) {
      setTicketError(err instanceof Error ? err.message : 'Không thể gửi phiếu tư vấn.');
    } finally {
      setTicketSaving(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-6 border-b border-[#E2E4E9] pb-8 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-3xl">
          <p className="text-sm font-medium text-[#9A7B3E]">Bảo mật theo chuẩn NDA</p>
          <h1 className="font-editorial mt-2 text-3xl font-bold text-[#0B1628] sm:text-5xl">
            Tư vấn chuyên gia trực tuyến 24/7
          </h1>
          <p className="mt-3 text-base leading-relaxed text-[#4A5568]">
            Phân tích sơ bộ tức thì cùng hệ thống cố vấn pháp lý 24/7 hoặc chuyển hồ sơ trực tiếp đến Luật sư thành viên phụ trách doanh nghiệp.
          </p>
        </div>

        <div className="flex items-center gap-3 rounded-lg border border-[#E2E4E9] bg-white p-3 shrink-0">
          <SafeImage
            src={ASSETS.lawyerPortrait}
            alt="LS. Phạm Minh Nguyệt — Luật sư Điều hành Moonro Legal"
            className="h-12 w-12 rounded-md object-cover object-top"
          />
          <div className="text-xs">
            <p className="font-semibold text-[#0B1628]">LS. Phạm Minh Nguyệt</p>
            <p className="text-[#64748B]">Luật sư Điều hành · Phản hồi &lt; 2 giờ</p>
          </div>
        </div>
      </div>

      <div className="mt-10 grid gap-8 lg:grid-cols-12">
        {/* Left: Live 24/7 Encrypted Advisory Chat */}
        <section className="flex flex-col rounded-lg border border-[#E2E4E9] bg-white lg:col-span-7">
          <div className="flex flex-col gap-3 border-b border-[#E2E4E9] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2">
              <Lock className="h-4 w-4 text-[#9A7B3E]" />
              <h2 className="text-sm font-semibold text-[#0B1628]">Phiên tư vấn bảo mật</h2>
            </div>
            <select
              value={domain}
              onChange={(e) => setDomain(e.target.value)}
              aria-label="Chọn lĩnh vực tư vấn"
              className="rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
            >
              {DOMAINS.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>

          <div className="flex-1 space-y-4 overflow-y-auto p-5" style={{ minHeight: '360px', maxHeight: '480px' }}>
            {messages.map((msg, idx) => (
              <div
                key={idx}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-lg px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-[#0B1628] text-white'
                      : 'border border-[#E2E4E9] bg-[#FAF9F6] text-[#1A202C]'
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
            {sendingChat && (
              <div className="flex justify-start">
                <div className="inline-flex items-center gap-2 rounded-lg border border-[#E2E4E9] bg-[#FAF9F6] px-4 py-3 text-xs text-[#4A5568]">
                  <Loader2 className="h-3.5 w-3.5 animate-spin text-[#9A7B3E]" />
                  Đang phân tích căn cứ pháp lý...
                </div>
              </div>
            )}
          </div>

          <div className="border-t border-[#E2E4E9] p-4">
            {chatError && (
              <p role="alert" className="mb-3 rounded-md border border-[#F59E0B]/35 bg-[#F59E0B]/10 px-3 py-2 text-xs text-[#92400E]">
                {chatError}
              </p>
            )}
            <form onSubmit={handleSendChat} className="flex gap-2.5">
              <input
                type="text"
                value={draftMsg}
                onChange={(e) => setDraftMsg(e.target.value)}
                placeholder="Mô tả câu hỏi pháp lý doanh nghiệp của bạn..."
                aria-label="Nội dung câu hỏi tư vấn 24/7"
                className="flex-1 rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3.5 py-2.5 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
              />
              <button
                type="submit"
                disabled={sendingChat || !draftMsg.trim()}
                aria-label="Gửi câu hỏi tư vấn"
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-[#0B1628] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] disabled:opacity-50 whitespace-nowrap shrink-0"
              >
                <Send className="h-4 w-4" />
                Gửi
              </button>
            </form>
            <label className="mt-3 flex cursor-pointer items-center gap-2 text-xs text-[#4A5568]">
              <input
                type="checkbox"
                checked={ndaAccepted}
                onChange={(e) => setNdaAccepted(e.target.checked)}
                className="h-4 w-4 rounded border-[#CBD2D9] accent-[#0B1628]"
              />
              <span>Xác nhận nguyên tắc bảo mật NDA và không chia sẻ dữ liệu nhạy cảm vượt quá phạm vi tư vấn.</span>
            </label>
          </div>
        </section>

        {/* Right: Escalate to Licensed Lawyer Ticket */}
        <section className="rounded-lg border border-[#E2E4E9] bg-white p-6 lg:col-span-5">
          <div className="flex items-start gap-3 border-b border-[#E2E4E9] pb-4">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#9A7B3E]" />
            <div>
              <h2 className="text-base font-semibold text-[#0B1628]">Gửi phiếu tư vấn bảo mật 1:1</h2>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Chuyển trực tiếp tới Luật sư thành viên &amp; lưu hồ sơ trong CRM.
              </p>
            </div>
          </div>

          {ticketCodeDone ? (
            <div className="mt-6 space-y-4 rounded-lg border border-[#0F766E]/25 bg-[#0F766E]/5 p-5">
              <CheckCircle2 className="h-7 w-7 text-[#0F766E]" />
              <p className="text-base font-semibold text-[#0B1628]">
                Đã tiếp nhận phiếu {ticketCodeDone}
              </p>
              <p className="text-sm leading-relaxed text-[#4A5568]">
                {isAuthenticated
                  ? 'Hồ sơ tư vấn đã được lưu an toàn trên hệ thống đám mây và gắn mã bảo mật riêng.'
                  : 'Phiếu đã ghi nhận trong phiên hiện tại. Đăng nhập Google ở Quản trị CRM để theo dõi tiến độ xuyên thiết bị.'}
              </p>
              <button
                type="button"
                onClick={() => setTicketCodeDone('')}
                className="cursor-pointer text-sm font-medium text-[#0B1628] underline underline-offset-4"
              >
                Gửi thêm yêu cầu khác
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmitTicket} className="mt-5 space-y-3.5" noValidate>
              <div>
                <label htmlFor="tkt-name" className="block text-xs font-medium text-[#0B1628]">
                  Họ tên khách hàng *
                </label>
                <input
                  id="tkt-name"
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="tkt-company" className="block text-xs font-medium text-[#0B1628]">
                    Doanh nghiệp
                  </label>
                  <input
                    id="tkt-company"
                    type="text"
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  />
                </div>
                <div>
                  <label htmlFor="tkt-urgency" className="block text-xs font-medium text-[#0B1628]">
                    Mức độ ưu tiên
                  </label>
                  <select
                    id="tkt-urgency"
                    value={urgency}
                    onChange={(e) => setUrgency(e.target.value as UrgencyLevel)}
                    className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  >
                    <option value="binh_thuong">Bình thường (24h)</option>
                    <option value="uu_tien">Ưu tiên (4h)</option>
                    <option value="khan_cap">Khẩn cấp (&lt; 2h)</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="tkt-email" className="block text-xs font-medium text-[#0B1628]">
                  Email nhận phản hồi *
                </label>
                <input
                  id="tkt-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="tkt-subject" className="block text-xs font-medium text-[#0B1628]">
                  Tiêu đề vụ việc *
                </label>
                <input
                  id="tkt-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Ví dụ: Rà soát điều khoản bồi hoàn hợp đồng M&A"
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="tkt-summary" className="block text-xs font-medium text-[#0B1628]">
                  Tóm tắt nội dung bảo mật *
                </label>
                <textarea
                  id="tkt-summary"
                  rows={4}
                  value={summary}
                  onChange={(e) => setSummary(e.target.value)}
                  placeholder="Nêu bối cảnh, tài liệu liên quan và câu hỏi trọng tâm..."
                  className="mt-1 w-full rounded-md border border-[#D1D5DB] bg-[#FAF9F6] px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                />
              </div>

              {ticketError && (
                <p role="alert" className="text-xs text-[#B91C1C]">
                  {ticketError}
                </p>
              )}

              <button
                type="submit"
                disabled={ticketSaving}
                className="w-full cursor-pointer rounded-md bg-[#9A7B3E] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#87682F] disabled:opacity-60"
              >
                {ticketSaving ? 'Đang gửi hồ sơ...' : 'Gửi phiếu tư vấn luật sư'}
              </button>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
