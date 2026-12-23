import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import type { PageRoute } from '../types/legal';

interface NavbarProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
}

const NAV_ITEMS: { route: PageRoute; label: string }[] = [
  { route: 'health-check', label: 'Khám pháp lý' },
  { route: 'services', label: 'Dịch vụ DN' },
  { route: 'lookup', label: 'Tra cứu luật' },
  { route: 'consult', label: 'Tư vấn 24/7' },
  { route: 'blog', label: 'Blog' },
];

export function Navbar({ currentRoute, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSelect = (route: PageRoute) => {
    onNavigate(route);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 border-b border-[#E2E4E9] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleSelect('home')}
          className="font-editorial cursor-pointer text-xl font-bold tracking-tight text-[#0B1628] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B3E] focus-visible:ring-offset-2"
        >
          Moonro Legal
        </button>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav aria-label="Điều hướng chính" className="hidden md:flex items-center gap-7">
          {NAV_ITEMS.map((item) => {
            const active = currentRoute === item.route;
            return (
              <button
                key={item.route}
                type="button"
                onClick={() => handleSelect(item.route)}
                aria-current={active ? 'page' : undefined}
                className={`cursor-pointer border-b-2 py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7B3E] focus-visible:ring-offset-2 ${
                  active
                    ? 'border-[#9A7B3E] text-[#0B1628]'
                    : 'border-transparent text-[#4A5568] hover:border-[#C8CBD2] hover:text-[#0B1628]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleSelect('crm')}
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
        <nav aria-label="Menu di động" className="border-t border-[#E2E4E9] bg-[#FAF9F6] px-4 py-3 md:hidden">
          <div className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => {
              const active = currentRoute === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleSelect(item.route)}
                  className={`flex min-h-[44px] w-full cursor-pointer items-center justify-between rounded-md px-3 text-left text-sm font-medium transition-colors ${
                    active ? 'bg-[#0B1628] text-white' : 'text-[#2D3748] hover:bg-[#F3F1EC]'
                  }`}
                >
                  <span>{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => handleSelect('crm')}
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
