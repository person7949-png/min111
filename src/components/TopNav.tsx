export type PageNumber = 1 | 2 | 3;

interface TopNavProps {
  activePage: PageNumber;
  onNavigate: (page: PageNumber) => void;
  onResetAll: () => void;
  surveyCompleted: boolean;
}

export function TopNav({
  activePage,
  onNavigate,
  onResetAll,
  surveyCompleted
}: TopNavProps) {
  const navItems: { page: PageNumber; label: string }[] = [
    { page: 1, label: '1. แบบสอบถาม' },
    { page: 2, label: '2. ความรู้ AI' },
    { page: 3, label: '3. ข้อสอบ 15 ข้อ' }
  ];

  return (
    <header className="w-full border-b border-[#E4D5C7] bg-[#FFFDF9]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Single-line brand title */}
        <button
          type="button"
          onClick={() => onNavigate(1)}
          className="font-display text-lg sm:text-xl font-bold tracking-tight text-[#3E2411] hover:text-[#7C4A24] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C4A24] cursor-pointer"
        >
          หมีโกโก้ AI
        </button>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="เมนูหลัก 3 หน้า" className="hidden md:flex items-center gap-6">
          {navItems.map((item) => {
            const isActive = activePage === item.page;
            return (
              <button
                key={item.page}
                type="button"
                onClick={() => onNavigate(item.page)}
                aria-current={isActive ? 'page' : undefined}
                className={`py-2 text-sm font-medium whitespace-nowrap shrink-0 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C4A24] ${
                  isActive
                    ? 'border-[#7C4A24] text-[#2D1B0E] font-semibold'
                    : 'border-transparent text-[#6B4F3B] hover:text-[#2D1B0E] hover:border-[#D4BFA9]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center shrink-0">
          {activePage === 1 && surveyCompleted ? (
            <button
              type="button"
              onClick={() => onNavigate(2)}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C4A24]"
            >
              ดูความรู้ที่แนะนำ
            </button>
          ) : activePage === 2 ? (
            <button
              type="button"
              onClick={() => onNavigate(3)}
              className="px-4 py-2 text-sm font-semibold text-white bg-[#7C4A24] hover:bg-[#5C3A21] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C4A24]"
            >
              ทำข้อสอบ 15 ข้อ
            </button>
          ) : (
            <button
              type="button"
              onClick={onResetAll}
              className="px-4 py-2 text-sm font-semibold text-[#3E2411] bg-[#F4EAE0] hover:bg-[#EBDAC8] border border-[#DFC9B4] rounded-xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C4A24]"
            >
              เริ่มแบบสอบถามใหม่
            </button>
          )}
        </div>
      </div>

      {/* Mobile compact secondary navigation strip */}
      <nav
        aria-label="เมนูมือถือ"
        className="md:hidden border-t border-[#EFE3D7] bg-[#FDF8F2] px-3 py-1.5 flex items-center justify-around gap-1"
      >
        {navItems.map((item) => {
          const isActive = activePage === item.page;
          return (
            <button
              key={item.page}
              type="button"
              onClick={() => onNavigate(item.page)}
              aria-current={isActive ? 'page' : undefined}
              className={`px-2.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 cursor-pointer ${
                isActive
                  ? 'bg-[#7C4A24] text-white font-semibold'
                  : 'text-[#5C3A21] hover:bg-[#F4EAE0]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
