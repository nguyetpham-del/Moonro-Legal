import { useMemo, useState } from 'react';
import {
  CreditCard,
  FileText,
  LayoutDashboard,
  LogIn,
  LogOut,
  MessageSquareLock,
  PenLine,
  Plus,
  Search,
  Trash2,
  Users,
} from 'lucide-react';
import type { User } from 'firebase/auth';
import {
  BLOG_CATEGORY_LABELS,
  PAYMENT_STATUS_LABELS,
  RISK_LABELS,
  STAGE_LABELS,
} from '../data/legalData';
import type {
  BlogPost,
  ConsultationStatus,
  ConsultationTicket,
  CrmLead,
  LeadStage,
  OrderRecord,
  PaymentStatus,
} from '../types/legal';
import { formatVnd, isValidEmail, isValidVnPhone } from '../utils/legalLogic';

type CrmTab = 'overview' | 'leads' | 'consultations' | 'orders' | 'blog';

interface CrmDashboardProps {
  user: User | null;
  isAdmin: boolean;
  authLoading: boolean;
  onSignIn: () => Promise<void>;
  onSignOut: () => Promise<void>;
  leads: CrmLead[];
  orders: OrderRecord[];
  consultations: ConsultationTicket[];
  blogPosts: BlogPost[];
  onCreateManualLead: (lead: {
    companyName: string;
    contactName: string;
    email: string;
    phone: string;
    packageInterest: string;
    notes: string;
  }) => Promise<void>;
  onUpdateLeadStage: (lead: CrmLead, stage: LeadStage) => Promise<void>;
  onUpdateOrderStatus: (order: OrderRecord, status: PaymentStatus) => Promise<void>;
  onUpdateConsultationStatus: (ticket: ConsultationTicket, status: ConsultationStatus) => Promise<void>;
  onOpenBlogEditor: (post?: BlogPost | null) => void;
  onTogglePublishBlog: (post: BlogPost) => Promise<void>;
  onDeleteBlog: (post: BlogPost) => Promise<void>;
  canManagePost: (post: BlogPost) => boolean;
}

const TABS: { id: CrmTab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
  { id: 'leads', label: 'Khách hàng & Leads', icon: Users },
  { id: 'consultations', label: 'Hồ sơ tư vấn', icon: MessageSquareLock },
  { id: 'orders', label: 'Đơn hàng & Thanh toán', icon: CreditCard },
  { id: 'blog', label: 'Quản lý Blog', icon: FileText },
];

export function CrmDashboard({
  user,
  isAdmin,
  authLoading,
  onSignIn,
  onSignOut,
  leads,
  orders,
  consultations,
  blogPosts,
  onCreateManualLead,
  onUpdateLeadStage,
  onUpdateOrderStatus,
  onUpdateConsultationStatus,
  onOpenBlogEditor,
  onTogglePublishBlog,
  onDeleteBlog,
  canManagePost,
}: CrmDashboardProps) {
  const [activeTab, setActiveTab] = useState<CrmTab>('overview');
  const [searchLead, setSearchLead] = useState('');
  const [stageFilter, setStageFilter] = useState<'all' | LeadStage>('all');
  const [showAddLead, setShowAddLead] = useState(false);

  // Add lead form
  const [newCompany, setNewCompany] = useState('');
  const [newContact, setNewContact] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newPkg, setNewPkg] = useState('Khám tổng thể doanh nghiệp');
  const [newNotes, setNewNotes] = useState('');
  const [leadErr, setLeadErr] = useState('');
  const [leadBusy, setLeadBusy] = useState(false);

  const filteredLeads = useMemo(() => {
    const q = searchLead.trim().toLowerCase();
    return leads.filter((l) => {
      if (stageFilter !== 'all' && l.stage !== stageFilter) return false;
      if (!q) return true;
      return (
        l.companyName.toLowerCase().includes(q) ||
        l.contactName.toLowerCase().includes(q) ||
        l.email.toLowerCase().includes(q) ||
        l.packageInterest.toLowerCase().includes(q)
      );
    });
  }, [leads, searchLead, stageFilter]);

  const totalRevenue = useMemo(
    () => orders.filter((o) => o.paymentStatus === 'da_xac_nhan').reduce((sum, o) => sum + o.totalAmount, 0),
    [orders]
  );

  const pendingOrdersCount = orders.filter((o) => o.paymentStatus === 'cho_thanh_toan').length;
  const openTicketsCount = consultations.filter((c) => c.status !== 'hoan_thanh').length;
  const publishedBlogsCount = blogPosts.filter((b) => b.status === 'published').length;

  const handleAddLead = async (e: React.FormEvent) => {
    e.preventDefault();
    setLeadErr('');
    if (newCompany.trim().length < 2 || newContact.trim().length < 2) {
      setLeadErr('Vui lòng nhập tên doanh nghiệp và người liên hệ.');
      return;
    }
    if (!isValidEmail(newEmail)) {
      setLeadErr('Email không hợp lệ.');
      return;
    }
    if (!isValidVnPhone(newPhone)) {
      setLeadErr('Số điện thoại không đúng định dạng.');
      return;
    }

    setLeadBusy(true);
    try {
      await onCreateManualLead({
        companyName: newCompany.trim(),
        contactName: newContact.trim(),
        email: newEmail.trim(),
        phone: newPhone.trim(),
        packageInterest: newPkg,
        notes: newNotes.trim(),
      });
      setNewCompany('');
      setNewContact('');
      setNewEmail('');
      setNewPhone('');
      setNewNotes('');
      setShowAddLead(false);
    } catch (err) {
      setLeadErr(err instanceof Error ? err.message : 'Không thể thêm khách hàng.');
    } finally {
      setLeadBusy(false);
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Workspace Header */}
      <div className="flex flex-col gap-4 border-b border-[#E2E4E9] pb-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs font-medium text-[#9A7B3E]">Hệ thống nội bộ Moonro Legal</p>
          <h1 className="font-editorial mt-1 text-3xl font-bold text-[#0B1628]">
            Quản trị khách hàng CRM &amp; Nội dung
          </h1>
          <p className="mt-1 text-sm text-[#4A5568]">
            {user
              ? `Đang đồng bộ bảo mật với tài khoản ${user.email}${isAdmin ? ' (Quản trị viên)' : ''}`
              : 'Đang hiển thị dữ liệu mẫu trải nghiệm. Đăng nhập Google để lưu và quản lý hồ sơ riêng trên đám mây.'}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          {authLoading ? (
            <span className="text-xs text-[#64748B]">Đang kiểm tra phiên...</span>
          ) : user ? (
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-[#E2E4E9] bg-white px-4 py-2 text-sm font-medium text-[#0B1628] hover:bg-[#F3F1EC] whitespace-nowrap"
            >
              <LogOut className="h-4 w-4" />
              Đăng xuất
            </button>
          ) : (
            <button
              type="button"
              onClick={onSignIn}
              className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B1628] px-4 py-2.5 text-sm font-medium text-white hover:bg-[#1D3557] whitespace-nowrap"
            >
              <LogIn className="h-4 w-4" />
              Đăng nhập bằng Google
            </button>
          )}
        </div>
      </div>

      {/* Main Split: Sidebar + Content */}
      <div className="mt-8 grid gap-8 lg:grid-cols-12">
        <aside className="lg:col-span-3">
          <nav aria-label="Menu quản trị CRM" className="flex flex-row gap-1 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {TABS.map(({ id, label, icon: Icon }) => {
              const active = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActiveTab(id)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex cursor-pointer items-center gap-2.5 rounded-md px-3.5 py-2.5 text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#0B1628] text-white'
                      : 'text-[#4A5568] hover:bg-[#F3F1EC] hover:text-[#0B1628]'
                  }`}
                >
                  <Icon className="h-4 w-4 shrink-0" />
                  <span>{label}</span>
                </button>
              );
            })}
          </nav>

          <div className="mt-6 hidden rounded-lg border border-[#E2E4E9] bg-white p-4 text-xs leading-relaxed text-[#4A5568] lg:block">
            <p className="font-semibold text-[#0B1628]">Phân quyền &amp; Bảo mật</p>
            <p className="mt-1.5">
              Dữ liệu khách hàng, đơn hàng và phiếu tư vấn chỉ hiển thị cho chủ sở hữu hồ sơ hoặc tài khoản quản trị đã xác minh.
            </p>
          </div>
        </aside>

        <section className="min-w-0 lg:col-span-9">
          {activeTab === 'overview' && (
            <div className="space-y-8">
              <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
                <div className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <p className="text-xs text-[#64748B]">Tổng khách hàng / Leads</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-[#0B1628] tabular-nums">
                    {leads.length}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <p className="text-xs text-[#64748B]">Doanh thu đã xác nhận</p>
                  <p className="mt-2 text-xl font-bold tracking-tight text-[#9A7B3E] tabular-nums sm:text-2xl">
                    {formatVnd(totalRevenue)}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <p className="text-xs text-[#64748B]">Đơn chờ thanh toán</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-[#0B1628] tabular-nums">
                    {pendingOrdersCount}
                  </p>
                </div>
                <div className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <p className="text-xs text-[#64748B]">Phiếu tư vấn mở · Blog</p>
                  <p className="mt-2 text-2xl font-bold tracking-tight text-[#0B1628] tabular-nums">
                    {openTicketsCount} <span className="text-sm font-normal text-[#64748B]">/ {publishedBlogsCount} bài</span>
                  </p>
                </div>
              </div>

              <div className="grid gap-6 md:grid-cols-2">
                <div className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <div className="flex items-center justify-between border-b border-[#F3F1EC] pb-3">
                    <h2 className="font-sans text-sm font-semibold text-[#0B1628]">Khách hàng gần nhất</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('leads')}
                      className="cursor-pointer text-xs font-medium text-[#9A7B3E] hover:underline"
                    >
                      Xem tất cả
                    </button>
                  </div>
                  <div className="mt-3 divide-y divide-[#F3F1EC]">
                    {leads.slice(0, 4).map((lead) => (
                      <div key={lead.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#0B1628]">{lead.companyName}</p>
                          <p className="truncate text-xs text-[#64748B]">
                            {lead.contactName} · {lead.packageInterest}
                          </p>
                        </div>
                        <span className="text-xs font-medium text-[#4A5568] whitespace-nowrap shrink-0">
                          {STAGE_LABELS[lead.stage]}
                        </span>
                      </div>
                    ))}
                    {leads.length === 0 && (
                      <p className="py-6 text-center text-xs text-[#64748B]">Chưa có hồ sơ khách hàng nào.</p>
                    )}
                  </div>
                </div>

                <div className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                  <div className="flex items-center justify-between border-b border-[#F3F1EC] pb-3">
                    <h2 className="font-sans text-sm font-semibold text-[#0B1628]">Quản lý Blog nhanh</h2>
                    <button
                      type="button"
                      onClick={() => onOpenBlogEditor(null)}
                      className="inline-flex cursor-pointer items-center gap-1 text-xs font-medium text-[#9A7B3E] hover:underline"
                    >
                      <PenLine className="h-3.5 w-3.5" />
                      Viết bài mới
                    </button>
                  </div>
                  <div className="mt-3 divide-y divide-[#F3F1EC]">
                    {blogPosts.slice(0, 4).map((post) => (
                      <div key={post.id} className="flex items-center justify-between gap-3 py-3 text-sm">
                        <div className="min-w-0">
                          <p className="truncate font-medium text-[#0B1628]">{post.title}</p>
                          <p className="text-xs text-[#64748B]">
                            {BLOG_CATEGORY_LABELS[post.category]} · {post.status === 'published' ? 'Đã xuất bản' : 'Bản nháp'}
                          </p>
                        </div>
                        {canManagePost(post) && (
                          <button
                            type="button"
                            onClick={() => onOpenBlogEditor(post)}
                            className="cursor-pointer text-xs font-medium text-[#0B1628] hover:text-[#9A7B3E] whitespace-nowrap shrink-0"
                          >
                            Sửa
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'leads' && (
            <div className="space-y-5">
              <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex flex-1 flex-wrap items-center gap-2.5">
                  <div className="relative flex-1 sm:max-w-xs">
                    <Search className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-[#64748B]" />
                    <input
                      type="search"
                      value={searchLead}
                      onChange={(e) => setSearchLead(e.target.value)}
                      placeholder="Tìm doanh nghiệp, liên hệ..."
                      aria-label="Tìm kiếm khách hàng CRM"
                      className="w-full rounded-md border border-[#D1D5DB] bg-white py-2 pr-3 pl-9 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  <select
                    value={stageFilter}
                    onChange={(e) => setStageFilter(e.target.value as 'all' | LeadStage)}
                    aria-label="Lọc giai đoạn khách hàng"
                    className="rounded-md border border-[#D1D5DB] bg-white px-3 py-2 text-sm text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none"
                  >
                    <option value="all">Tất cả giai đoạn</option>
                    {(Object.keys(STAGE_LABELS) as LeadStage[]).map((st) => (
                      <option key={st} value={st}>
                        {STAGE_LABELS[st]}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddLead((prev) => !prev)}
                  className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-md bg-[#0B1628] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D3557] whitespace-nowrap shrink-0"
                >
                  <Plus className="h-4 w-4" />
                  Thêm khách hàng
                </button>
              </div>

              {showAddLead && (
                <form onSubmit={handleAddLead} className="rounded-lg border border-[#E2E4E9] bg-white p-5" noValidate>
                  <p className="text-sm font-semibold text-[#0B1628]">Tạo hồ sơ khách hàng doanh nghiệp mới</p>
                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <input
                      type="text"
                      value={newCompany}
                      onChange={(e) => setNewCompany(e.target.value)}
                      placeholder="Tên doanh nghiệp *"
                      aria-label="Tên doanh nghiệp mới"
                      className="rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#9A7B3E] focus:outline-none"
                    />
                    <input
                      type="text"
                      value={newContact}
                      onChange={(e) => setNewContact(e.target.value)}
                      placeholder="Người liên hệ *"
                      aria-label="Người liên hệ mới"
                      className="rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#9A7B3E] focus:outline-none"
                    />
                    <input
                      type="email"
                      value={newEmail}
                      onChange={(e) => setNewEmail(e.target.value)}
                      placeholder="Email *"
                      aria-label="Email khách hàng mới"
                      className="rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#9A7B3E] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={newPhone}
                      onChange={(e) => setNewPhone(e.target.value)}
                      placeholder="Số điện thoại *"
                      aria-label="Số điện thoại mới"
                      className="rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#9A7B3E] focus:outline-none"
                    />
                    <select
                      value={newPkg}
                      onChange={(e) => setNewPkg(e.target.value)}
                      aria-label="Gói quan tâm"
                      className="rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#9A7B3E] focus:outline-none"
                    >
                      <option>Nền tảng pháp lý SME</option>
                      <option>Khám tổng thể doanh nghiệp</option>
                      <option>Thẩm định pháp lý M&amp;A &amp; Tập đoàn</option>
                      <option>Thành lập Cơ bản</option>
                      <option>Thành lập Trọn gói</option>
                      <option>Thành lập FDI &amp; Cổ phần lớn</option>
                      <option>Đăng ký Nhãn hiệu cơ bản</option>
                      <option>Bảo hộ Thương hiệu toàn diện</option>
                      <option>Danh mục SHTT &amp; Tài sản số</option>
                      <option>Báo cáo thuế Cơ bản</option>
                      <option>Kế toán thuế Trọn gói</option>
                      <option>Kế toán trưởng &amp; Quyết toán FDI</option>
                    </select>
                    <input
                      type="text"
                      value={newNotes}
                      onChange={(e) => setNewNotes(e.target.value)}
                      placeholder="Ghi chú nhu cầu..."
                      aria-label="Ghi chú nhu cầu"
                      className="rounded-md border border-[#D1D5DB] px-3 py-2 text-sm focus:border-[#9A7B3E] focus:outline-none"
                    />
                  </div>
                  {leadErr && <p className="mt-2 text-xs text-[#B91C1C]">{leadErr}</p>}
                  <div className="mt-4 flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowAddLead(false)}
                      className="cursor-pointer rounded-md border border-[#E2E4E9] px-3.5 py-2 text-xs font-medium text-[#4A5568]"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      disabled={leadBusy}
                      className="cursor-pointer rounded-md bg-[#9A7B3E] px-4 py-2 text-xs font-medium text-white hover:bg-[#87682F] disabled:opacity-60"
                    >
                      {leadBusy ? 'Đang lưu...' : 'Lưu vào CRM'}
                    </button>
                  </div>
                </form>
              )}

              <div className="overflow-x-auto rounded-lg border border-[#E2E4E9] bg-white">
                <table className="w-full min-w-[680px] text-left text-sm">
                  <thead className="border-b border-[#E2E4E9] bg-[#FAF9F6] text-xs font-semibold text-[#4A5568]">
                    <tr>
                      <th className="px-4 py-3">Doanh nghiệp &amp; Liên hệ</th>
                      <th className="px-4 py-3">Gói quan tâm</th>
                      <th className="px-4 py-3">Đánh giá rủi ro</th>
                      <th className="px-4 py-3">Giai đoạn</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#F3F1EC]">
                    {filteredLeads.map((lead) => (
                      <tr key={lead.id} className="hover:bg-[#FAF9F6]">
                        <td className="px-4 py-3.5">
                          <p className="font-semibold text-[#0B1628]">{lead.companyName}</p>
                          <p className="text-xs text-[#64748B]">
                            {lead.contactName} · {lead.phone} · {lead.email}
                          </p>
                        </td>
                        <td className="px-4 py-3.5 text-xs text-[#2D3748]">{lead.packageInterest}</td>
                        <td className="px-4 py-3.5 text-xs">
                          <span className="font-medium text-[#0B1628]">
                            {RISK_LABELS[lead.riskLevel] ?? 'Chưa đánh giá'}
                          </span>
                          {lead.riskScore > 0 && (
                            <span className="ml-1.5 font-mono text-[#64748B] tabular-nums">
                              ({lead.riskScore}/100)
                            </span>
                          )}
                        </td>
                        <td className="px-4 py-3.5">
                          <select
                            value={lead.stage}
                            onChange={(e) => onUpdateLeadStage(lead, e.target.value as LeadStage)}
                            disabled={lead.isDemo ? false : !isAdmin}
                            aria-label={`Trạng thái ${lead.companyName}`}
                            className="rounded border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B1628] focus:border-[#9A7B3E] focus:outline-none disabled:opacity-60"
                          >
                            {(Object.keys(STAGE_LABELS) as LeadStage[]).map((st) => (
                              <option key={st} value={st}>
                                {STAGE_LABELS[st]}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))}
                    {filteredLeads.length === 0 && (
                      <tr>
                        <td colSpan={4} className="px-4 py-10 text-center text-sm text-[#64748B]">
                          Không có khách hàng nào khớp bộ lọc.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'consultations' && (
            <div className="space-y-4">
              {consultations.length === 0 ? (
                <div className="rounded-lg border border-[#E2E4E9] bg-white p-10 text-center text-sm text-[#64748B]">
                  Chưa có phiếu yêu cầu tư vấn luật sư nào.
                </div>
              ) : (
                consultations.map((ticket) => (
                  <article key={ticket.id} className="rounded-lg border border-[#E2E4E9] bg-white p-5">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                          <span className="font-mono font-semibold text-[#9A7B3E]">{ticket.ticketCode}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ticket.domain}</span>
                          <span aria-hidden="true">·</span>
                          <span>{ticket.clientName}</span>
                          {ticket.companyName && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span>{ticket.companyName}</span>
                            </>
                          )}
                        </div>
                        <h3 className="mt-1.5 text-base font-semibold text-[#0B1628]">{ticket.subject}</h3>
                        <p className="mt-1.5 text-sm leading-relaxed text-[#4A5568]">{ticket.summary}</p>
                      </div>
                      <select
                        value={ticket.status}
                        disabled={ticket.isDemo ? false : !isAdmin}
                        onChange={(e) => onUpdateConsultationStatus(ticket, e.target.value as ConsultationStatus)}
                        aria-label={`Trạng thái phiếu ${ticket.ticketCode}`}
                        className="rounded border border-[#D1D5DB] bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-[#0B1628] disabled:opacity-60"
                      >
                        <option value="cho_phan_hoi">Chờ phản hồi</option>
                        <option value="dang_xu_ly">Đang xử lý</option>
                        <option value="hoan_thanh">Hoàn thành</option>
                      </select>
                    </div>
                  </article>
                ))
              )}
            </div>
          )}

          {activeTab === 'orders' && (
            <div className="overflow-x-auto rounded-lg border border-[#E2E4E9] bg-white">
              <table className="w-full min-w-[700px] text-left text-sm">
                <thead className="border-b border-[#E2E4E9] bg-[#FAF9F6] text-xs font-semibold text-[#4A5568]">
                  <tr>
                    <th className="px-4 py-3">Mã đơn</th>
                    <th className="px-4 py-3">Doanh nghiệp</th>
                    <th className="px-4 py-3">Gói dịch vụ</th>
                    <th className="px-4 py-3 text-right">Tổng tiền (VAT)</th>
                    <th className="px-4 py-3">Trạng thái</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#F3F1EC]">
                  {orders.map((order) => (
                    <tr key={order.id} className="hover:bg-[#FAF9F6]">
                      <td className="px-4 py-3.5 font-mono text-xs font-semibold text-[#9A7B3E]">
                        {order.orderCode}
                      </td>
                      <td className="px-4 py-3.5">
                        <p className="font-medium text-[#0B1628]">{order.companyName}</p>
                        <p className="text-xs text-[#64748B]">{order.email}</p>
                      </td>
                      <td className="px-4 py-3.5 text-xs text-[#2D3748]">{order.packageName}</td>
                      <td className="px-4 py-3.5 text-right font-mono text-xs font-semibold text-[#0B1628] tabular-nums">
                        {formatVnd(order.totalAmount)}
                      </td>
                      <td className="px-4 py-3.5">
                        <select
                          value={order.paymentStatus}
                          disabled={order.isDemo ? false : !isAdmin}
                          onChange={(e) => onUpdateOrderStatus(order, e.target.value as PaymentStatus)}
                          aria-label={`Trạng thái đơn ${order.orderCode}`}
                          className="rounded border border-[#D1D5DB] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0B1628] disabled:opacity-60"
                        >
                          {(Object.keys(PAYMENT_STATUS_LABELS) as PaymentStatus[]).map((ps) => (
                            <option key={ps} value={ps}>
                              {PAYMENT_STATUS_LABELS[ps]}
                            </option>
                          ))}
                        </select>
                      </td>
                    </tr>
                  ))}
                  {orders.length === 0 && (
                    <tr>
                      <td colSpan={5} className="px-4 py-10 text-center text-sm text-[#64748B]">
                        Chưa có đơn hàng thanh toán nào.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {activeTab === 'blog' && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-[#4A5568]">
                  Quản lý bài viết đã xuất bản và bản nháp trên blog moonrolegal.com.
                </p>
                <button
                  type="button"
                  onClick={() => onOpenBlogEditor(null)}
                  className="inline-flex cursor-pointer items-center gap-2 rounded-md bg-[#0B1628] px-4 py-2 text-sm font-medium text-white hover:bg-[#1D3557]"
                >
                  <PenLine className="h-4 w-4" />
                  Viết &amp; Đăng bài mới
                </button>
              </div>

              <div className="divide-y divide-[#E2E4E9] rounded-lg border border-[#E2E4E9] bg-white">
                {blogPosts.map((post) => {
                  const manageable = canManagePost(post);
                  return (
                    <div key={post.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:justify-between">
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-[#64748B]">
                          <span className="font-medium text-[#9A7B3E]">
                            {BLOG_CATEGORY_LABELS[post.category]}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className={post.status === 'published' ? 'font-medium text-[#0F766E]' : 'font-medium text-[#B45309]'}>
                            {post.status === 'published' ? 'Đã đăng' : 'Bản nháp'}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{post.authorName}</span>
                        </div>
                        <p className="mt-1 truncate text-sm font-semibold text-[#0B1628]">{post.title}</p>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {manageable ? (
                          <>
                            <button
                              type="button"
                              onClick={() => onTogglePublishBlog(post)}
                              className="cursor-pointer rounded-md border border-[#E2E4E9] px-3 py-1.5 text-xs font-medium text-[#0B1628] hover:bg-[#F3F1EC]"
                            >
                              {post.status === 'published' ? 'Chuyển nháp' : 'Đăng bài'}
                            </button>
                            <button
                              type="button"
                              onClick={() => onOpenBlogEditor(post)}
                              className="cursor-pointer rounded-md border border-[#0B1628] px-3 py-1.5 text-xs font-medium text-[#0B1628] hover:bg-[#F3F1EC]"
                            >
                              Sửa
                            </button>
                            <button
                              type="button"
                              onClick={() => onDeleteBlog(post)}
                              aria-label={`Xóa bài viết ${post.title}`}
                              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[#B91C1C]/30 text-[#B91C1C] hover:bg-[#B91C1C]/5"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </>
                        ) : (
                          <span className="text-xs text-[#64748B]">Chỉ đọc</span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
