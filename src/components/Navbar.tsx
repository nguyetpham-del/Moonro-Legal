import { useEffect, useRef, useState } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { PageRoute, ServiceTab } from '../types/legal';

interface NavbarProps {
  currentRoute: PageRoute;
  currentServiceTab: ServiceTab;
  onNavigate: (route: PageRoute) => void;
  onOpenServiceTab: (tab: ServiceTab) => void;
}

type GroupKey = 'services' | 'knowledge' | 'contact';

interface MenuItem {
  label: string;
  description: string;
  action: () => void;
  isActive: () => boolean;
}

export function Navbar({
  currentRoute,
  currentServiceTab,
  onNavigate,
  onOpenServiceTab,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openGroup, setOpenGroup] = useState<GroupKey | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handlePointerDown = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenGroup(null);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpenGroup(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setOpenGroup(null);
    setMobileOpen(false);
  };

  const handleSelectRoute = (route: PageRoute) => {
    onNavigate(route);
    closeMenus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectServiceTab = (tab: ServiceTab) => {
    onOpenServiceTab(tab);
    closeMenus();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollContact = () => {
    closeMenus();
    const el = document.getElementById('lien-he');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const groups: {
    key: GroupKey;
    label: string;
    isGroupActive: boolean;
    items: MenuItem[];
  }[] = [
    {
      key: 'services',
      label: 'Dịch vụ',
      isGroupActive: currentRoute === 'health-check' || currentRoute === 'services',
      items: [
        {
          label: 'Khám sức khỏe doanh nghiệp',
          description: 'Rà soát rủi ro pháp lý định kỳ & M&A',
          action: () => handleSelectRoute('health-check'),
          isActive: () => currentRoute === 'health-check',
        },
        {
          label: 'Thành lập doanh nghiệp',
          description: 'TNHH, Cổ phần, FDI & tư vấn loại hình',
          action: () => handleSelectServiceTab('incorporation'),
          isActive: () => currentRoute === 'services' && currentServiceTab === 'incorporation',
        },
        {
          label: 'Kế toán báo cáo thuế',
          description: 'Kê khai GTGT, TNDN, TNCN & quyết toán',
          action: () => handleSelectServiceTab('tax-accounting'),
          isActive: () => currentRoute === 'services' && currentServiceTab === 'tax-accounting',
        },
        {
          label: 'Sở hữu trí tuệ & Thương hiệu',
          description: 'Tra cứu & đăng ký nhãn hiệu Cục SHTT',
          action: () => handleSelectServiceTab('ip-brand'),
          isActive: () => currentRoute === 'services' && currentServiceTab === 'ip-brand',
        },
      ],
    },
    {
      key: 'knowledge',
      label: 'Tra cứu & Blog',
      isGroupActive: currentRoute === 'lookup' || currentRoute === 'blog',
      items: [
        {
          label: 'Tra cứu luật',
          description: 'Văn bản pháp luật & checklist tuân thủ',
          action: () => handleSelectRoute('lookup'),
          isActive: () => currentRoute === 'lookup',
        },
        {
          label: 'Blog',
          description: 'Phân tích chuyên sâu & cập nhật chính sách',
          action: () => handleSelectRoute('blog'),
          isActive: () => currentRoute === 'blog',
        },
      ],
    },
    {
      key: 'contact',
      label: 'Liên hệ',
      isGroupActive: currentRoute === 'consult' || currentRoute === 'principles',
      items: [
        {
          label: 'Tư vấn 24/7',
          description: 'Kết nối luật sư trực tuyến bảo mật NDA',
          action: () => handleSelectRoute('consult'),
          isActive: () => currentRoute === 'consult',
        },
        {
          label: 'Nguyên tắc làm việc',
          description: 'Bảo mật dữ liệu & tư vấn minh bạch (có link riêng)',
          action: () => handleSelectRoute('principles'),
          isActive: () => currentRoute === 'principles',
        },
        {
          label: 'Thông tin liên hệ & Văn phòng',
          description: 'Hotline 1900 6882 · Hà Nội & TP.HCM',
          action: handleScrollContact,
          isActive: () => false,
        },
      ],
    },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E4E9] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div
        ref={navRef}
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8"
      >
        {/* Zone 1: Brand wordmark */}
        <button
          type="button"
          onClick={() => handleSelectRoute('home')}
          className="font-editorial cursor-pointer text-xl font-bold tracking-tight text-[#0B1628] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B3E] focus-visible:ring-offset-2"
        >
          Moonro Legal
        </button>

        {/* Zone 2: 3 grouped dropdown navigation menus */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-8">
          {groups.map((group) => {
            const isOpen = openGroup === group.key;
            return (
              <div key={group.key} className="relative">
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-haspopup="menu"
                  onClick={() => setOpenGroup((prev) => (prev === group.key ? null : group.key))}
                  className={`inline-flex cursor-pointer items-center gap-1.5 border-b-2 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B3E] focus-visible:ring-offset-2 ${
                    group.isGroupActive || isOpen
                      ? 'border-[#9A7B3E] text-[#0B1628]'
                      : 'border-transparent text-[#4A5568] hover:border-[#C8CBD2] hover:text-[#0B1628]'
                  }`}
                >
                  <span>{group.label}</span>
                  <ChevronDown
                    className={`h-4 w-4 transition-transform duration-150 ${isOpen ? 'rotate-180 text-[#9A7B3E]' : ''}`}
                  />
                </button>

                {isOpen && (
                  <div
                    role="menu"
                    aria-label={group.label}
                    className="absolute top-full left-0 z-50 w-72 pt-2"
                  >
                    <div className="overflow-hidden rounded-lg border border-[#E2E4E9] bg-white p-1.5 shadow-xl">
                      {group.items.map((item) => {
                        const active = item.isActive();
                        return (
                          <button
                            key={item.label}
                            type="button"
                            role="menuitem"
                            onClick={item.action}
                            className={`flex w-full cursor-pointer flex-col items-start rounded-md px-3.5 py-2.5 text-left transition-colors ${
                              active
                                ? 'bg-[#F3F1EC] text-[#0B1628]'
                                : 'text-[#2D3748] hover:bg-[#FAF9F6] hover:text-[#0B1628]'
                            }`}
                          >
                            <span
                              className={`text-sm font-semibold ${active ? 'text-[#9A7B3E]' : 'text-[#0B1628]'}`}
                            >
                              {item.label}
                            </span>
                            <span className="mt-0.5 text-xs text-[#64748B]">{item.description}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelectRoute('crm')}
            className="hidden sm:inline-flex cursor-pointer items-center justify-center rounded-md bg-[#0B1628] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1D3557] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B3E] focus-visible:ring-offset-2"
          >
            Quản trị CRM
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            aria-expanded={mobileOpen}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-md border border-[#E2E4E9] text-[#0B1628] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav aria-label="Menu di động" className="border-t border-[#E2E4E9] bg-[#FAF9F6] px-4 py-4 md:hidden">
          <div className="space-y-4">
            {groups.map((group) => (
              <div key={group.key}>
                <p className="px-3 text-xs font-semibold uppercase tracking-wide text-[#9A7B3E]">
                  {group.label}
                </p>
                <div className="mt-1.5 flex flex-col gap-1">
                  {group.items.map((item) => {
                    const active = item.isActive();
                    return (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.action}
                        className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors ${
                          active ? 'bg-[#0B1628] text-white' : 'text-[#2D3748] hover:bg-[#F3F1EC]'
                        }`}
                      >
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
            <button
              type="button"
              onClick={() => handleSelectRoute('crm')}
              className="mt-2 flex min-h-[44px] w-full cursor-pointer items-center justify-center rounded-md bg-[#9A7B3E] px-4 text-sm font-medium text-white hover:bg-[#87682F]"
            >
              Quản trị CRM
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
