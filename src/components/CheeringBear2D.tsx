import { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, HeartHandshake } from 'lucide-react';
import { BearMood, EXTRA_CHEER_QUOTES } from '../utils/bearCheerMessages';

interface CheeringBear2DProps {
  mood: BearMood;
  title: string;
  message: string;
}

function LittleBear2DSvg({
  mood,
  isBouncing
}: {
  mood: BearMood;
  isBouncing: boolean;
}) {
  return (
    <svg
      viewBox="0 0 120 120"
      className={`w-full h-full select-none transition-transform duration-150 ${
        isBouncing ? 'scale-110 -translate-y-1' : 'animate-bear-bob'
      }`}
      aria-hidden="true"
    >
      {/* Soft warm shadow */}
      <ellipse cx="60" cy="108" rx="30" ry="6" fill="#E4D5C7" />

      {/* Left waving paw */}
      <g className="animate-bear-wave">
        <ellipse cx="26" cy="70" rx="11" ry="8" transform="rotate(-32 26 70)" fill="#9A6234" />
        <circle cx="20" cy="65" r="4" fill="#F4EAE0" opacity="0.85" />
      </g>

      {/* Right cheering paw */}
      {mood === 'excited' || mood === 'celebrate' ? (
        <ellipse cx="94" cy="66" rx="11" ry="8" transform="rotate(32 94 66)" fill="#9A6234" />
      ) : (
        <ellipse cx="89" cy="82" rx="10" ry="7.5" transform="rotate(20 89 82)" fill="#9A6234" />
      )}

      {/* Chubby body & sweater */}
      <ellipse cx="60" cy="86" rx="25" ry="22" fill="#A06B3B" />
      <path
        d="M37 82C39 98 48 106 60 106C72 106 81 98 83 82C77 77 43 77 37 82Z"
        fill="#D97706"
      />
      <ellipse cx="60" cy="91" rx="12" ry="9" fill="#FDE68A" opacity="0.5" />

      {/* Little feet */}
      <ellipse cx="46" cy="104" rx="9" ry="6" fill="#8B5A2B" />
      <ellipse cx="74" cy="104" rx="9" ry="6" fill="#8B5A2B" />

      {/* Ears */}
      <circle cx="34" cy="30" r="11" fill="#8B5A2B" />
      <circle cx="34" cy="30" r="6" fill="#F0D3B5" />
      <circle cx="86" cy="30" r="11" fill="#8B5A2B" />
      <circle cx="86" cy="30" r="6" fill="#F0D3B5" />

      {/* Head */}
      <circle cx="60" cy="48" r="28" fill="#A06B3B" />

      {/* Tiny graduation cap when celebrating */}
      {mood === 'celebrate' && (
        <g>
          <polygon points="60,10 86,19 60,28 34,19" fill="#3E2411" />
          <rect x="46" y="21" width="28" height="7" rx="2" fill="#5C3A21" />
          <line x1="82" y1="21" x2="85" y2="33" stroke="#FBBF24" strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="85" cy="34" r="2.5" fill="#FBBF24" />
        </g>
      )}

      {/* Snout */}
      <ellipse cx="60" cy="55" rx="13" ry="10" fill="#FDF4E7" />

      {/* Cheeks */}
      <circle cx="40" cy="54" r="4.5" fill="#F29B8F" opacity="0.75" />
      <circle cx="80" cy="54" r="4.5" fill="#F29B8F" opacity="0.75" />

      {/* Eyes */}
      <g className="animate-bear-blink">
        {mood === 'excited' || mood === 'celebrate' ? (
          <>
            <path d="M44 45C46 41 50 41 52 45" stroke="#2D1B0E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
            <path d="M68 45C70 41 74 41 76 45" stroke="#2D1B0E" strokeWidth="2.8" strokeLinecap="round" fill="none" />
          </>
        ) : (
          <>
            <circle cx="48" cy="44" r="3.4" fill="#2D1B0E" />
            <circle cx="49" cy="43" r="1" fill="#FFFFFF" />
            <circle cx="72" cy="44" r="3.4" fill="#2D1B0E" />
            <circle cx="73" cy="43" r="1" fill="#FFFFFF" />
          </>
        )}
      </g>

      {/* Study glasses */}
      {mood === 'study' && (
        <g stroke="#3E2411" strokeWidth="2" fill="none">
          <circle cx="48" cy="44" r="7.5" />
          <circle cx="72" cy="44" r="7.5" />
          <line x1="55.5" y1="44" x2="64.5" y2="44" />
        </g>
      )}

      {/* Nose & smile */}
      <ellipse cx="60" cy="51.5" rx="4.5" ry="3.2" fill="#2D1B0E" />
      <path
        d="M54 58C56.5 62 63.5 62 66 58"
        stroke="#2D1B0E"
        strokeWidth="2.4"
        strokeLinecap="round"
        fill="none"
      />

      {/* Floating heart or star */}
      {mood === 'celebrate' || mood === 'excited' ? (
        <path
          d="M97 24L99.5 29L105 29.8L101 33.6L102 39L97 36.4L92 39L93 33.6L89 29.8L94.5 29Z"
          fill="#FBBF24"
          className="animate-bear-heart"
        />
      ) : (
        <path
          d="M96 29C96 26.5 99 25 101 27C103 25 106 26.5 106 29C106 32.5 101 36 101 36C101 36 96 32.5 96 29Z"
          fill="#E11D48"
          className="animate-bear-heart"
        />
      )}
    </svg>
  );
}

export function CheeringBear2D({ mood, title, message }: CheeringBear2DProps) {
  const [minimized, setMinimized] = useState(false);
  const [quoteIndex, setQuoteIndex] = useState<number | null>(null);
  const [isBouncing, setIsBouncing] = useState(false);

  useEffect(() => {
    setQuoteIndex(null);
  }, [title, message]);

  const activeMessage =
    quoteIndex !== null ? EXTRA_CHEER_QUOTES[quoteIndex] : message;

  const handleCheerClick = () => {
    setIsBouncing(true);
    setQuoteIndex((prev) =>
      prev === null ? 0 : (prev + 1) % EXTRA_CHEER_QUOTES.length
    );
    setTimeout(() => setIsBouncing(false), 260);
  };

  return (
    <>
      {/* Mobile & Tablet (< lg): Clean non-sticky inline companion strip so it never covers content */}
      <div className="lg:hidden max-w-5xl mx-auto px-4 sm:px-6 pt-4">
        <div className="bg-[#FFFDF9] border border-[#E4D5C7] rounded-2xl p-3 sm:p-4 flex items-center gap-3">
          <button
            type="button"
            onClick={handleCheerClick}
            aria-label="กดที่น้องหมีน้อย 2D เพื่อรับคำให้กำลังใจ"
            className="w-16 h-16 shrink-0 rounded-xl bg-[#FDF4E7] border border-[#E9DACB] p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#7C4A24]"
          >
            <LittleBear2DSvg mood={mood} isBouncing={isBouncing} />
          </button>
          <div className="flex-1 min-w-0">
            <p className="font-display text-sm font-bold text-[#7C4A24]">
              {title}
            </p>
            <p className="text-sm text-[#2D1B0E] leading-snug">
              {activeMessage}
            </p>
          </div>
          <button
            type="button"
            onClick={handleCheerClick}
            aria-label="ขอกำลังใจเพิ่มจากน้องหมีน้อย"
            className="px-3 py-2 text-xs font-semibold text-[#5C3A21] bg-[#F4EAE0] hover:bg-[#EBDAC8] rounded-xl shrink-0 cursor-pointer whitespace-nowrap"
          >
            ขอกำลังใจ
          </button>
        </div>
      </div>

      {/* Desktop (>= lg): Floating bottom-right 2D cartoon bear companion with minimize toggle */}
      <aside
        aria-label="การ์ตูนหมีน้อย 2D คอยให้กำลังใจ"
        className="hidden lg:flex fixed bottom-4 right-4 z-30 flex-col items-end gap-2 w-[188px]"
      >
        {minimized ? (
          <button
            type="button"
            onClick={() => setMinimized(false)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 bg-[#7C4A24] hover:bg-[#5C3A21] text-white text-xs font-semibold rounded-2xl shadow-md cursor-pointer transition-colors whitespace-nowrap"
          >
            <HeartHandshake className="w-4 h-4" aria-hidden="true" />
            <span>เรียกน้องหมีเชียร์</span>
            <ChevronUp className="w-4 h-4" aria-hidden="true" />
          </button>
        ) : (
          <div className="flex flex-col items-end gap-2 w-full">
            {/* Speech bubble */}
            <div className="bg-[#FFFDF9] border border-[#DFC9B4] rounded-2xl p-3.5 shadow-md w-full">
              <div className="flex items-start justify-between gap-1.5 mb-1">
                <p className="font-display text-xs font-bold text-[#7C4A24] leading-snug">
                  {title}
                </p>
                <button
                  type="button"
                  onClick={() => setMinimized(true)}
                  aria-label="ย่อน้องหมีน้อยให้กำลังใจ"
                  className="text-[#6B4F3B] hover:text-[#2D1B0E] p-0.5 rounded cursor-pointer shrink-0"
                >
                  <ChevronDown className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <p className="text-xs text-[#2D1B0E] leading-relaxed mb-2">
                {activeMessage}
              </p>
              <button
                type="button"
                onClick={handleCheerClick}
                className="text-xs font-semibold text-[#7C4A24] hover:text-[#5C3A21] hover:underline cursor-pointer"
              >
                กดเพื่อรับคำเชียร์ →
              </button>
            </div>

            {/* Interactive 2D Cartoon Bear */}
            <button
              type="button"
              onClick={handleCheerClick}
              aria-label="น้องหมีน้อย 2D ให้กำลังใจ กดเพื่อรับคำเชียร์"
              className="w-20 h-20 rounded-full bg-[#FDF4E7] border-2 border-[#DFC9B4] shadow-md p-1.5 cursor-pointer hover:border-[#7C4A24] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#7C4A24]"
            >
              <LittleBear2DSvg mood={mood} isBouncing={isBouncing} />
            </button>
          </div>
        )}
      </aside>
    </>
  );
}
