export type PageRoute = 'home' | 'services' | 'health-check' | 'lookup' | 'consult' | 'blog' | 'principles' | 'crm';

export type ServiceTab = 'incorporation' | 'ip-brand' | 'tax-accounting';

export type BlogCategory =
  | 'phap_ly_doanh_nghiep'
  | 'ma_dau_tu'
  | 'hop_dong'
  | 'lao_dong'
  | 'thue_tuan_thu'
  | 'so_huu_tri_tue';

export type BlogStatus = 'draft' | 'published';

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  category: BlogCategory;
  excerpt: string;
  content: string;
  coverImage: string;
  authorUid: string;
  authorName: string;
  authorTitle: string;
  tags: string[];
  readTimeMinutes: number;
  status: BlogStatus;
  publishedAt: string | null;
  createdAt: string;
  updatedAt: string;
  isSeeded?: boolean;
}

export type RiskLevel = 'thap' | 'trung_binh' | 'cao';
export type LeadStage = 'moi' | 'dang_tu_van' | 'da_bao_gia' | 'da_ky_hop_dong' | 'dong';
export type LeadSource = 'kham_phap_ly' | 'thanh_toan' | 'tu_van_24_7' | 'crm_manual';

export interface CrmLead {
  id: string;
  ownerId: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  taxCode: string;
  packageInterest: string;
  riskScore: number;
  riskLevel: RiskLevel | 'chua_danh_gia';
  stage: LeadStage;
  source: LeadSource;
  notes: string;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export type PaymentMethod = 'vietqr' | 'napas' | 'visa_mastercard';
export type PaymentStatus = 'cho_thanh_toan' | 'da_xac_nhan' | 'huy';

export interface OrderRecord {
  id: string;
  orderCode: string;
  ownerId: string;
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  taxCode: string;
  packageId: string;
  packageName: string;
  subtotal: number;
  discountCode: string;
  discountAmount: number;
  vatAmount: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export type UrgencyLevel = 'binh_thuong' | 'uu_tien' | 'khan_cap';
export type ConsultationStatus = 'cho_phan_hoi' | 'dang_xu_ly' | 'hoan_thanh';

export interface ConsultationTicket {
  id: string;
  ticketCode: string;
  ownerId: string;
  clientName: string;
  companyName: string;
  email: string;
  domain: string;
  urgency: UrgencyLevel;
  subject: string;
  summary: string;
  ndaAccepted: boolean;
  status: ConsultationStatus;
  createdAt: string;
  updatedAt: string;
  isDemo?: boolean;
}

export interface HealthCheckPackage {
  id: string;
  name: string;
  audience: string;
  priceVnd: number;
  billingCycle: string;
  turnaround: string;
  auditScope: string;
  deliverables: string[];
  highlighted?: boolean;
  badgeLabel?: string;
}

export interface StatuteDocument {
  id: string;
  documentNumber: string;
  title: string;
  category: BlogCategory;
  effectiveDate: string;
  status: 'Còn hiệu lực' | 'Đang sửa đổi' | 'Cập nhật mới';
  summary: string;
  keyArticles: { article: string; content: string }[];
  enterpriseChecklist: string[];
}

export interface HealthCheckQuestion {
  id: string;
  domain: string;
  question: string;
  options: { label: string; score: number }[];
}
