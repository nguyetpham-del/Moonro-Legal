import type { RiskLevel } from '../types/legal';

export interface PricingBreakdown {
  subtotal: number;
  discountCode: string;
  discountAmount: number;
  taxableAmount: number;
  vatAmount: number;
  totalAmount: number;
}

const DISCOUNT_RULES: Record<string, number> = {
  MOONRO10: 0.1,
  SME2026: 0.15,
};

export function calculateOrderPricing(subtotal: number, rawDiscountCode = ''): PricingBreakdown {
  const safeSubtotal = Math.max(0, Math.round(Number.isFinite(subtotal) ? subtotal : 0));
  const normalizedCode = rawDiscountCode.trim().toUpperCase();
  const discountRate = DISCOUNT_RULES[normalizedCode] ?? 0;
  const discountAmount = Math.round(safeSubtotal * discountRate);
  const taxableAmount = Math.max(0, safeSubtotal - discountAmount);
  const vatAmount = Math.round(taxableAmount * 0.08);
  const totalAmount = taxableAmount + vatAmount;

  return {
    subtotal: safeSubtotal,
    discountCode: discountRate > 0 ? normalizedCode : '',
    discountAmount,
    taxableAmount,
    vatAmount,
    totalAmount,
  };
}

export function formatVnd(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `${safe.toLocaleString('vi-VN')} ₫`;
}

export interface HealthCheckResult {
  overallScore: number;
  riskLevel: RiskLevel;
  riskLabel: string;
  recommendedPackageId: string;
  summary: string;
}

export function evaluateHealthCheck(answers: Record<string, number>, maxScorePerQuestion = 20): HealthCheckResult {
  const values = Object.values(answers).filter((v) => Number.isFinite(v) && v >= 0);
  if (values.length === 0) {
    return {
      overallScore: 0,
      riskLevel: 'cao',
      riskLabel: 'Chưa đánh giá',
      recommendedPackageId: 'sme-foundation',
      summary: 'Vui lòng hoàn thành các câu hỏi để nhận đánh giá rủi ro pháp lý doanh nghiệp.',
    };
  }

  const total = values.reduce((sum, v) => sum + Math.min(v, maxScorePerQuestion), 0);
  const maxTotal = values.length * maxScorePerQuestion;
  const overallScore = Math.round((total / maxTotal) * 100);

  if (overallScore >= 80) {
    return {
      overallScore,
      riskLevel: 'thap',
      riskLabel: 'Rủi ro thấp',
      recommendedPackageId: 'growth-compliance',
      summary: 'Nền tảng pháp lý tương đối vững vàng. Nên duy trì rà soát định kỳ để bảo vệ tăng trưởng và giao dịch lớn.',
    };
  }

  if (overallScore >= 50) {
    return {
      overallScore,
      riskLevel: 'trung_binh',
      riskLabel: 'Rủi ro trung bình',
      recommendedPackageId: 'growth-compliance',
      summary: 'Doanh nghiệp đang có một số khoảng trống trong hợp đồng, lao động hoặc tuân thủ. Nên khám tổng thể sớm.',
    };
  }

  return {
    overallScore,
    riskLevel: 'cao',
    riskLabel: 'Rủi ro cao',
    recommendedPackageId: 'enterprise-ma',
    summary: 'Phát hiện nhiều điểm nóng pháp lý tiềm ẩn rủi ro tranh chấp hoặc xử phạt. Khuyến nghị thẩm định chuyên sâu ngay.',
  };
}

export function generateVietnameseSlug(input: string): string {
  const normalized = input
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .replace(/[^a-z0-9\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .slice(0, 140);

  return normalized || 'bai-viet-phap-ly';
}

export function estimateReadingTimeMinutes(content: string): number {
  const words = content
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(1, Math.min(60, Math.ceil(words / 220)));
}

export function normalizeTags(raw: string): string[] {
  const seen = new Set<string>();
  const result: string[] = [];
  for (const part of raw.split(',')) {
    const cleaned = part.trim().slice(0, 40);
    if (!cleaned) continue;
    const key = cleaned.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    result.push(cleaned);
    if (result.length >= 8) break;
  }
  return result;
}

export function isValidEmail(email: string): boolean {
  const trimmed = email.trim();
  return trimmed.length >= 5 && trimmed.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

export function isValidVnPhone(phone: string): boolean {
  const digits = phone.replace(/[\s\-().+]/g, '');
  return /^(0|84)[0-9]{8,10}$/.test(digits);
}

export function isValidTaxCode(taxCode: string): boolean {
  const trimmed = taxCode.trim();
  if (!trimmed) return true;
  return /^[0-9]{10}(-[0-9]{3})?$/.test(trimmed);
}

export function buildReferenceCode(prefix: string, seed = Date.now()): string {
  const cleanPrefix = prefix.replace(/[^A-Z0-9]/gi, '').toUpperCase().slice(0, 4) || 'MR';
  const suffix = Math.abs(Math.floor(seed)).toString(36).toUpperCase().slice(-6).padStart(6, '0');
  return `${cleanPrefix}-${suffix}`;
}

export function isSafeUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export interface EntityAdvisorInput {
  founders: '1' | '2_50' | '50_plus';
  hasForeignCapital: boolean;
  planFundraising: boolean;
}

export interface EntityAdvisorResult {
  entityType: string;
  recommendedPackageId: string;
  timeline: string;
  summary: string;
  keyNotes: string[];
}

export function recommendEntityType(input: EntityAdvisorInput): EntityAdvisorResult {
  if (input.hasForeignCapital) {
    return {
      entityType: 'Doanh nghiệp có vốn đầu tư nước ngoài (FDI)',
      recommendedPackageId: 'inc-fdi',
      timeline: '15–25 ngày làm việc',
      summary:
        'Cần thực hiện thủ tục cấp Giấy chứng nhận đăng ký đầu tư (IRC) trước khi cấp Giấy chứng nhận đăng ký doanh nghiệp (ERC).',
      keyNotes: [
        'Kiểm tra ngành nghề kinh doanh có điều kiện và tỷ lệ sở hữu nước ngoài theo cam kết WTO.',
        'Chuẩn bị hợp đồng thuê trụ sở hợp pháp và chứng minh năng lực tài chính của nhà đầu tư.',
        'Mở tài khoản vốn đầu tư trực tiếp (DICA) và góp vốn đúng tiến độ ghi trên IRC.',
      ],
    };
  }

  if (input.planFundraising || input.founders === '50_plus') {
    return {
      entityType: 'Công ty Cổ phần (JSC)',
      recommendedPackageId: 'inc-growth',
      timeline: '03–05 ngày làm việc',
      summary:
        'Cấu trúc linh hoạt nhất để phát hành cổ phần ESOP, tiếp nhận quỹ đầu tư và chuyển nhượng cổ phần thuận lợi khi mở rộng quy mô.',
      keyNotes: [
        'Tối thiểu 03 cổ đông sáng lập và không giới hạn số lượng cổ đông tối đa.',
        'Nên lập Thỏa thuận cổ đông (SHA) ngay từ đầu để quy định quyền phủ quyết & thoái vốn.',
        'Hoàn tất nghĩa vụ góp đủ vốn cam kết trong thời hạn 90 ngày kể từ ngày cấp ERC.',
      ],
    };
  }

  if (input.founders === '2_50') {
    return {
      entityType: 'Công ty TNHH 2 thành viên trở lên',
      recommendedPackageId: 'inc-growth',
      timeline: '03–05 ngày làm việc',
      summary:
        'Phù hợp với nhóm đồng sáng lập 2–50 người ưu tiên quản trị gọn nhẹ, kiểm soát chặt việc người ngoài gia nhập cơ cấu sở hữu.',
      keyNotes: [
        'Chuyển nhượng phần vốn góp phải ưu tiên chào bán cho các thành viên hiện hữu trước.',
        'Quy định rõ cơ chế biểu quyết của Hội đồng thành viên và quyền hạn người đại diện pháp luật.',
        'Góp đủ vốn điều lệ đã đăng ký trong vòng 90 ngày kể từ ngày được cấp giấy phép.',
      ],
    };
  }

  return {
    entityType: 'Công ty TNHH 1 thành viên',
    recommendedPackageId: 'inc-basic',
    timeline: '03–05 ngày làm việc',
    summary:
      'Lựa chọn tối ưu cho nhà sáng lập độc lập muốn tách bạch tài sản cá nhân và chịu trách nhiệm hữu hạn trong phạm vi vốn điều lệ.',
    keyNotes: [
      'Cơ cấu quản trị tinh gọn, chủ sở hữu toàn quyền quyết định chiến lược kinh doanh.',
      'Dễ dàng chuyển đổi sang TNHH 2TV hoặc Cổ phần khi có thêm đối tác góp vốn.',
      'Nên đăng ký bảo hộ nhãn hiệu song song trước khi công bố rộng rãi thương hiệu.',
    ],
  };
}

export interface TrademarkEstimateInput {
  brandName: string;
  niceClasses: number;
  includeLogoCopyright: boolean;
  includeSoftwareCopyright: boolean;
  includeIndustrialDesign: boolean;
}

export interface TrademarkEstimateResult {
  niceClasses: number;
  estimatedStateFeeVnd: number;
  estimatedServiceFeeVnd: number;
  estimatedTotalVnd: number;
  recommendedPackageId: string;
  estimatedDuration: string;
  readinessNotes: string[];
}

export function estimateTrademarkFiling(input: TrademarkEstimateInput): TrademarkEstimateResult {
  const classes = Math.max(1, Math.min(6, Math.round(Number.isFinite(input.niceClasses) ? input.niceClasses : 1)));
  // Reference estimate for filing at NOIP Vietnam (1st class + additional classes)
  const stateFeeBase = 1_000_000 + Math.max(0, classes - 1) * 730_000;
  const copyrightStateFee = (input.includeLogoCopyright ? 100_000 : 0) + (input.includeSoftwareCopyright ? 600_000 : 0);
  const designStateFee = input.includeIndustrialDesign ? 1_200_000 : 0;
  const estimatedStateFeeVnd = stateFeeBase + copyrightStateFee + designStateFee;

  let serviceFeeBase = 3_200_000 + Math.max(0, classes - 1) * 1_800_000;
  if (input.includeLogoCopyright) serviceFeeBase += 2_200_000;
  if (input.includeSoftwareCopyright) serviceFeeBase += 3_800_000;
  if (input.includeIndustrialDesign) serviceFeeBase += 5_500_000;

  let recommendedPackageId = 'ip-trademark-basic';
  if (input.includeSoftwareCopyright || input.includeIndustrialDesign || classes >= 4) {
    recommendedPackageId = 'ip-enterprise';
  } else if (classes >= 2 || input.includeLogoCopyright) {
    recommendedPackageId = 'ip-brand-suite';
  }

  const trimmedName = input.brandName.trim();
  const readinessNotes: string[] = [];
  if (!trimmedName) {
    readinessNotes.push('Nhập tên nhãn hiệu dự kiến để kiểm tra nhanh lưu ý phân biệt trước khi tra cứu.');
  } else if (trimmedName.length <= 3) {
    readinessNotes.push('Tên ngắn dưới 4 ký tự nên thiết kế cách điệu logo rõ nét để tăng khả năng phân biệt.');
  } else if (/^(việt nam|vietnam|quốc tế|global|best|pro|plus|store|shop|group)$/i.test(trimmedName)) {
    readinessNotes.push('Tên mang tính mô tả hoặc chung chung có nguy cơ bị từ chối bảo hộ theo Điều 74 Luật SHTT.');
  } else {
    readinessNotes.push(`Nên tra cứu đối chứng cả dạng chữ và phát âm tương tự cho "${trimmedName}" tại Cục SHTT.`);
  }

  readinessNotes.push('Bảo hộ có hiệu lực ưu tiên tính từ ngày nộp đơn hợp lệ (nguyên tắc nộp đơn đầu tiên).');
  if (classes >= 2) {
    readinessNotes.push(`Đăng ký ${classes} nhóm Nice giúp khóa chặt phạm vi sản phẩm chính và dịch vụ mở rộng.`);
  }
  if (input.includeLogoCopyright) {
    readinessNotes.push('Kết hợp đăng ký quyền tác giả logo giúp bảo vệ sớm thiết kế trong 15–30 ngày chờ thẩm định nhãn hiệu.');
  }

  return {
    niceClasses: classes,
    estimatedStateFeeVnd,
    estimatedServiceFeeVnd: serviceFeeBase,
    estimatedTotalVnd: estimatedStateFeeVnd + serviceFeeBase,
    recommendedPackageId,
    estimatedDuration: input.includeIndustrialDesign ? '12–18 tháng (kèm thẩm định kiểu dáng)' : '12–18 tháng theo quy trình Cục SHTT',
    readinessNotes,
  };
}


export type TaxBusinessSector = 'service_tech' | 'trading' | 'manufacturing_fdi';

export interface TaxFeeEstimateInput {
  sector: TaxBusinessSector;
  invoicesPerQuarter: number;
  includePayrollBhxh: boolean;
  includeAnnualSettlement: boolean;
  includeTransferPricingOrRefund: boolean;
}

export interface TaxFeeEstimateResult {
  recommendedPackageId: string;
  estimatedQuarterlyFeeVnd: number;
  estimatedAnnualTotalVnd: number;
  filingCadence: string;
  riskNotes: string[];
}

export function estimateTaxAccountingFee(input: TaxFeeEstimateInput): TaxFeeEstimateResult {
  const invoices = Math.max(0, Math.min(1000, Math.round(Number.isFinite(input.invoicesPerQuarter) ? input.invoicesPerQuarter : 30)));

  let baseQuarterly = 1_500_000;
  if (invoices > 250) {
    baseQuarterly = 8_500_000;
  } else if (invoices > 120) {
    baseQuarterly = 5_800_000;
  } else if (invoices > 60) {
    baseQuarterly = 4_200_000;
  } else if (invoices > 30) {
    baseQuarterly = 2_800_000;
  }

  if (input.sector === 'trading') baseQuarterly += 700_000;
  if (input.sector === 'manufacturing_fdi') baseQuarterly += 2_200_000;
  if (input.includePayrollBhxh) baseQuarterly += 900_000;
  if (input.includeAnnualSettlement) baseQuarterly += 1_000_000;
  if (input.includeTransferPricingOrRefund) baseQuarterly += 2_500_000;

  let recommendedPackageId = 'tax-basic';
  if (input.sector === 'manufacturing_fdi' || input.includeTransferPricingOrRefund || invoices > 150) {
    recommendedPackageId = 'tax-enterprise';
  } else if (invoices > 30 || input.includePayrollBhxh || input.includeAnnualSettlement || input.sector === 'trading') {
    recommendedPackageId = 'tax-growth';
  }

  const filingCadence =
    invoices > 250 || input.sector === 'manufacturing_fdi'
      ? 'Kê khai theo tháng (nếu doanh thu năm trước liền kề > 50 tỷ ₫) hoặc theo quý'
      : 'Kê khai theo quý (hạn nộp ngày cuối tháng đầu tiên của quý tiếp theo)';

  const riskNotes: string[] = [
    'Đối soát hóa đơn điện tử đầu vào hợp lệ và chứng từ thanh toán không dùng tiền mặt trên 20 triệu ₫.',
  ];
  if (input.sector === 'trading') {
    riskNotes.push('Kiểm soát chặt tồn kho, giá vốn hàng bán và định mức hao hụt để tránh bị ấn định thuế.');
  }
  if (input.sector === 'manufacturing_fdi') {
    riskNotes.push('Xây dựng định mức nguyên vật liệu và hồ sơ giao dịch xuyên biên giới (FCT / nhà thầu nước ngoài).');
  }
  if (input.includePayrollBhxh) {
    riskNotes.push('Đồng bộ bảng lương, hợp đồng lao động, khấu trừ thuế TNCN và hồ sơ BHXH tránh truy thu.');
  }
  if (input.includeTransferPricingOrRefund) {
    riskNotes.push('Cần chuẩn bị hồ sơ xác định giá giao dịch liên kết (NĐ 132/2020, sửa đổi bởi NĐ 20/2025) trước thời điểm quyết toán.');
  }

  return {
    recommendedPackageId,
    estimatedQuarterlyFeeVnd: baseQuarterly,
    estimatedAnnualTotalVnd: baseQuarterly * 4,
    filingCadence,
    riskNotes,
  };
}


