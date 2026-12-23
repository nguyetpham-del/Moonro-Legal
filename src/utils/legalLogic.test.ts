import test from 'node:test';
import assert from 'node:assert/strict';
import {
  calculateOrderPricing,
  evaluateHealthCheck,
  generateVietnameseSlug,
  estimateReadingTimeMinutes,
  normalizeTags,
  isValidEmail,
  isValidVnPhone,
  isValidTaxCode,
  isSafeUrl,
  recommendEntityType,
  estimateTrademarkFiling,
  estimateTaxAccountingFee,
} from './legalLogic';

test('calculateOrderPricing applies VAT 8% and valid discount codes', () => {
  const standard = calculateOrderPricing(15_000_000);
  assert.equal(standard.discountAmount, 0);
  assert.equal(standard.vatAmount, 1_200_000);
  assert.equal(standard.totalAmount, 16_200_000);

  const discounted = calculateOrderPricing(20_000_000, 'moonro10');
  assert.equal(discounted.discountCode, 'MOONRO10');
  assert.equal(discounted.discountAmount, 2_000_000);
  assert.equal(discounted.taxableAmount, 18_000_000);
  assert.equal(discounted.vatAmount, 1_440_000);
  assert.equal(discounted.totalAmount, 19_440_000);

  const invalid = calculateOrderPricing(10_000_000, 'FAKECODE');
  assert.equal(invalid.discountCode, '');
  assert.equal(invalid.discountAmount, 0);
});

test('evaluateHealthCheck classifies risk levels and recommends packages', () => {
  const low = evaluateHealthCheck({ q1: 18, q2: 18, q3: 16 });
  assert.equal(low.riskLevel, 'thap');
  assert.equal(low.overallScore, 87);

  const mid = evaluateHealthCheck({ q1: 12, q2: 12, q3: 10 });
  assert.equal(mid.riskLevel, 'trung_binh');
  assert.equal(mid.recommendedPackageId, 'growth-compliance');

  const high = evaluateHealthCheck({ q1: 4, q2: 6, q3: 6 });
  assert.equal(high.riskLevel, 'cao');
  assert.equal(high.recommendedPackageId, 'enterprise-ma');
});

test('generateVietnameseSlug strips diacritics and normalizes đ', () => {
  assert.equal(
    generateVietnameseSlug('Khám sức khỏe pháp lý doanh nghiệp 2026: Điểm nóng cần xử lý!'),
    'kham-suc-khoe-phap-ly-doanh-nghiep-2026-diem-nong-can-xu-ly'
  );
  assert.equal(generateVietnameseSlug('Điều lệ công ty cổ phần'), 'dieu-le-cong-ty-co-phan');
});

test('estimateReadingTimeMinutes and normalizeTags respect limits', () => {
  assert.equal(estimateReadingTimeMinutes('word '.repeat(450)), 3);
  assert.equal(estimateReadingTimeMinutes('short text'), 1);

  const tags = normalizeTags('M&A, Hợp đồng, m&a, Lao động, Thuế, SHTT, Dữ liệu, Cổ đông, Tuân thủ, Thêm');
  assert.equal(tags.length, 8);
  assert.equal(tags[0], 'M&A');
});

test('validators check email, Vietnamese phone, tax code, and URL safety', () => {
  assert.equal(isValidEmail('giamdoc@doanhnghiep.vn'), true);
  assert.equal(isValidEmail('invalid-email'), false);

  assert.equal(isValidVnPhone('0901 234 567'), true);
  assert.equal(isValidVnPhone('+84987654321'), true);
  assert.equal(isValidVnPhone('12345'), false);

  assert.equal(isValidTaxCode(''), true);
  assert.equal(isValidTaxCode('0312345678'), true);
  assert.equal(isValidTaxCode('0312345678-001'), true);
  assert.equal(isValidTaxCode('ABC123'), false);

  assert.equal(isSafeUrl('https://moonrolegal.com'), true);
  assert.equal(isSafeUrl('/src/assets/images/hero.jpg'), true);
  assert.equal(isSafeUrl('javascript:alert(1)'), false);
});

test('recommendEntityType maps founder count, foreign capital, and fundraising correctly', () => {
  const solo = recommendEntityType({ founders: '1', hasForeignCapital: false, planFundraising: false });
  assert.equal(solo.recommendedPackageId, 'inc-basic');
  assert.match(solo.entityType, /1 thành viên/);

  const llc2 = recommendEntityType({ founders: '2_50', hasForeignCapital: false, planFundraising: false });
  assert.equal(llc2.recommendedPackageId, 'inc-growth');
  assert.match(llc2.entityType, /2 thành viên/);

  const jsc = recommendEntityType({ founders: '2_50', hasForeignCapital: false, planFundraising: true });
  assert.match(jsc.entityType, /Cổ phần/);

  const fdi = recommendEntityType({ founders: '2_50', hasForeignCapital: true, planFundraising: true });
  assert.equal(fdi.recommendedPackageId, 'inc-fdi');
  assert.match(fdi.entityType, /FDI/);
});

test('estimateTrademarkFiling calculates class fees and flags descriptive marks', () => {
  const basic = estimateTrademarkFiling({
    brandName: 'Moonro',
    niceClasses: 1,
    includeLogoCopyright: false,
    includeSoftwareCopyright: false,
    includeIndustrialDesign: false,
  });
  assert.equal(basic.recommendedPackageId, 'ip-trademark-basic');
  assert.equal(basic.estimatedTotalVnd, basic.estimatedStateFeeVnd + basic.estimatedServiceFeeVnd);

  const suite = estimateTrademarkFiling({
    brandName: 'Global',
    niceClasses: 2,
    includeLogoCopyright: true,
    includeSoftwareCopyright: false,
    includeIndustrialDesign: false,
  });
  assert.equal(suite.recommendedPackageId, 'ip-brand-suite');
  assert.ok(suite.readinessNotes.some((n) => n.includes('mô tả')));

  const ent = estimateTrademarkFiling({
    brandName: 'AB',
    niceClasses: 4,
    includeLogoCopyright: true,
    includeSoftwareCopyright: true,
    includeIndustrialDesign: true,
  });
  assert.equal(ent.recommendedPackageId, 'ip-enterprise');
  assert.ok(ent.estimatedTotalVnd > suite.estimatedTotalVnd);
});

test('estimateTaxAccountingFee computes quarterly/annual totals and recommends packages', () => {
  const basic = estimateTaxAccountingFee({
    sector: 'service_tech',
    invoicesPerQuarter: 20,
    includePayrollBhxh: false,
    includeAnnualSettlement: false,
    includeTransferPricingOrRefund: false,
  });
  assert.equal(basic.recommendedPackageId, 'tax-basic');
  assert.equal(basic.estimatedQuarterlyFeeVnd, 1_500_000);
  assert.equal(basic.estimatedAnnualTotalVnd, 6_000_000);

  const growth = estimateTaxAccountingFee({
    sector: 'trading',
    invoicesPerQuarter: 90,
    includePayrollBhxh: true,
    includeAnnualSettlement: true,
    includeTransferPricingOrRefund: false,
  });
  assert.equal(growth.recommendedPackageId, 'tax-growth');
  assert.ok(growth.riskNotes.some((n) => n.includes('tồn kho')));

  const ent = estimateTaxAccountingFee({
    sector: 'manufacturing_fdi',
    invoicesPerQuarter: 300,
    includePayrollBhxh: true,
    includeAnnualSettlement: true,
    includeTransferPricingOrRefund: true,
  });
  assert.equal(ent.recommendedPackageId, 'tax-enterprise');
  assert.ok(ent.estimatedQuarterlyFeeVnd > growth.estimatedQuarterlyFeeVnd);
  assert.ok(ent.riskNotes.some((n) => n.includes('giao dịch liên kết')));
});
