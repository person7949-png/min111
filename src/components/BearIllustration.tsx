import { useState } from 'react';
import bearWelcomeImg from '../assets/images/bear_hero_welcome_1797223249139.jpg';
import bearQuizImg from '../assets/images/bear_quiz_cheer_1797223252065.jpg';

export type BearImageKey = 'welcome' | 'guide' | 'device' | 'quiz';

const IMAGE_ASSET_MAP: Partial<Record<BearImageKey, { src: string; alt: string }>> = {
  welcome: {
    src: bearWelcomeImg,
    alt: 'น้องหมีโกโก้สวมแว่นตาถือแท็บเล็ตเตรียมต้อนรับเข้าสู่แบบสอบถามความรู้ AI'
  },
  quiz: {
    src: bearQuizImg,
    alt: 'น้องหมีโกโก้สวมหมวกรับปริญญาถือดาวทองให้กำลังใจในการทำข้อสอบ'
  }
};

function BearSceneSvg({ variant }: { variant: BearImageKey }) {
  if (variant === 'guide') {
    return (
      <svg
        viewBox="0 0 420 280"
        className="w-full h-full"
        role="img"
        aria-label="คุณครูหมีโกโก้ชี้กระดานอธิบายหลักการทำงานของปัญญาประดิษฐ์"
      >
        <rect width="420" height="280" fill="#FDF4E7" />
        {/* Chalkboard */}
        <rect x="160" y="34" width="230" height="156" rx="14" fill="#3D2616" stroke="#8B5A2B" strokeWidth="8" />
        {/* Nodes on board */}
        <circle cx="275" cy="78" r="16" fill="#FCD34D" />
        <circle cx="218" cy="138" r="14" fill="#FDBA74" />
        <circle cx="332" cy="138" r="14" fill="#FDE68A" />
        <line x1="262" y1="88" x2="228" y2="126" stroke="#F4EAE0" strokeWidth="3" strokeLinecap="round" />
        <line x1="288" y1="88" x2="322" y2="126" stroke="#F4EAE0" strokeWidth="3" strokeLinecap="round" />
        <line x1="234" y1="138" x2="316" y2="138" stroke="#F4EAE0" strokeWidth="3" strokeLinecap="round" strokeDasharray="5 5" />
        {/* Desk floor */}
        <rect x="0" y="232" width="420" height="48" fill="#EFE0CE" />
        {/* Teacher Bear */}
        <circle cx="72" cy="106" r="16" fill="#8B5A2B" />
        <circle cx="72" cy="106" r="8" fill="#E8C7A6" />
        <circle cx="136" cy="106" r="16" fill="#8B5A2B" />
        <circle cx="136" cy="106" r="8" fill="#E8C7A6" />
        <rect x="64" y="162" width="80" height="82" rx="34" fill="#D97706" />
        <circle cx="104" cy="138" r="40" fill="#A06B3B" />
        <ellipse cx="104" cy="148" rx="19" ry="14" fill="#F4EAE0" />
        <circle cx="90" cy="132" r="9" fill="none" stroke="#2D1B0E" strokeWidth="2.5" />
        <circle cx="118" cy="132" r="9" fill="none" stroke="#2D1B0E" strokeWidth="2.5" />
        <line x1="99" y1="132" x2="109" y2="132" stroke="#2D1B0E" strokeWidth="2.5" />
        <circle cx="90" cy="132" r="3" fill="#2D1B0E" />
        <circle cx="118" cy="132" r="3" fill="#2D1B0E" />
        <ellipse cx="104" cy="143" rx="6" ry="4" fill="#2D1B0E" />
        <path d="M97 152C100 156 108 156 111 152" stroke="#2D1B0E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Pointing arm */}
        <path d="M138 175L188 142" stroke="#A06B3B" strokeWidth="16" strokeLinecap="round" />
        <circle cx="190" cy="140" r="8" fill="#A06B3B" />
      </svg>
    );
  }

  if (variant === 'device') {
    return (
      <svg
        viewBox="0 0 380 300"
        className="w-full h-full"
        role="img"
        aria-label="น้องหมีโกโก้นั่งใช้งาน AI บนโน้ตบุ๊กและสมาร์ตโฟนที่โต๊ะไม้"
      >
        <rect width="380" height="300" fill="#FDF4E7" />
        {/* Window */}
        <circle cx="88" cy="74" r="36" fill="#FFFDF9" stroke="#DFC9B4" strokeWidth="5" />
        <line x1="88" y1="38" x2="88" y2="110" stroke="#DFC9B4" strokeWidth="3" />
        <line x1="52" y1="74" x2="124" y2="74" stroke="#DFC9B4" strokeWidth="3" />
        {/* Bear behind desk */}
        <circle cx="164" cy="88" r="15" fill="#8B5A2B" />
        <circle cx="164" cy="88" r="7.5" fill="#E8C7A6" />
        <circle cx="228" cy="88" r="15" fill="#8B5A2B" />
        <circle cx="228" cy="88" r="7.5" fill="#E8C7A6" />
        <rect x="148" y="138" width="96" height="72" rx="34" fill="#B45309" />
        <circle cx="196" cy="118" r="38" fill="#A06B3B" />
        <ellipse cx="196" cy="126" rx="17" ry="13" fill="#F4EAE0" />
        <circle cx="182" cy="112" r="3.5" fill="#2D1B0E" />
        <circle cx="210" cy="112" r="3.5" fill="#2D1B0E" />
        <circle cx="174" cy="120" r="5" fill="#F29B8F" opacity="0.7" />
        <circle cx="218" cy="120" r="5" fill="#F29B8F" opacity="0.7" />
        <ellipse cx="196" cy="122" rx="5.5" ry="3.8" fill="#2D1B0E" />
        <path d="M190 130C193 134 199 134 202 130" stroke="#2D1B0E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
        {/* Wooden desk */}
        <rect x="34" y="196" width="312" height="18" rx="8" fill="#C69262" />
        <rect x="54" y="214" width="14" height="58" rx="4" fill="#A47148" />
        <rect x="312" y="214" width="14" height="58" rx="4" fill="#A47148" />
        {/* Laptop */}
        <polygon points="104,142 184,142 192,194 96,194" fill="#5C3A21" />
        <rect x="108" y="148" width="72" height="40" rx="4" fill="#FFFDF9" />
        <circle cx="144" cy="168" r="7" fill="#FCD34D" />
        {/* Smartphone */}
        <rect x="224" y="156" width="32" height="40" rx="6" fill="#3E2411" />
        <rect x="228" y="161" width="24" height="29" rx="3" fill="#FDE68A" />
        {/* Warm cocoa mug */}
        <rect x="282" y="168" width="26" height="28" rx="6" fill="#7C4A24" />
        <path d="M308 175C316 175 316 189 308 189" stroke="#7C4A24" strokeWidth="4" fill="none" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 200 180"
      className="w-full h-full"
      role="img"
      aria-label="น้องหมีโกโก้"
    >
      <rect width="200" height="180" fill="#FDF4E7" />
      <circle cx="64" cy="54" r="14" fill="#8B5A2B" />
      <circle cx="64" cy="54" r="7" fill="#E8C7A6" />
      <circle cx="136" cy="54" r="14" fill="#8B5A2B" />
      <circle cx="136" cy="54" r="7" fill="#E8C7A6" />
      <circle cx="100" cy="92" r="42" fill="#A06B3B" />
      <ellipse cx="100" cy="100" rx="18" ry="14" fill="#F4EAE0" />
      <circle cx="85" cy="84" r="4" fill="#2D1B0E" />
      <circle cx="115" cy="84" r="4" fill="#2D1B0E" />
      <ellipse cx="100" cy="95" rx="6" ry="4" fill="#2D1B0E" />
      <path d="M93 104C96 108 104 108 107 104" stroke="#2D1B0E" strokeWidth="2.5" strokeLinecap="round" fill="none" />
    </svg>
  );
}

interface BearIllustrationProps {
  variant: BearImageKey;
  className?: string;
  imgClassName?: string;
}

export function BearIllustration({
  variant,
  className = '',
  imgClassName = ''
}: BearIllustrationProps) {
  const [hasError, setHasError] = useState(false);
  const asset = IMAGE_ASSET_MAP[variant];

  if (!asset || hasError) {
    return (
      <div className={`overflow-hidden rounded-2xl border border-[#E4D5C7] bg-[#FDF4E7] ${className}`}>
        <BearSceneSvg variant={variant} />
      </div>
    );
  }

  return (
    <div className={`overflow-hidden rounded-2xl border border-[#E4D5C7] bg-[#F4EAE0] ${className}`}>
      <img
        src={asset.src}
        alt={asset.alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className={`w-full h-full object-cover ${imgClassName}`}
      />
    </div>
  );
}
