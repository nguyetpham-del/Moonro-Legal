import type {
  BlogCategory,
  BlogPost,
  ConsultationTicket,
  CrmLead,
  HealthCheckPackage,
  HealthCheckQuestion,
  OrderRecord,
  StatuteDocument,
} from '../types/legal';
import { SOCIAL_INSURANCE_LAW_2024_CONTENT } from './socialInsuranceLaw2024';

export const ASSETS = {
  heroBoardroom: '/src/assets/images/hero_legal_boardroom_1797783899213.jpg',
  healthCheckReview: '/src/assets/images/health_check_review_1797783900443.jpg',
  corporateGovernance: '/src/assets/images/corporate_governance_1797783901101.jpg',
  blogMaStrategy: '/src/assets/images/blog_ma_strategy_1797783900493.jpg',
  lawyerPortrait: '/src/assets/images/lawyer_portrait_lead_1797783902097.jpg',
  incorporationDesk: '/src/assets/images/incorporation_desk_1797784789590.jpg',
  ipBrandStudio: '/src/assets/images/ip_brand_studio_1797784788825.jpg',
  taxAccountingDesk: '/src/assets/images/tax_accounting_desk_1797785451591.jpg',
};

export const BLOG_CATEGORY_LABELS: Record<BlogCategory, string> = {
  phap_ly_doanh_nghiep: 'Pháp lý doanh nghiệp',
  ma_dau_tu: 'M&A & Đầu tư',
  hop_dong: 'Hợp đồng',
  lao_dong: 'Lao động',
  thue_tuan_thu: 'Thuế & Tuân thủ',
  so_huu_tri_tue: 'Sở hữu trí tuệ',
};

export const STAGE_LABELS: Record<CrmLead['stage'], string> = {
  moi: 'Mới tiếp nhận',
  dang_tu_van: 'Đang tư vấn',
  da_bao_gia: 'Đã báo giá',
  da_ky_hop_dong: 'Đã ký hợp đồng',
  dong: 'Đã đóng',
};

export const RISK_LABELS: Record<string, string> = {
  thap: 'Rủi ro thấp',
  trung_binh: 'Rủi ro trung bình',
  cao: 'Rủi ro cao',
  chua_danh_gia: 'Chưa đánh giá',
};

export const PAYMENT_STATUS_LABELS: Record<OrderRecord['paymentStatus'], string> = {
  cho_thanh_toan: 'Chờ thanh toán',
  da_xac_nhan: 'Đã xác nhận',
  huy: 'Đã hủy',
};

export const HEALTH_CHECK_PACKAGES: HealthCheckPackage[] = [
  {
    id: 'sme-foundation',
    name: 'Nền tảng pháp lý SME',
    audience: 'Dành cho startup & doanh nghiệp dưới 50 nhân sự',
    priceVnd: 15_000_000,
    billingCycle: 'một lần / kỳ rà soát',
    turnaround: '07 ngày làm việc',
    auditScope: '25 đầu mục cốt lõi',
    deliverables: [
      'Rà soát Giấy chứng nhận ĐKDN, điều lệ & thỏa thuận cổ đông',
      'Thẩm định 05 mẫu hợp đồng thương mại & cung ứng chủ chốt',
      'Kiểm tra hợp đồng lao động, nội quy & nghĩa vụ BHXH bắt buộc',
      'Báo cáo bản đồ rủi ro phân cấp đỏ, vàng, xanh kèm lộ trình khắc phục',
      '02 giờ tư vấn trực tuyến 1:1 với Luật sư phụ trách doanh nghiệp',
    ],
  },
  {
    id: 'growth-compliance',
    name: 'Khám tổng thể doanh nghiệp',
    audience: 'Dành cho doanh nghiệp tăng trưởng 50–300 nhân sự',
    priceVnd: 32_000_000,
    billingCycle: 'một lần / kỳ rà soát',
    turnaround: '12 ngày làm việc',
    auditScope: '60 đầu mục chuyên sâu',
    highlighted: true,
    badgeLabel: 'Khuyến nghị',
    deliverables: [
      'Toàn bộ phạm vi gói Nền tảng SME mở rộng kiểm tra hệ thống ủy quyền HĐQT',
      'Rà soát tuân thủ Luật Bảo vệ dữ liệu cá nhân 2025 (91/2025/QH15, thay thế NĐ 13/2023)',
      'Đánh giá rủi ro thuế, giao dịch liên kết & hóa đơn điện tử phối hợp chuyên gia',
      'Kiểm toán danh mục sở hữu trí tuệ, nhãn hiệu, bản quyền phần mềm & bí mật kinh doanh',
      'Xây dựng bộ quy chế phòng chống tranh chấp và 05 giờ tư vấn trực tiếp cùng Partner',
    ],
  },
  {
    id: 'enterprise-ma',
    name: 'Thẩm định pháp lý M&A & Tập đoàn',
    audience: 'Dành cho doanh nghiệp gọi vốn, tái cấu trúc & đa chi nhánh',
    priceVnd: 68_000_000,
    billingCycle: 'theo dự án / có thể gia hạn',
    turnaround: '20 ngày làm việc',
    auditScope: '110+ đầu mục Due Diligence',
    deliverables: [
      'Báo cáo Legal Due Diligence (LDD) song ngữ Việt, Anh chuẩn nhà đầu tư quốc tế',
      'Rà soát toàn bộ giao dịch trọng yếu, tài sản bảo đảm, khoản vay & công nợ tranh chấp',
      'Thiết kế cấu trúc vốn, điều khoản chống pha loãng & cơ chế thoát vốn (Exit Clause)',
      'Đánh giá điều kiện kinh doanh có điều kiện & giấy phép chuyên ngành cho toàn hệ thống',
      'Đồng hành đàm phán trực tiếp cùng Hội đồng Quản trị và hỗ trợ ưu tiên 24/7',
    ],
  },
];

export const HEALTH_CHECK_QUESTIONS: HealthCheckQuestion[] = [
  {
    id: 'governance',
    domain: 'Quản trị & Điều lệ',
    question: 'Điều lệ công ty và thỏa thuận cổ đông có được cập nhật theo Luật Doanh nghiệp hiện hành?',
    options: [
      { label: 'Chưa có thỏa thuận cổ đông hoặc dùng mẫu cũ trên 3 năm', score: 5 },
      { label: 'Có văn bản nhưng chưa rà soát quyền phủ quyết & thoái vốn', score: 12 },
      { label: 'Đã được luật sư rà soát và cập nhật trong 12 tháng qua', score: 20 },
    ],
  },
  {
    id: 'contracts',
    domain: 'Hợp đồng thương mại',
    question: 'Tỷ lệ hợp đồng đầu ra/đầu vào trọng yếu được thẩm định trước khi ký kết?',
    options: [
      { label: 'Thường sử dụng mẫu đối tác gửi và ký trực tiếp', score: 5 },
      { label: 'Chỉ thẩm định hợp đồng giá trị rất lớn', score: 12 },
      { label: 'Có bộ hợp đồng chuẩn và quy trình rà soát pháp lý bắt buộc', score: 20 },
    ],
  },
  {
    id: 'labor',
    domain: 'Lao động & Nhân sự',
    question: 'Hệ thống nội quy lao động, thỏa ước và cơ chế chấm dứt hợp đồng của doanh nghiệp hiện ra sao?',
    options: [
      { label: 'Chưa đăng ký nội quy lao động hoặc thiếu phụ lục bảo mật', score: 6 },
      { label: 'Đã có đủ mẫu cơ bản nhưng chưa chuẩn hóa KPI & kỷ luật', score: 13 },
      { label: 'Chuẩn hóa đầy đủ, bảo mật NDA/không cạnh tranh chặt chẽ', score: 20 },
    ],
  },
  {
    id: 'data',
    domain: 'Dữ liệu cá nhân & IP',
    question: 'Doanh nghiệp đã thực hiện hồ sơ đánh giá tác động xử lý dữ liệu cá nhân (Luật 91/2025/QH15, thay thế NĐ 13/2023) và đăng ký nhãn hiệu?',
    options: [
      { label: 'Chưa triển khai hoặc chưa rõ nghĩa vụ tuân thủ', score: 4 },
      { label: 'Đã nộp đơn nhãn hiệu nhưng chưa hoàn thiện quy chế dữ liệu', score: 12 },
      { label: 'Đã hoàn tất đăng ký IP trọng yếu và quy chế bảo mật dữ liệu', score: 20 },
    ],
  },
  {
    id: 'tax',
    domain: 'Thuế & Tuân thủ',
    question: 'Các giao dịch với bên liên kết, chi phí dịch vụ và chứng từ điện tử có được kiểm soát định kỳ?',
    options: [
      { label: 'Chỉ kế toán xử lý cuối năm, chưa kiểm tra rủi ro pháp lý thuế', score: 6 },
      { label: 'Rà soát định kỳ theo quý nhưng chưa lập hồ sơ giải trình sẵn', score: 13 },
      { label: 'Kiểm soát chặt chẽ và có hồ sơ chứng từ minh bạch cho mọi giao dịch', score: 20 },
    ],
  },
];

export const STATUTE_LIBRARY: StatuteDocument[] = [
  {
    id: 'ldn-2020',
    documentNumber: '59/2020/QH14',
    title: 'Luật Doanh nghiệp 2020 (sửa đổi bởi Luật 76/2025/QH15)',
    category: 'phap_ly_doanh_nghiep',
    effectiveDate: '01/07/2025 (bản sửa đổi)',
    status: 'Cập nhật mới',
    summary: 'Quy định về thành lập, tổ chức quản lý, tổ chức lại, giải thể doanh nghiệp. Bản sửa đổi 76/2025/QH15 bổ sung quy định kê khai chủ sở hữu hưởng lợi và bãi bỏ tài khoản đăng ký kinh doanh cũ.',
    keyArticles: [
      { article: 'Điều 24', content: 'Điều lệ công ty là văn bản nền tảng quy định cơ cấu tổ chức, tỷ lệ biểu quyết và cơ chế giải quyết bất đồng nội bộ.' },
      { article: 'Điều 47 & 113', content: 'Nghĩa vụ góp đủ vốn trong 90 ngày kể từ ngày được cấp Giấy chứng nhận đăng ký doanh nghiệp.' },
      { article: 'Chủ sở hữu hưởng lợi', content: 'Bổ sung nghĩa vụ kê khai thông tin chủ sở hữu hưởng lợi theo Luật 76/2025/QH15 nhằm minh bạch hóa sở hữu và phòng chống rửa tiền.' },
    ],
    enterpriseChecklist: [
      'Cập nhật thông tin chủ sở hữu hưởng lợi và danh sách cổ đông/thành viên sáng lập đúng hạn.',
      'Chuẩn hóa quy chế triệu tập họp trực tuyến của HĐQT/HĐTV.',
      'Sử dụng tài khoản định danh điện tử mới thay thế tài khoản đăng ký kinh doanh cũ đã bãi bỏ.',
    ],
  },
  {
    id: 'bll-2019',
    documentNumber: '45/2019/QH14',
    title: 'Bộ luật Lao động 2019',
    category: 'lao_dong',
    effectiveDate: '01/01/2021',
    status: 'Còn hiệu lực',
    summary: 'Khung pháp lý toàn diện điều chỉnh quan hệ lao động, hợp đồng, tiền lương, thời giờ làm việc, kỷ luật lao động và giải quyết tranh chấp.',
    keyArticles: [
      { article: 'Điều 13', content: 'Phân biệt hợp đồng lao động dựa trên bản chất công việc, trả công và sự quản lý điều hành (tránh rủi ro hợp đồng dịch vụ trá hình).' },
      { article: 'Điều 36', content: 'Các trường hợp và thời hạn báo trước khi người sử dụng lao động đơn phương chấm dứt hợp đồng.' },
      { article: 'Điều 118 & 119', content: 'Doanh nghiệp sử dụng từ 10 người lao động trở lên bắt buộc đăng ký nội quy lao động bằng văn bản.' },
    ],
    enterpriseChecklist: [
      'Rà soát toàn bộ hợp đồng cộng tác viên/tư vấn cá nhân tránh nguy cơ truy thu BHXH.',
      'Đăng ký nội quy lao động cập nhật điều khoản phòng chống quấy rối tại nơi làm việc.',
      'Bổ sung thỏa thuận bảo mật thông tin (NDA) độc lập cho vị trí quản lý.',
    ],
  },
  {
    id: 'luat-bvdlcn-2025',
    documentNumber: '91/2025/QH15',
    title: 'Luật Bảo vệ dữ liệu cá nhân 2025 & NĐ 356/2025/NĐ-CP',
    category: 'thue_tuan_thu',
    effectiveDate: '01/01/2026',
    status: 'Cập nhật mới',
    summary: 'Thay thế hoàn toàn Nghị định 13/2023/NĐ-CP từ ngày 01/01/2026. Nâng khung pháp lý lên cấp Luật với chế tài xử phạt rõ ràng cho hoạt động thu thập, lưu trữ, xử lý và chuyển dữ liệu cá nhân xuyên biên giới.',
    keyArticles: [
      { article: 'Thay thế NĐ 13/2023', content: 'Áp dụng biểu mẫu và quy định mới theo Luật 91/2025/QH15 và Nghị định hướng dẫn 356/2025/NĐ-CP.' },
      { article: 'Chế tài xử phạt', content: 'Phạt nặng hành vi mua bán dữ liệu cá nhân trái phép hoặc vi phạm chuyển dữ liệu xuyên biên giới.' },
      { article: 'Quyền chủ thể dữ liệu', content: 'Củng cố quyền được biết, đồng ý, truy cập, chỉnh sửa, xóa và yêu cầu bồi thường thiệt hại.' },
    ],
    enterpriseChecklist: [
      'Cập nhật lại hồ sơ đánh giá tác động xử lý dữ liệu cá nhân theo biểu mẫu Nghị định 356/2025/NĐ-CP.',
      'Rà soát chính sách quyền riêng tư và quy trình thu thập sự đồng ý trên website.',
      'Bổ nhiệm nhân sự/bộ phận phụ trách bảo vệ dữ liệu cá nhân nội bộ.',
    ],
  },
  {
    id: 'ltm-2005',
    documentNumber: '36/2005/QH11',
    title: 'Luật Thương mại 2005',
    category: 'hop_dong',
    effectiveDate: '01/01/2006',
    status: 'Còn hiệu lực',
    summary: 'Điều chỉnh hoạt động mua bán hàng hóa, cung ứng dịch vụ, đại diện thương mại, xúc tiến và chế tài vi phạm hợp đồng thương mại.',
    keyArticles: [
      { article: 'Điều 301', content: 'Mức phạt vi phạm hợp đồng thương mại tối đa không quá 8% giá trị phần nghĩa vụ hợp đồng bị vi phạm.' },
      { article: 'Điều 302 & 303', content: 'Điều kiện bồi thường thiệt hại thực tế, trực tiếp và lợi ích đáng lẽ được hưởng.' },
      { article: 'Điều 294', content: 'Các trường hợp miễn trách nhiệm khi xảy ra sự kiện bất khả kháng.' },
    ],
    enterpriseChecklist: [
      'Tách biệt rõ điều khoản phạt vi phạm và bồi thường thiệt hại trong mọi hợp đồng.',
      'Quy định cơ chế thông báo sự kiện bất khả kháng kèm thời hạn cụ thể.',
      'Lựa chọn trọng tài thương mại hoặc tòa án có thẩm quyền phù hợp giá trị hợp đồng.',
    ],
  },
  {
    id: 'ldt-2020',
    documentNumber: '61/2020/QH14',
    title: 'Luật Đầu tư 2020',
    category: 'ma_dau_tu',
    effectiveDate: '01/01/2021',
    status: 'Đang sửa đổi',
    summary: 'Quy định về hoạt động đầu tư kinh doanh tại Việt Nam, ngành nghề đầu tư có điều kiện, ưu đãi đầu tư và thủ tục M&A có yếu tố nước ngoài.',
    keyArticles: [
      { article: 'Điều 26', content: 'Các trường hợp nhà đầu tư nước ngoài phải thực hiện thủ tục đăng ký góp vốn, mua cổ phần, mua phần vốn góp.' },
      { article: 'Điều 7 & Phụ lục IV', content: 'Danh mục ngành, nghề đầu tư kinh doanh có điều kiện cần kiểm tra kỹ trước khi triển khai.' },
    ],
    enterpriseChecklist: [
      'Kiểm tra tỷ lệ sở hữu nước ngoài tối đa theo cam kết WTO và pháp luật chuyên ngành.',
      'Lập báo cáo tiến độ thực hiện dự án đầu tư định kỳ hàng quý/năm.',
    ],
  },
  {
    id: 'lshtt-2022',
    documentNumber: '07/2022/QH15',
    title: 'Luật Sở hữu trí tuệ sửa đổi 2022',
    category: 'so_huu_tri_tue',
    effectiveDate: '01/01/2023',
    status: 'Còn hiệu lực',
    summary: 'Cập nhật cơ chế bảo hộ nhãn hiệu, quyền tác giả, sáng chế, thiết kế bố trí và quy định xử lý vi phạm trên môi trường số.',
    keyArticles: [
      { article: 'Điều 73 & 74', content: 'Điều kiện phân biệt và thủ tục đăng ký bảo hộ nhãn hiệu thương mại tại Việt Nam.' },
      { article: 'Điều 39', content: 'Xác định chủ sở hữu quyền tác giả đối với tác phẩm, phần mềm được tạo ra theo giao việc hoặc hợp đồng.' },
    ],
    enterpriseChecklist: [
      'Đăng ký nhãn hiệu cho thương hiệu chính và dòng sản phẩm chủ lực trước khi mở rộng truyền thông.',
      'Ghi rõ điều khoản chuyển giao toàn bộ quyền tài sản IP trong hợp đồng thuê ngoài thiết kế/lập trình.',
    ],
  },
];

export const SEEDED_BLOG_POSTS: BlogPost[] = [
  {
    id: 'seed-kham-suc-khoe-phap-ly-toan-dien',
    title: 'Khám Sức Khỏe Pháp Lý Doanh Nghiệp Toàn Diện: Đừng để "cơn đột quỵ pháp lý" xóa sổ thành quả kinh doanh',
    slug: 'kham-suc-khoe-phap-ly-doanh-nghiep-toan-dien',
    category: 'phap_ly_doanh_nghiep',
    excerpt:
      'Khám sức khỏe pháp lý doanh nghiệp toàn diện (Legal Health Check) là bản chụp CT toàn thân giúp phát hiện sớm các lỗ hổng về quản trị, hợp đồng, nhân sự, dữ liệu và thuế trước khi trở thành khủng hoảng.',
    content: `Trong kinh doanh, 90% chủ doanh nghiệp SME và các nhà bán lẻ chỉ dồn toàn lực vào Doanh thu, Marketing, Vận hành... mà bỏ quên một "quả bom nổ chậm" nằm ngay dưới chân mình là rủi ro pháp lý.

Founder chỉ tìm đến luật sư khi tài khoản công ty bị phong tỏa, cơ quan thuế gửi quyết định truy thu hàng tỷ đồng, hoặc đối tác đồng sáng lập (Co-founder) trở mặt chiếm quyền kiểm soát. Lúc đó, mọi giải pháp chỉ còn là "chữa cháy" với cái giá cực đắt.

Khám sức khỏe pháp lý doanh nghiệp toàn diện (Legal Health Check) là bản chụp CT toàn thân doanh nghiệp giúp bạn phát hiện sớm các "khối u" hợp đồng, quản trị và thuế trước khi chúng di căn thành khủng hoảng.

## "Tử Huyệt" Pháp Lý Khiến Doanh Nghiệp Đang Tăng Trưởng Bỗng Nhiên Gục Ngã

Qua thực tiễn xử lý hàng trăm vụ tranh chấp thương mại và tái cấu trúc doanh nghiệp tại Việt Nam, 85% doanh nghiệp vừa và nhỏ đều mắc phải ít nhất 2 trong 4 lỗ hổng chí mạng sau:

### 1. Quản trị nội bộ lỏng lẻo: "Góp vốn bằng niềm tin, chia tay bằng tòa án"

- **Thực trạng:** Các Co-founder lập công ty chỉ dựa trên Điều lệ mẫu tải trên mạng. Không có Thỏa thuận cổ đông (SHA), không có cơ chế giải quyết bế tắc (Deadlock) khi tỷ lệ góp vốn là 50-50, và không có điều khoản chống pha loãng hay ràng buộc không cạnh tranh (Non-compete).
- **Hậu quả:** Khi công ty bắt đầu có lãi, mâu thuẫn bùng phát. Một bên lập "công ty sân sau" rút ruột khách hàng, bên còn lại bất lực nhìn doanh nghiệp tê liệt vì không thể triệu tập họp hay thông qua nghị quyết.

### 2. Hợp đồng thương mại sơ sài: "Ký cho có, đến lúc đền bù mới ngã ngửa"

- **Thực trạng:** Sử dụng một mẫu hợp đồng duy nhất cho mọi giao dịch; thiếu điều khoản giới hạn trách nhiệm, thiếu cơ chế phạt vi phạm và bồi thường thiệt hại độc lập, hoặc quy định bất khả kháng mơ hồ.
- **Hậu quả:** Đối tác giao hàng chậm làm đứt gãy chuỗi cung ứng mùa cao điểm (Mega Sale), nhưng bạn không thể phạt hay đòi bồi thường vì hợp đồng không cài cắm điều khoản chế tài đủ mạnh. Ngược lại, bạn dễ dàng bị khách hàng lớn ép điều khoản, giam công nợ vô thời hạn.

### 3. Rủi ro Nhân sự & Bảo mật dữ liệu: "Chảy máu chất xám và tệp khách hàng"

- **Thực trạng:** Hợp đồng lao động sai loại, quy chế lương thưởng không rõ ràng, thiếu thỏa thuận bảo mật thông tin (NDA) và quyền sở hữu trí tuệ đối với tài sản số (fanpage, dữ liệu CRM, mã nguồn, thiết kế).
- **Hậu quả:** Nhân sự chủ chốt nghỉ việc, mang theo toàn bộ data khách hàng sang đối thủ hoặc tự mở shop cạnh tranh trực tiếp. Khi bị sa thải, họ quay ngược lại kiện doanh nghiệp ra tòa vì "sa thải trái pháp luật" (theo Bộ luật Lao động 2019), buộc công ty phải bồi thường và nhận trở lại làm việc.

### 4. Tuân thủ Thuế, Thương mại điện tử & Giấy phép con

- **Thực trạng:** Doanh thu trên sàn TMĐT, website, social commerce tăng vọt nhưng dòng tiền cá nhân và pháp nhân lẫn lộn; kinh doanh ngành nghề có điều kiện (mỹ phẩm, thực phẩm chức năng, giáo dục...) nhưng thiếu giấy phép con hoặc công bố sản phẩm sai quy định.
- **Hậu quả:** Bị truy thu thuế, phạt chậm nộp lên tới hàng trăm triệu hoặc hàng tỷ đồng; bị đình chỉ hoạt động hoặc gỡ bỏ gian hàng ngay giữa mùa cao điểm bán hàng.

## Khám Sức Khỏe Pháp Lý Toàn Diện Gồm Những Gì? (5 Hạng Mục Cốt Lõi)

Một quy trình Legal Health Check chuẩn mực không chỉ dừng lại ở việc "đọc lướt giấy tờ", mà là sự rà soát chuyên sâu trên 5 trụ cột sống còn của doanh nghiệp (gồm hạng mục rà soát, nội dung kiểm tra trọng tâm và mục tiêu bảo vệ thân chủ):

### 1. Cấu trúc Vốn & Quản trị Nội bộ
- **Nội dung kiểm tra trọng tâm:** Điều lệ công ty, Thỏa thuận cổ đông (SHA), Biên bản họp ĐHĐCĐ/HĐQT, Sổ đăng ký cổ đông.
- **Mục tiêu bảo vệ thân chủ:** Khóa chặt quyền kiểm soát của Founder; ngăn chặn nguy cơ bị thâu tóm hoặc bế tắc quản trị.

### 2. Hệ thống Hợp đồng Thương mại
- **Nội dung kiểm tra trọng tâm:** Hợp đồng mua bán, phân phối, đại lý, hợp tác kinh doanh (BCC), SLA với đối tác vận hành.
- **Mục tiêu bảo vệ thân chủ:** Xóa bỏ các "bẫy" bất lợi; cài cắm điều khoản bảo vệ dòng tiền và quyền đơn phương chấm dứt an toàn.

### 3. Lao động & Sở hữu Trí tuệ (IP)
- **Nội dung kiểm tra trọng tâm:** Hợp đồng lao động, Nội quy lao động, Thỏa thuận bảo mật (NDA), Đăng ký nhãn hiệu, bản quyền.
- **Mục tiêu bảo vệ thân chủ:** Ngăn chặn nhân sự đánh cắp data và bí mật kinh doanh; bảo vệ thương hiệu trước nạn hàng giả, nhái.

### 4. Tuân thủ & Giấy phép Con
- **Nội dung kiểm tra trọng tâm:** Giấy chứng nhận ĐKDN, Giấy phép kinh doanh có điều kiện, quy định về TMĐT và bảo vệ dữ liệu cá nhân (theo Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP có hiệu lực từ 01/01/2026, thay thế Nghị định 13/2023/NĐ-CP).
- **Mục tiêu bảo vệ thân chủ:** Đảm bảo vận hành hợp pháp 100%, tránh rủi ro bị phạt hành chính hoặc đình chỉ hoạt động đột ngột.

### 5. Sức khỏe Thuế & Công nợ
- **Nội dung kiểm tra trọng tâm:** Cấu trúc hóa đơn, chứng từ chi phí hợp lệ, quy trình thu hồi nợ xấu và xử lý tranh chấp thương mại.
- **Mục tiêu bảo vệ thân chủ:** Tối ưu nghĩa vụ thuế hợp pháp; chuẩn hóa hồ sơ để sẵn sàng thu hồi công nợ qua Tòa án hoặc Trọng tài.

## Quy Trình 4 Bước Thực Hiện "Khám Sức Khỏe Pháp Lý" Chuẩn Chuyên Gia

- **Bước 1: Thu thập & Khoanh vùng rủi ro (Legal Intake):** Rà soát toàn bộ hồ sơ pháp lý hiện hành của doanh nghiệp dựa trên mô hình kinh doanh thực tế (B2B, B2C, Bán lẻ đa kênh, Chuỗi nhượng quyền...).
- **Bước 2: Chẩn đoán & Đánh giá mức độ nghiêm trọng (Risk Scoring):** Phân loại các lỗ hổng thành 3 cấp độ gồm **Đỏ** (Nguy cơ mất tiền hoặc đình chỉ ngay lập tức), **Vàng** (Rủi ro tiềm ẩn khi có tranh chấp), và **Xanh** (Cần tối ưu để chuẩn hóa).
- **Bước 3: Xây dựng Phác đồ Điều trị & Tái cấu trúc (Remediation Plan):** Đưa ra giải pháp thực chiến cho từng lỗ hổng: sửa đổi Điều lệ, soạn lại bộ Hợp đồng mẫu chuẩn, thiết lập quy chế nội bộ, hoàn thiện giấy phép.
- **Bước 4: Thiết lập Hàng rào Phòng vệ Dài hạn (Legal Shield):** Bàn giao bộ công cụ pháp lý chuẩn hóa và hướng dẫn đội ngũ vận hành áp dụng để doanh nghiệp tự miễn nhiễm với các rủi ro tương tự trong tương lai.

## Khi Nào Doanh Nghiệp Của Bạn Bắt Buộc Phải "Đi Khám" Ngay Lập Tức?

Đừng đợi đến khi có trát của Tòa án hay quyết định thanh tra thuế. Hãy kích hoạt gói Khám sức khỏe pháp lý toàn diện ngay nếu doanh nghiệp của bạn đang ở một trong các giai đoạn sau:

- Doanh thu bắt đầu tăng trưởng nóng, mở rộng quy mô nhân sự trên 20 người hoặc mở thêm chi nhánh, chuỗi cửa hàng.
- Chuẩn bị gọi vốn từ nhà đầu tư thiên thần, quỹ đầu tư (VC/PE) hoặc chuẩn bị M&A, nhượng quyền thương hiệu.
- Có sự thay đổi về cơ cấu cổ đông, thêm hoặc bớt Co-founder, hoặc đang có dấu hiệu mâu thuẫn lợi ích nội bộ.
- Chưa từng có luật sư rà soát lại toàn bộ hệ thống hợp đồng và quy chế nội bộ trong vòng 12 tháng qua.

## Lời Khuyên Từ Cố Vấn Pháp Lý Chiến Lược

> "Chi phí để phòng ngừa một rủi ro pháp lý luôn rẻ hơn gấp 10 đến 100 lần chi phí để giải quyết một vụ kiện hay một đợt truy thu thuế. Một doanh nghiệp vững mạnh không chỉ là doanh nghiệp kiếm được nhiều tiền, mà là doanh nghiệp giữ được tiền và bảo vệ được quyền kiểm soát của người sáng lập."

Bạn có chắc chắn doanh nghiệp của mình đang không ôm một "quả bom pháp lý" nào?

**Đăng Ký Gói Khám Sức Khỏe Pháp Lý Doanh Nghiệp Ngay Hôm Nay** và nhận ngay: **Báo cáo chẩn đoán 15+ điểm rủi ro trọng yếu & Bộ Checklist chuẩn hóa pháp lý dành riêng cho mô hình kinh doanh của bạn.**

Cam kết **bảo mật thông tin tuyệt đối 100%** bằng thỏa thuận bảo mật (NDA) trước khi tiếp nhận hồ sơ.`,
    coverImage: ASSETS.heroBoardroom,
    authorUid: 'moonro-editorial',
    authorName: 'Ban Biên tập Moonro Legal',
    authorTitle: 'Phòng Pháp Lý Doanh Nghiệp Toàn Diện, Moonro Legal',
    tags: ['Khám sức khỏe pháp lý', 'Legal Health Check', 'Quản trị SME', 'Phòng ngừa rủi ro', 'Tuân thủ doanh nghiệp'],
    readTimeMinutes: 7,
    status: 'published',
    publishedAt: '2026-12-24T14:15:00.000Z',
    createdAt: '2026-12-24T14:15:00.000Z',
    updatedAt: '2026-12-24T14:15:00.000Z',
    isSeeded: true,
  },
  {
    id: 'seed-luat-bao-hiem-xa-hoi-2024',
    title: 'Toàn văn Luật Bảo hiểm xã hội 2024 (hiệu lực từ 01/07/2025) & những điểm mới trọng tâm',
    slug: 'toan-van-luat-bao-hiem-xa-hoi-2024',
    category: 'lao_dong',
    excerpt:
      'Tổng hợp toàn văn Luật Bảo hiểm xã hội gồm 11 Chương, 141 Điều có hiệu lực từ 01/07/2025, kèm tóm tắt điểm mới về đối tượng đóng bắt buộc, điều kiện lương hưu 15 năm và chế tài chậm đóng, trốn đóng.',
    content: SOCIAL_INSURANCE_LAW_2024_CONTENT,
    coverImage: ASSETS.corporateGovernance,
    authorUid: 'moonro-editorial',
    authorName: 'Ban Biên tập Moonro Legal',
    authorTitle: 'Phòng Pháp chế Lao động & Tuân thủ, Moonro Legal',
    tags: ['Luật BHXH 2024', 'Bảo hiểm xã hội', 'Lao động', 'Tuân thủ doanh nghiệp'],
    readTimeMinutes: 60,
    status: 'published',
    publishedAt: '2026-12-24T12:35:00.000Z',
    createdAt: '2026-12-24T12:35:00.000Z',
    updatedAt: '2026-12-24T12:35:00.000Z',
    isSeeded: true,
  },
  {
    id: 'seed-kham-suc-khoe-phap-ly-2026',
    title: 'Khám sức khỏe pháp lý doanh nghiệp 2026: 5 điểm mù khiến SME dễ mất quyền kiểm soát',
    slug: 'kham-suc-khoe-phap-ly-doanh-nghiep-2026',
    category: 'phap_ly_doanh_nghiep',
    excerpt: 'Phần lớn tranh chấp cổ đông, truy thu thuế và phạt hợp đồng không phát sinh bất ngờ mà tích tụ từ các khoảng trống pháp lý kéo dài 12–24 tháng.',
    content: `Nhiều doanh nghiệp chỉ tìm đến luật sư khi nhận được công văn thanh tra hoặc thông báo khởi kiện. Lúc đó, chi phí xử lý thường cao gấp 5–10 lần chi phí rà soát phòng ngừa.

## 1. Thỏa thuận cổ đông thiếu cơ chế phá vỡ thế bế tắc
Điều lệ mẫu khi thành lập doanh nghiệp hiếm khi giải quyết được tình huống hai nhóm cổ đông bất đồng chiến lược hoặc một nhà sáng lập rời đi trước hạn.

## 2. Hợp đồng thương mại vượt trần phạt 8%
Theo Điều 301 Luật Thương mại 2005, mức phạt vi phạm bị giới hạn tối đa 8% giá trị phần nghĩa vụ bị vi phạm. Rất nhiều doanh nghiệp đưa mức phạt 20–30% vào hợp đồng nhưng điều khoản này dễ bị tuyên vô hiệu một phần khi tranh chấp.

## 3. Lỗ hổng dữ liệu cá nhân theo Luật Bảo vệ dữ liệu cá nhân 2025
Từ ngày 01/01/2026, Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 và Nghị định 356/2025/NĐ-CP đã thay thế hoàn toàn Nghị định 13/2023/NĐ-CP. Doanh nghiệp sử dụng CRM, phần mềm nhân sự hoặc dịch vụ đám mây đặt máy chủ tại nước ngoài cần rà soát lại biểu mẫu và hồ sơ đánh giá tác động theo quy định mới.

> Khuyến nghị từ Moonro Legal: Doanh nghiệp tăng trưởng nên thực hiện kỳ khám sức khỏe pháp lý định kỳ 12 tháng/lần để chuyển rủi ro từ bị động sang có thể định lượng và kiểm soát.

## Lộ trình thực hiện gợi ý
- Bước 1: Kiểm kê toàn bộ hồ sơ pháp nhân, hợp đồng trọng yếu và nhân sự.
- Bước 2: Phân loại rủi ro theo mức độ nghiêm trọng (Đỏ, Vàng, Xanh).
- Bước 3: Ưu tiên khắc phục nhóm rủi ro có nguy cơ đình chỉ hoạt động hoặc thất thoát dòng tiền trong 30 ngày đầu.`,
    coverImage: ASSETS.healthCheckReview,
    authorUid: 'moonro-editorial',
    authorName: 'LS. Phạm Minh Nguyệt',
    authorTitle: 'Luật sư Điều hành, Moonro Legal',
    tags: ['Khám pháp lý', 'Quản trị SME', 'Tuân thủ 2026'],
    readTimeMinutes: 5,
    status: 'published',
    publishedAt: '2026-11-18T08:00:00.000Z',
    createdAt: '2026-11-18T08:00:00.000Z',
    updatedAt: '2026-11-18T08:00:00.000Z',
    isSeeded: true,
  },
  {
    id: 'seed-due-diligence-ma',
    title: 'Chuẩn bị hồ sơ Legal Due Diligence trước vòng gọi vốn Series A & M&A',
    slug: 'chuan-bi-legal-due-diligence-truoc-goi-von-ma',
    category: 'ma_dau_tu',
    excerpt: 'Những câu hỏi đầu tiên mà đội ngũ pháp chế của quỹ đầu tư sẽ đặt ra khi thẩm định công ty mục tiêu tại Việt Nam.',
    content: `Trong mọi thương vụ gọi vốn hoặc mua bán sáp nhập (M&A), giai đoạn thẩm định pháp lý (Legal Due Diligence) thường quyết định trực tiếp đến định giá và các điều khoản bảo lưu thanh toán (escrow).

## Tài liệu nào thường bị đánh dấu rủi ro cao?
- Chuỗi sở hữu quyền sử dụng phần mềm, mã nguồn và nhãn hiệu không có hợp đồng chuyển giao rõ ràng từ đội ngũ sáng lập ban đầu.
- Biên bản họp Đại hội đồng cổ đông và sổ đăng ký cổ đông không khớp với tỷ lệ vốn thực góp.
- Hợp đồng thuê mặt bằng hoặc giấy phép con không đủ điều kiện chuyển tiếp khi thay đổi cơ cấu sở hữu.

## Cách tổ chức Phòng dữ liệu ảo (Data Room)
Một cấu trúc Data Room gọn gàng gồm 6 thư mục chính (Pháp nhân, Vốn & Cổ đông, Hợp đồng trọng yếu, Lao động & Bảo hiểm, Sở hữu trí tuệ, Thuế & Tranh chấp) có thể rút ngắn thời gian thẩm định từ 6 tuần xuống còn 2–3 tuần.

> Thực tiễn cho thấy các doanh nghiệp tự khám sức khỏe pháp lý trước 90 ngày khi mở Data Room thường giữ được định giá mục tiêu và giảm thiểu điều kiện tiên quyết (CP) bất lợi.`,
    coverImage: ASSETS.blogMaStrategy,
    authorUid: 'moonro-editorial',
    authorName: 'LS. Trần Hoàng Quân',
    authorTitle: 'Giám đốc Mảng M&A & Đầu tư',
    tags: ['M&A', 'Gọi vốn', 'Due Diligence'],
    readTimeMinutes: 4,
    status: 'published',
    publishedAt: '2026-10-29T09:30:00.000Z',
    createdAt: '2026-10-29T09:30:00.000Z',
    updatedAt: '2026-10-29T09:30:00.000Z',
    isSeeded: true,
  },
  {
    id: 'seed-hop-dong-lao-dong-nda',
    title: 'Thiết kế điều khoản bảo mật thông tin và không cạnh tranh hiệu lực tại Việt Nam',
    slug: 'dieu-khoan-bao-mat-thong-tin-va-khong-canh-tranh',
    category: 'lao_dong',
    excerpt: 'Phân tích ranh giới pháp lý giữa quyền tự do làm việc của người lao động và quyền bảo vệ bí mật kinh doanh của doanh nghiệp.',
    content: `Rất nhiều doanh nghiệp công nghệ và thương mại gặp tình huống nhân sự chủ chốt nghỉ việc mang theo danh sách khách hàng, bảng giá hoặc mã nguồn nội bộ.

## Vì sao nên ký thỏa thuận NDA độc lập?
Thay vì chỉ chèn 2–3 dòng bảo mật chung chung trong hợp đồng lao động, một Thỏa thuận bảo mật (NDA) độc lập quy định rõ phạm vi "thông tin mật", thời hạn bảo mật sau khi nghỉ việc và trách nhiệm bồi thường thiệt hại sẽ tăng tính khả thi rõ rệt khi xảy ra tranh chấp.

## Lưu ý về điều khoản không cạnh tranh (NCA)
Pháp luật lao động Việt Nam hiện vẫn tồn tại nhiều quan điểm xét xử khác nhau về NCA. Do đó, doanh nghiệp nên kết hợp cơ chế thưởng giữ chân hợp pháp, phân quyền truy cập dữ liệu tối thiểu và định nghĩa cụ thể đối tượng bí mật kinh doanh để bảo vệ tài sản trí tuệ.`,
    coverImage: ASSETS.corporateGovernance,
    authorUid: 'moonro-editorial',
    authorName: 'LS. Vũ Ngọc Lan',
    authorTitle: 'Trưởng nhóm Pháp lý Lao động',
    tags: ['Lao động', 'NDA', 'Bí mật kinh doanh'],
    readTimeMinutes: 4,
    status: 'published',
    publishedAt: '2026-10-12T07:45:00.000Z',
    createdAt: '2026-10-12T07:45:00.000Z',
    updatedAt: '2026-10-12T07:45:00.000Z',
    isSeeded: true,
  },
];

export const DEMO_CRM_LEADS: CrmLead[] = [
  {
    id: 'demo-lead-1',
    ownerId: 'demo',
    companyName: 'Công ty CP Công nghệ Bắc Việt',
    contactName: 'Nguyễn Thanh Hải',
    email: 'hai.nt@bacviettech.example',
    phone: '0904556789',
    taxCode: '0109234567',
    packageInterest: 'Khám tổng thể doanh nghiệp',
    riskScore: 62,
    riskLevel: 'trung_binh',
    stage: 'da_bao_gia',
    source: 'kham_phap_ly',
    notes: 'Cần hoàn tất rà soát NĐ 13/2023 và chuẩn hóa hợp đồng SaaS trước quý I.',
    createdAt: '2026-12-12T03:00:00.000Z',
    updatedAt: '2026-12-18T08:15:00.000Z',
    isDemo: true,
  },
  {
    id: 'demo-lead-2',
    ownerId: 'demo',
    companyName: 'Tập đoàn Phân phối Nam An',
    contactName: 'Lê Thu Trang',
    email: 'trang.le@namangroup.example',
    phone: '0912334455',
    taxCode: '0315678901',
    packageInterest: 'Thẩm định pháp lý M&A & Tập đoàn',
    riskScore: 44,
    riskLevel: 'cao',
    stage: 'dang_tu_van',
    source: 'tu_van_24_7',
    notes: 'Đang chuẩn bị vòng M&A chiến lược với nhà đầu tư Nhật Bản.',
    createdAt: '2026-12-14T09:20:00.000Z',
    updatedAt: '2026-12-19T11:00:00.000Z',
    isDemo: true,
  },
  {
    id: 'demo-lead-3',
    ownerId: 'demo',
    companyName: 'Công ty TNHH Thiết kế Mộc Lâm',
    contactName: 'Đỗ Hoàng Phúc',
    email: 'phuc.do@moclamdesign.example',
    phone: '0987223344',
    taxCode: '0318901234',
    packageInterest: 'Nền tảng pháp lý SME',
    riskScore: 71,
    riskLevel: 'trung_binh',
    stage: 'da_ky_hop_dong',
    source: 'thanh_toan',
    notes: 'Đã thanh toán gói SME, hẹn bàn giao báo cáo sơ bộ ngày 26/12.',
    createdAt: '2026-12-10T04:10:00.000Z',
    updatedAt: '2026-12-16T06:40:00.000Z',
    isDemo: true,
  },
];

export const DEMO_ORDERS: OrderRecord[] = [
  {
    id: 'demo-order-1',
    orderCode: 'MR-84K29A',
    ownerId: 'demo',
    companyName: 'Công ty TNHH Thiết kế Mộc Lâm',
    contactName: 'Đỗ Hoàng Phúc',
    email: 'phuc.do@moclamdesign.example',
    phone: '0987223344',
    taxCode: '0318901234',
    packageId: 'sme-foundation',
    packageName: 'Nền tảng pháp lý SME',
    subtotal: 15_000_000,
    discountCode: 'MOONRO10',
    discountAmount: 1_500_000,
    vatAmount: 1_080_000,
    totalAmount: 14_580_000,
    paymentMethod: 'vietqr',
    paymentStatus: 'da_xac_nhan',
    createdAt: '2026-12-10T04:10:00.000Z',
    updatedAt: '2026-12-10T04:22:00.000Z',
    isDemo: true,
  },
  {
    id: 'demo-order-2',
    orderCode: 'MR-91B55C',
    ownerId: 'demo',
    companyName: 'Công ty CP Công nghệ Bắc Việt',
    contactName: 'Nguyễn Thanh Hải',
    email: 'hai.nt@bacviettech.example',
    phone: '0904556789',
    taxCode: '0109234567',
    packageId: 'growth-compliance',
    packageName: 'Khám tổng thể doanh nghiệp',
    subtotal: 32_000_000,
    discountCode: '',
    discountAmount: 0,
    vatAmount: 2_560_000,
    totalAmount: 34_560_000,
    paymentMethod: 'visa_mastercard',
    paymentStatus: 'cho_thanh_toan',
    createdAt: '2026-12-18T08:30:00.000Z',
    updatedAt: '2026-12-18T08:30:00.000Z',
    isDemo: true,
  },
];

export const DEMO_CONSULTATIONS: ConsultationTicket[] = [
  {
    id: 'demo-consult-1',
    ticketCode: 'TV-2041XP',
    ownerId: 'demo',
    clientName: 'Lê Thu Trang',
    companyName: 'Tập đoàn Phân phối Nam An',
    email: 'trang.le@namangroup.example',
    domain: 'M&A & Đầu tư',
    urgency: 'khan_cap',
    subject: 'Thẩm định điều khoản bảo đảm khi mua 51% cổ phần chuỗi kho lạnh',
    summary: 'Cần luật sư rà soát giới hạn bồi hoàn (indemnity cap) và cơ chế kiểm toán thuế trước khi ký Term Sheet.',
    ndaAccepted: true,
    status: 'dang_xu_ly',
    createdAt: '2026-12-19T02:15:00.000Z',
    updatedAt: '2026-12-19T05:00:00.000Z',
    isDemo: true,
  },
];

export const PRACTICE_AREAS = [
  {
    index: '01.',
    title: 'Pháp lý doanh nghiệp & Quản trị',
    description: 'Tái cấu trúc vốn, xây dựng điều lệ chuẩn hóa, thỏa thuận cổ đông và cơ chế vận hành Hội đồng Quản trị bền vững.',
    outcome: 'Hơn 420 doanh nghiệp rà soát định kỳ',
  },
  {
    index: '02.',
    title: 'Khám sức khỏe pháp lý toàn diện',
    description: 'Chẩn đoán đa tầng từ hợp đồng, lao động, thuế đến dữ liệu cá nhân với bản đồ rủi ro định lượng rõ ràng.',
    outcome: 'Phát hiện sớm 94% lỗ hổng trọng yếu',
  },
  {
    index: '03.',
    title: 'M&A, Đầu tư & Gọi vốn',
    description: 'Thực hiện Legal Due Diligence song ngữ, chuẩn bị Data Room và đồng hành đàm phán điều khoản SPA/SHA cùng Ban lãnh đạo.',
    outcome: 'Tư vấn hơn 3.800 tỷ VND giao dịch',
  },
  {
    index: '04.',
    title: 'Thành lập doanh nghiệp & Sở hữu trí tuệ',
    description: 'Đăng ký thành lập TNHH, Cổ phần, FDI, đăng ký nhãn hiệu thương hiệu, bản quyền và bảo vệ tài sản số.',
    outcome: 'Hoàn tất hồ sơ chuẩn từ 03–15 ngày',
  },
];

export const INCORPORATION_PACKAGES: HealthCheckPackage[] = [
  {
    id: 'inc-basic',
    name: 'Thành lập Cơ bản',
    audience: 'Phù hợp công ty TNHH 1TV hoặc startup tinh gọn',
    priceVnd: 3_500_000,
    billingCycle: 'trọn gói 01 lần (đã gồm lệ phí nhà nước)',
    turnaround: '05–07 ngày làm việc',
    auditScope: 'Hồ sơ ERC & Con dấu',
    deliverables: [
      'Tra cứu tên doanh nghiệp chống trùng lặp & tư vấn mã ngành chuẩn',
      'Soạn thảo điều lệ công ty, danh sách thành viên/cổ đông & hồ sơ ĐKDN',
      'Đại diện nộp hồ sơ tại Sở KH&ĐT và nhận Giấy chứng nhận ERC',
      'Khắc con dấu pháp nhân tròn & công bố mẫu dấu, thông tin doanh nghiệp',
      'Hướng dẫn nghĩa vụ góp vốn 90 ngày và thủ tục thuế ban đầu',
    ],
  },
  {
    id: 'inc-growth',
    name: 'Thành lập Trọn gói',
    audience: 'Dành cho công ty TNHH 2TV & Cổ phần vận hành ngay',
    priceVnd: 7_900_000,
    billingCycle: 'trọn gói 01 lần / sẵn sàng xuất hóa đơn',
    turnaround: '03–05 ngày làm việc',
    auditScope: 'Vận hành & Thuế ban đầu',
    highlighted: true,
    badgeLabel: 'Khuyến nghị',
    deliverables: [
      'Toàn bộ hạng mục gói Cơ bản kèm ưu tiên xử lý nhanh 03–05 ngày',
      'Tích hợp chữ ký số USB Token (01 năm) & gói 300 hóa đơn điện tử',
      'Hỗ trợ mở tài khoản ngân hàng doanh nghiệp & đăng ký nộp thuế điện tử',
      'Khai báo thuế ban đầu & bảng hiệu công ty (không tính phí tờ khai lệ phí môn bài do đã bãi bỏ từ 01/01/2026)',
      'Tra cứu sơ bộ khả năng bảo hộ tên thương hiệu & tư vấn 01 giờ cùng Luật sư',
    ],
  },
  {
    id: 'inc-fdi',
    name: 'Thành lập FDI & Cổ phần lớn',
    audience: 'Dành cho nhà đầu tư nước ngoài & doanh nghiệp gọi vốn',
    priceVnd: 24_000_000,
    billingCycle: 'theo dự án / có hợp đồng song ngữ',
    turnaround: '15–25 ngày làm việc',
    auditScope: 'IRC + ERC & Thỏa thuận cổ đông',
    deliverables: [
      'Tư vấn điều kiện tiếp cận thị trường & tỷ lệ vốn nước ngoài theo WTO',
      'Thực hiện trọn gói Giấy chứng nhận đăng ký đầu tư (IRC) và ERC',
      'Soạn thảo Điều lệ song ngữ Việt, Anh & dự thảo Thỏa thuận cổ đông (SHA)',
      'Hướng dẫn mở tài khoản vốn đầu tư trực tiếp (DICA) đúng quy định NHNN',
      'Rà soát hợp đồng thuê trụ sở & đồng hành pháp lý 30 ngày đầu vận hành',
    ],
  },
];

export const IP_BRAND_PACKAGES: HealthCheckPackage[] = [
  {
    id: 'ip-trademark-basic',
    name: 'Đăng ký Nhãn hiệu cơ bản',
    audience: 'Bảo hộ tên thương hiệu hoặc logo cho 01 nhóm Nice',
    priceVnd: 4_200_000,
    billingCycle: 'mỗi đơn / 01 nhóm sản phẩm, dịch vụ',
    turnaround: '02–03 ngày nộp đơn',
    auditScope: '01 nhóm phân loại Nice',
    deliverables: [
      'Tra cứu đối chứng sơ bộ & đánh giá khả năng phân biệt tại Cục SHTT',
      'Phân nhóm sản phẩm/dịch vụ chuẩn Bảng phân loại Nice hiện hành',
      'Soạn thảo tờ khai, ủy quyền và nộp đơn lấy số ưu tiên hợp lệ',
      'Theo dõi tiến độ thẩm định hình thức và nhận thông báo chấp nhận đơn',
      'Bàn giao hồ sơ gốc và lịch nhắc các mốc gia hạn, thẩm định nội dung',
    ],
  },
  {
    id: 'ip-brand-suite',
    name: 'Bảo hộ Thương hiệu toàn diện',
    audience: 'Khóa chặt tên, logo & nhận diện cho tối đa 03 nhóm Nice',
    priceVnd: 12_500_000,
    billingCycle: 'trọn gói bảo hộ đa lớp',
    turnaround: '02–04 ngày nộp hồ sơ',
    auditScope: 'Tối đa 03 nhóm Nice + Bản quyền logo',
    highlighted: true,
    badgeLabel: 'Khuyến nghị',
    deliverables: [
      'Tra cứu chuyên sâu nhãn hiệu đối chứng (chữ, phát âm & yếu tố hình)',
      'Đăng ký bảo hộ nhãn hiệu cho tối đa 03 nhóm ngành nghề trọng yếu',
      'Đăng ký song song Quyền tác giả logo / bộ nhận diện thương hiệu',
      'Rà soát rủi ro trùng lặp tên miền & tài khoản thương mại điện tử',
      'Hỗ trợ soạn công văn giải trình nếu có thông báo dự định từ chối sơ bộ',
    ],
  },
  {
    id: 'ip-enterprise',
    name: 'Danh mục SHTT & Tài sản số',
    audience: 'Dành cho tập đoàn, công nghệ SaaS & thương hiệu chuỗi',
    priceVnd: 28_000_000,
    billingCycle: 'theo danh mục tài sản IP',
    turnaround: '05–07 ngày thiết lập',
    auditScope: 'Đa tài sản IP & Chống xâm phạm',
    deliverables: [
      'Kiểm toán toàn bộ nhãn hiệu, tên thương mại, bản quyền phần mềm & mã nguồn',
      'Đăng ký kiểu dáng công nghiệp bao bì/sản phẩm hoặc quyền tác giả phần mềm',
      'Soạn hợp đồng chuyển giao quyền SHTT từ sáng lập viên & đơn vị thuê ngoài',
      'Thiết lập quy chế bảo mật bí mật kinh doanh & nhượng quyền thương hiệu',
      'Giám sát cảnh báo đơn nhãn hiệu tương tự trong 12 tháng đầu tiên',
    ],
  },
];

export const INCORPORATION_STEPS = [
  {
    step: '01.',
    title: 'Tra cứu tên & Chọn loại hình',
    desc: 'Kiểm tra tên công ty không trùng lặp, lựa chọn TNHH, Cổ phần hay FDI và chuẩn hóa mã ngành kinh doanh.',
  },
  {
    step: '02.',
    title: 'Soạn thảo hồ sơ pháp lý',
    desc: 'Lập Điều lệ công ty chuẩn xác, danh sách cổ đông/thành viên và cơ chế người đại diện theo pháp luật.',
  },
  {
    step: '03.',
    title: 'Nộp Sở KH&ĐT & Khắc dấu',
    desc: 'Đại diện nộp hồ sơ điện tử, xử lý chỉnh sửa nếu phát sinh và bàn giao Giấy chứng nhận ĐKDN kèm dấu pháp nhân.',
  },
  {
    step: '04.',
    title: 'Thuế ban đầu & Vận hành',
    desc: 'Kích hoạt chữ ký số, hóa đơn điện tử, tài khoản ngân hàng và nhắc hạn góp vốn 90 ngày đúng luật.',
  },
];

export const IP_REGISTRATION_STEPS = [
  {
    step: '01.',
    title: 'Tra cứu khả năng bảo hộ',
    desc: 'Đối chiếu dữ liệu Cục SHTT & WIPO theo chữ, phát âm và hình khối để giảm tối đa nguy cơ bị từ chối.',
  },
  {
    step: '02.',
    title: 'Nộp đơn & Lấy ngày ưu tiên',
    desc: 'Hoàn tất phân nhóm Nice, nộp đơn điện tử/trực tiếp để xác lập quyền ưu tiên theo nguyên tắc nộp đơn đầu tiên.',
  },
  {
    step: '03.',
    title: 'Thẩm định hình thức & Công bố',
    desc: 'Theo dõi thông báo chấp nhận đơn hợp lệ (1–2 tháng) và công bố đơn trên Công báo sở hữu công nghiệp.',
  },
  {
    step: '04.',
    title: 'Thẩm định nội dung & Cấp bằng',
    desc: 'Đại diện giải trình khi cần và nhận Giấy chứng nhận đăng ký nhãn hiệu (hiệu lực 10 năm, gia hạn không giới hạn).',
  },
];

export const NICE_INDUSTRY_PRESETS = [
  { id: 'fb', label: 'F&B & Nhà hàng', classes: 'Nhóm 29, 30, 35, 43', recommendedCount: 2 },
  { id: 'tech', label: 'Công nghệ & SaaS', classes: 'Nhóm 09, 35, 38, 42', recommendedCount: 2 },
  { id: 'fashion', label: 'Thời trang & Phụ kiện', classes: 'Nhóm 18, 25, 35', recommendedCount: 2 },
  { id: 'beauty', label: 'Mỹ phẩm & Spa', classes: 'Nhóm 03, 35, 44', recommendedCount: 2 },
  { id: 'edu', label: 'Giáo dục & Đào tạo', classes: 'Nhóm 16, 41', recommendedCount: 1 },
  { id: 're', label: 'Bất động sản & Xây dựng', classes: 'Nhóm 36, 37', recommendedCount: 2 },
];

export const TAX_ACCOUNTING_PACKAGES: HealthCheckPackage[] = [
  {
    id: 'tax-basic',
    name: 'Báo cáo thuế Cơ bản',
    audience: 'Dành cho startup mới lập hoặc doanh nghiệp ≤ 30 hóa đơn/quý',
    priceVnd: 1_500_000,
    billingCycle: 'mỗi quý (tương đương 500.000 ₫/tháng)',
    turnaround: 'Báo cáo trước hạn 05 ngày',
    auditScope: 'Tối đa 30 hóa đơn / quý',
    deliverables: [
      'Lập và nộp tờ khai thuế GTGT, TNCN định kỳ theo quý đúng thời hạn',
      'Kiểm tra tính hợp lệ, hợp pháp của hóa đơn điện tử đầu vào và đầu ra',
      'Cân đối số liệu tạm tính thuế TNDN hàng quý và nhắc lịch nộp thuế',
      'Lưu trữ sổ sách kế toán điện tử và bàn giao chứng từ cuối kỳ',
      'Hỗ trợ hỏi đáp nghiệp vụ hóa đơn, chứng từ qua cổng tư vấn Moonro',
    ],
  },
  {
    id: 'tax-growth',
    name: 'Kế toán thuế Trọn gói',
    audience: 'Dành cho SME tăng trưởng ≤ 120 hóa đơn/quý & có nhân sự',
    priceVnd: 4_500_000,
    billingCycle: 'mỗi quý / đầy đủ sổ sách & BCTC năm',
    turnaround: 'Báo cáo định kỳ + soát xét',
    auditScope: 'Tối đa 120 hóa đơn / quý',
    highlighted: true,
    badgeLabel: 'Khuyến nghị',
    deliverables: [
      'Toàn bộ phạm vi gói Cơ bản kèm lập bảng lương, BHXH & khấu trừ TNCN',
      'Hạch toán chi tiết chứng từ, quản lý công nợ phải thu, phải trả & tồn kho',
      'Rà soát chi phí được trừ / không được trừ theo quy định thuế TNDN hiện hành',
      'Lập Báo cáo tài chính (BCTC) & quyết toán thuế TNDN, TNCN cuối năm',
      'Phối hợp Luật sư doanh nghiệp rà soát rủi ro thuế định kỳ mỗi 6 tháng',
    ],
  },
  {
    id: 'tax-enterprise',
    name: 'Kế toán trưởng & Quyết toán FDI',
    audience: 'Dành cho doanh nghiệp sản xuất, thương mại lớn & vốn FDI',
    priceVnd: 11_500_000,
    billingCycle: 'mỗi quý / bao gồm soát xét rủi ro sâu',
    turnaround: 'Chuyên gia phụ trách riêng',
    auditScope: 'Trên 120 hóa đơn / quý & FDI',
    deliverables: [
      'Đứng tên/đồng hành cùng Kế toán trưởng soát xét toàn bộ hệ thống sổ sách',
      'Tư vấn thuế nhà thầu nước ngoài (FCT), hoàn thuế GTGT & ưu đãi đầu tư',
      'Kiểm tra rủi ro giao dịch liên kết theo Nghị định 132/2020/NĐ-CP (sửa đổi bởi Nghị định 20/2025/NĐ-CP)',
      'Đại diện làm việc, giải trình số liệu khi cơ quan thuế kiểm tra/thanh tra',
      'Báo cáo quản trị tài chính và thuế song ngữ Việt, Anh gửi Ban lãnh đạo',
    ],
  },
];

export const TAX_COMPLIANCE_STEPS = [
  {
    step: '01.',
    title: 'Tiếp nhận & Soát xét sổ cũ',
    desc: 'Kiểm kê hóa đơn điện tử, sao kê ngân hàng, tờ khai các kỳ trước và khoanh vùng rủi ro tồn đọng.',
  },
  {
    step: '02.',
    title: 'Phân loại & Hạch toán chuẩn',
    desc: 'Kiểm tra chứng từ thanh toán hợp lệ, định khoản sổ sách và cảnh báo sớm chi phí có nguy cơ bị loại.',
  },
  {
    step: '03.',
    title: 'Lập tờ khai & Trình duyệt',
    desc: 'Gửi bản dự thảo số liệu thuế phải nộp kèm giải thích rõ ràng trước hạn tối thiểu 05 ngày để doanh nghiệp duyệt.',
  },
  {
    step: '04.',
    title: 'Nộp điện tử & Lưu trữ năm',
    desc: 'Nộp tờ khai qua Thuế điện tử, lưu biên lai điện tử trên hồ sơ CRM và sẵn sàng phục vụ quyết toán cuối năm.',
  },
];

export const TAX_FILING_DEADLINES = [
  {
    report: 'Lệ phí môn bài (Đã bãi bỏ)',
    cadence: 'Ngừng thu từ 01/01/2026',
    deadline: 'Không còn phải kê khai/nộp',
    note: 'Đã bãi bỏ theo Nghị quyết 198/2025/QH15 & Nghị định 362/2025/NĐ-CP. Chỉ cần hoàn tất nghĩa vụ còn nợ đọng của các năm trước 2026 (nếu có).',
  },
  {
    report: 'Tờ khai thuế GTGT & TNCN theo tháng',
    cadence: 'Hàng tháng',
    deadline: 'Ngày 20 của tháng tiếp theo',
    note: 'Áp dụng khi doanh thu năm trước trên 50 tỷ ₫',
  },
  {
    report: 'Tờ khai thuế GTGT & TNCN theo quý',
    cadence: 'Hàng quý',
    deadline: 'Ngày cuối cùng tháng đầu tiên của quý tiếp theo',
    note: 'Phổ biến với SME doanh thu ≤ 50 tỷ ₫/năm',
  },
  {
    report: 'Tạm nộp thuế TNDN (4 quý)',
    cadence: 'Hàng quý',
    deadline: 'Ngày 30 của tháng đầu tiên quý tiếp theo',
    note: 'Tổng 4 quý cần đạt tối thiểu 80% số quyết toán năm',
  },
  {
    report: 'Báo cáo tài chính & Quyết toán TNDN / TNCN',
    cadence: 'Hàng năm',
    deadline: '31/03 năm sau (năm tài chính dương lịch)',
    note: 'Chậm nộp có thể bị xử phạt hành chính & tính tiền chậm nộp',
  },
];

export interface AccountingPriceRow {
  invoices: string;
  quarterlyPrice: string;
  monthlyEquivalent?: string;
}

export interface AccountingPriceCategory {
  id: 'trading' | 'service' | 'manufacturing';
  order: string;
  label: string;
  shortTitle: string;
  posterImage: string;
  posterAlt: string;
  applicableTypesHeading: string;
  applicableTypes: string[];
  rows: AccountingPriceRow[];
}

export const ACCOUNTING_INCLUDED_SERVICES = [
  'Kê khai & nộp báo cáo thuế hàng tháng/quý đúng hạn',
  'Hạch toán sổ sách, chứng từ chuẩn theo quy định',
  'Lập Báo cáo tài chính cuối năm',
  'Hỗ trợ giải trình với cơ quan thuế',
];

export const ACCOUNTING_HOTLINES = [
  { name: 'Ms. My', phone: '0903 867 054', tel: '0903867054' },
  { name: 'Ms. Nương', phone: '0972 968 709', tel: '0972968709' },
];

export const ACCOUNTING_REFERENCE_PRICE_TABLES: AccountingPriceCategory[] = [
  {
    id: 'trading',
    order: '01',
    label: 'Thương mại',
    shortTitle: 'Bảng giá dịch vụ kế toán Thương mại',
    posterImage: '/assets/aistudio/6145644755568760419_11eaa632.jpg',
    posterAlt: 'Bảng giá gốc dịch vụ kế toán Thương mại, Moonro Accounting',
    applicableTypesHeading: 'Loại hình Thương mại',
    applicableTypes: [
      'Cửa hàng, shop, siêu thị',
      'Nhà hàng, quán ăn, cafe',
      'Kinh doanh bán buôn, bán lẻ',
      'Hoạt động thương mại khác...',
    ],
    rows: [
      { invoices: 'Không có hóa đơn', quarterlyPrice: '500.000đ/quý' },
      { invoices: 'Từ 1 – 9 hóa đơn', quarterlyPrice: '2.100.000đ/quý', monthlyEquivalent: '700.000đ/tháng' },
      { invoices: 'Từ 10 – 15 hóa đơn', quarterlyPrice: '2.700.000đ/quý', monthlyEquivalent: '900.000đ/tháng' },
      { invoices: 'Từ 15 – 30 hóa đơn', quarterlyPrice: '3.300.000đ/quý', monthlyEquivalent: '1.100.000đ/tháng' },
      { invoices: 'Từ 31 – 45 hóa đơn', quarterlyPrice: '3.900.000đ/quý', monthlyEquivalent: '1.300.000đ/tháng' },
      { invoices: 'Từ 46 – 60 hóa đơn', quarterlyPrice: '4.500.000đ/quý', monthlyEquivalent: '1.500.000đ/tháng' },
      { invoices: 'Từ 61 – 75 hóa đơn', quarterlyPrice: '5.700.000đ/quý', monthlyEquivalent: '1.700.000đ/tháng' },
      { invoices: 'Từ 76 – 90 hóa đơn', quarterlyPrice: '6.700.000đ/quý', monthlyEquivalent: '1.900.000đ/tháng' },
      { invoices: 'Từ 91 – 105 hóa đơn', quarterlyPrice: '6.300.000đ/quý', monthlyEquivalent: '2.100.000đ/tháng' },
      { invoices: 'Từ 120 hóa đơn trở lên', quarterlyPrice: '-' },
    ],
  },
  {
    id: 'service',
    order: '02',
    label: 'Dịch vụ',
    shortTitle: 'Bảng giá dịch vụ kế toán Dịch vụ',
    posterImage: '/assets/aistudio/6145644755568760420_67af001a.jpg',
    posterAlt: 'Bảng giá gốc dịch vụ kế toán Dịch vụ, Moonro Accounting',
    applicableTypesHeading: 'Loại hình Dịch vụ',
    applicableTypes: [
      'Spa, làm đẹp, thẩm mỹ',
      'Giáo dục, đào tạo',
      'Tư vấn, thiết kế, công nghệ',
      'Các loại hình dịch vụ khác...',
    ],
    rows: [
      { invoices: 'Không có hóa đơn', quarterlyPrice: '500.000đ/quý' },
      { invoices: 'Từ 1 – 9 hóa đơn', quarterlyPrice: '1.800.000đ/quý', monthlyEquivalent: '600.000đ/tháng' },
      { invoices: 'Từ 10 – 15 hóa đơn', quarterlyPrice: '2.400.000đ/quý', monthlyEquivalent: '800.000đ/tháng' },
      { invoices: 'Từ 15 – 30 hóa đơn', quarterlyPrice: '3.000.000đ/quý', monthlyEquivalent: '1.000.000đ/tháng' },
      { invoices: 'Từ 31 – 45 hóa đơn', quarterlyPrice: '3.900.000đ/quý', monthlyEquivalent: '1.300.000đ/tháng' },
      { invoices: 'Từ 46 – 60 hóa đơn', quarterlyPrice: '4.800.000đ/quý', monthlyEquivalent: '1.600.000đ/tháng' },
      { invoices: 'Từ 61 – 75 hóa đơn', quarterlyPrice: '5.400.000đ/quý', monthlyEquivalent: '1.800.000đ/tháng' },
      { invoices: 'Từ 76 – 90 hóa đơn', quarterlyPrice: '6.300.000đ/quý', monthlyEquivalent: '2.100.000đ/tháng' },
      { invoices: 'Từ 91 – 105 hóa đơn', quarterlyPrice: '7.200.000đ/quý', monthlyEquivalent: '2.400.000đ/tháng' },
      { invoices: 'Từ 106 – 120 hóa đơn', quarterlyPrice: '8.400.000đ/quý', monthlyEquivalent: '2.800.000đ/tháng' },
      { invoices: 'Từ 120 hóa đơn trở lên', quarterlyPrice: 'Phụ thu 20.000đ cho mỗi hóa đơn phát sinh' },
    ],
  },
  {
    id: 'manufacturing',
    order: '03',
    label: 'Sản xuất & Xây dựng',
    shortTitle: 'Bảng giá dịch vụ kế toán Sản xuất & Xây dựng',
    posterImage: '/assets/aistudio/6145644755568760418_c2ef70a6.jpg',
    posterAlt: 'Bảng giá gốc dịch vụ kế toán Sản xuất & Xây dựng, Moonro Accounting',
    applicableTypesHeading: 'Loại hình Sản xuất & Xây dựng',
    applicableTypes: [
      'Sản xuất, gia công',
      'Xây dựng, lắp đặt',
      'Xuất nhập khẩu',
      'Các ngành nghề khác...',
    ],
    rows: [
      { invoices: 'Không có hóa đơn', quarterlyPrice: '500.000đ/quý' },
      { invoices: 'Từ 1 – 9 hóa đơn', quarterlyPrice: '2.400.000đ/quý', monthlyEquivalent: '800.000đ/tháng' },
      { invoices: 'Từ 10 – 15 hóa đơn', quarterlyPrice: '3.000.000đ/quý', monthlyEquivalent: '1.000.000đ/tháng' },
      { invoices: 'Từ 15 – 30 hóa đơn', quarterlyPrice: '3.800.000đ/quý', monthlyEquivalent: '1.300.000đ/tháng' },
      { invoices: 'Từ 31 – 45 hóa đơn', quarterlyPrice: '4.800.000đ/quý', monthlyEquivalent: '1.600.000đ/tháng' },
      { invoices: 'Từ 46 – 60 hóa đơn', quarterlyPrice: '5.700.000đ/quý', monthlyEquivalent: '1.900.000đ/tháng' },
      { invoices: 'Từ 61 – 75 hóa đơn', quarterlyPrice: '7.200.000đ/quý', monthlyEquivalent: '2.400.000đ/tháng' },
      { invoices: 'Từ 76 – 90 hóa đơn', quarterlyPrice: '8.400.000đ/quý', monthlyEquivalent: '2.200.000đ/tháng' },
      { invoices: 'Từ 91 – 105 hóa đơn', quarterlyPrice: '9.600.000đ/quý', monthlyEquivalent: '3.200.000đ/tháng' },
      { invoices: 'Từ 106 – 120 hóa đơn', quarterlyPrice: '10.800.000đ/quý', monthlyEquivalent: '3.600.000đ/tháng' },
      { invoices: 'Từ 120 hóa đơn trở lên', quarterlyPrice: 'Phụ thu 20.000đ cho mỗi hóa đơn phát sinh' },
    ],
  },
];

export interface PolicyTransparencyItem {
  status: 'removed' | 'added';
  title: string;
  basis: string;
  detail: string;
}

export const POLICY_TRANSPARENCY_UPDATES: PolicyTransparencyItem[] = [
  {
    status: 'removed',
    title: 'Lệ phí môn bài hằng năm',
    basis: 'NQ 198/2025/QH15 & NĐ 362/2025/NĐ-CP',
    detail: 'Chấm dứt thu và nộp từ 01/01/2026 cho doanh nghiệp, hộ kinh doanh. Moonro không thu phí lập tờ khai này.',
  },
  {
    status: 'removed',
    title: 'Nghị định 13/2023/NĐ-CP & tài khoản đăng ký DN cũ',
    basis: 'Thay thế từ 01/07/2025 & 01/01/2026',
    detail: 'Không tư vấn lại hồ sơ cũ đã hết hiệu lực; chỉ thực hiện đúng theo văn bản mới đang áp dụng.',
  },
  {
    status: 'added',
    title: 'Luật Bảo hiểm xã hội 2024 (hiệu lực 01/07/2025)',
    basis: 'Mở rộng đối tượng & chế tài chậm đóng',
    detail: 'Bổ sung chủ hộ kinh doanh có đăng ký, người quản lý không hưởng lương và điều kiện lương hưu 15 năm.',
  },
  {
    status: 'added',
    title: 'Luật BVDLCN 2025, NĐ 20/2025 & Luật DN 76/2025',
    basis: 'Hiệu lực 2025 và 01/01/2026',
    detail: 'Cập nhật hồ sơ dữ liệu cá nhân theo NĐ 356/2025, Phụ lục I giao dịch liên kết mới và kê khai chủ sở hữu hưởng lợi.',
  },
];

