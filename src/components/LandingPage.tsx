import React, { useState, useEffect, useRef } from 'react';
import { createFileRoute, useNavigate } from '@tanstack/react-router';

// --- ROUTE DEFINITION ---
export const Route = createFileRoute('/')({
  component: LandingPage,
});

// --- ASSET CONSTANTS ---
const LOGO_IMG = '/src/ASSETS/logo.png';
const APP_SCREENSHOT = '/src/ASSETS/6.png';
const SECTION2_IMAGE = '/src/ASSETS/1.jpg';
const SECTION3_IMG1 = '/src/ASSETS/2.jpg';
const SECTION3_IMG2 = '/src/ASSETS/3.jpg';
const SECTION3_BG = '/src/ASSETS/5.png';
const CalendarIcon = '/src/ASSETS/6.png';
const HERO_VIDEO = '/src/ASSETS/video1.mp4';

// --- DATA CONSTANTS ---
const featureBars = [
  {
    title: 'Create Without The Chaos',
    subtitle: 'Streamlined visual canvas & asset library for uninterrupted flow state.',
    tag: 'CREATION',
  },
  {
    title: 'Publish Without Tab-Hopping',
    subtitle: 'One-click sync across Instagram, TikTok, X, YouTube, and LinkedIn.',
    tag: 'DISTRIBUTION',
  },
  {
    title: 'Grow With The Data',
    subtitle: 'Actionable real-time insights that actually show what drives conversions.',
    tag: 'ANALYTICS',
  },
];

const partnerLogos = [
  { name: 'Vogue', icon: '✦ VOGUE' },
  { name: 'Shopify', icon: '✦ SHOPIFY' },
  { name: 'Nike', icon: '✦ NIKE' },
  { name: 'RedBull', icon: '✦ RED BULL' },
  { name: 'Spotify', icon: '✦ SPOTIFY' },
  { name: 'Sephora', icon: '✦ SEPHORA' },
];

const testimonials = [
  {
    quote: "Creativa transformed our content distribution pipeline. We went from spending 15 hours a week scheduling to less than 2 hours across 6 platforms.",
    author: "Zhou Jason",
    role: "Head of Growth, Apex Media",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80",
    handle: "@zhoujason_growth",
  },
  {
    quote: "The multi-platform workspace eliminated all tab-hopping. The analytics alone gave us a 40% boost in reel engagement in month one.",
    author: "Elena Rostova",
    role: "Creative Director, Studio V",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?auto=format&fit=crop&w=150&q=80",
    handle: "@elena_studiov",
  },
  {
    quote: "Finally, an enterprise-grade platform built specifically for fast-moving creator teams. Creativa is an absolute game-changer.",
    author: "Marcus Vance",
    role: "Senior Strategist, Digital Scale",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80",
    handle: "@marcus_vance",
  },
  {
    quote: "The unified social calendar makes planning multi-channel campaigns painless. I can't imagine running campaigns without Creativa.",
    author: "Sarah Lin",
    role: "Influencer Lead, BrandCo",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80",
    handle: "@sarahlin_mktg",
  },
];

const services = [
  {
    name: 'Instagram\nLOOK GOOD',
    tagline: 'Content, Reels, Stories & engagement.',
    num: '01',
    active: true,
  },
  {
    name: 'TikTok\nGET DISCOVERED',
    tagline: 'Short-form content without the scramble.',
    num: '02',
    active: false,
  },
  {
    name: 'Facebook\nBUILD COMMUNITY',
    tagline: 'Posts, conversations & your audience.',
    num: '03',
    active: false,
  },
  {
    name: 'X (Twitter)\nJOIN CONVERSATIONS',
    tagline: 'Stay relevant without staying online 24/7.',
    num: null,
    active: false,
  },
];

const pricingPlans = [
  {
    name: 'Creator',
    desc: 'For solopreneurs & content creators building an audience.',
    monthlyPrice: 19,
    annualPrice: 15,
    features: ['Up to 5 Social Profiles', 'Unlimited Scheduled Posts', 'Basic Analytics', '1 Workspace Member', 'AI Caption Assistant'],
    popular: false,
  },
  {
    name: 'Pro Agency',
    desc: 'For scaling brands, agencies, and high-frequency teams.',
    monthlyPrice: 49,
    annualPrice: 39,
    features: ['Up to 15 Social Profiles', 'Advanced Performance Analytics', 'Approval Workflows & Comments', '5 Team Members', 'Cross-Platform Auto-Resizing', 'Priority 24/7 Support'],
    popular: true,
  },
  {
    name: 'Enterprise',
    desc: 'Custom infrastructure for large media teams & organizations.',
    monthlyPrice: 129,
    annualPrice: 99,
    features: ['Unlimited Social Profiles', 'Dedicated Account Specialist', 'Custom API & Webhook Access', 'Unlimited Team Members', 'SSO & Custom Audit Logs', 'SLA Guarantee'],
    popular: false,
  },
];

const faqList = [
  {
    q: 'How does Creativa connect to all my accounts?',
    a: 'Creativa uses official OAuth integrations for Instagram, TikTok, LinkedIn, X, Facebook, and YouTube. You log in directly through the platforms without sharing raw passwords.',
  },
  {
    q: 'Can I trial Creativa before committing?',
    a: 'Yes! We offer a 14-day full access free trial with no credit card required. You can upgrade, downgrade, or cancel at any time.',
  },
  {
    q: 'Does it support video auto-publishing for Reels and TikToks?',
    a: 'Absolutely. You can schedule MP4/MOV videos, custom cover frames, and first comments directly into the native mobile formats.',
  },
  {
    q: 'Can I invite clients or team members to approve posts?',
    a: 'Yes, our Pro and Enterprise plans allow multi-role access so clients can review and approve pending content before publication.',
  },
];

// --- CUSTOM HOOKS ---

function useIsMobile() {
  const [isMobile, setIsMobile] = useState<boolean>(false);

  useEffect(() => {
    const media = window.matchMedia('(max-width: 767px)');
    setIsMobile(media.matches);

    const listener = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    media.addEventListener('change', listener);
    return () => media.removeEventListener('change', listener);
  }, []);

  return isMobile;
}

interface MaskPosition {
  x: number;
  y: number;
  sw: number;
  sh: number;
}

function useMaskPositions(
  sectionRef: React.RefObject<HTMLElement | null>,
  cardRefs: React.RefObject<(HTMLElement | null)[]>
) {
  const [positions, setPositions] = useState<MaskPosition[]>([]);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    const updatePositions = () => {
      const sectionRect = sectionEl.getBoundingClientRect();
      const sw = sectionRect.width;
      const sh = sectionRect.height;

      if (!cardRefs.current) return;

      const newPositions = cardRefs.current.map((card) => {
        if (!card) return { x: 0, y: 0, sw, sh };
        const cardRect = card.getBoundingClientRect();
        return {
          x: cardRect.left - sectionRect.left,
          y: cardRect.top - sectionRect.top,
          sw,
          sh,
        };
      });

      setPositions(newPositions);
    };

    const resizeObserver = new ResizeObserver(() => {
      updatePositions();
    });

    resizeObserver.observe(sectionEl);
    if (cardRefs.current) {
      cardRefs.current.forEach((card) => {
        if (card) resizeObserver.observe(card);
      });
    }

    updatePositions();

    return () => {
      resizeObserver.disconnect();
    };
  }, [sectionRef, cardRefs]);

  return positions;
}

function useImageWidth(bgImage: string, sectionRef: React.RefObject<HTMLElement | null>) {
  const [imageWidth, setImageWidth] = useState<number>(0);

  useEffect(() => {
    const sectionEl = sectionRef.current;
    if (!sectionEl) return;

    let naturalW = 1080;
    let naturalH = 1920;

    const img = new Image();
    img.src = bgImage;
    img.onload = () => {
      naturalW = img.naturalWidth;
      naturalH = img.naturalHeight;
      calculateWidth();
    };

    const calculateWidth = () => {
      if (!sectionEl || !naturalH) return;
      const sectionH = sectionEl.getBoundingClientRect().height;
      const renderW = naturalW * (sectionH / naturalH);
      setImageWidth(renderW);
    };

    const resizeObserver = new ResizeObserver(() => {
      calculateWidth();
    });

    resizeObserver.observe(sectionEl);

    return () => {
      resizeObserver.disconnect();
    };
  }, [bgImage, sectionRef]);

  return imageWidth;
}

function useStaggeredReveal(count: number, threshold = 0.15) {
  const containerRef = useRef<HTMLElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold }
    );

    observer.observe(el);

    return () => {
      observer.disconnect();
    };
  }, [threshold]);

  const getAnimStyle = (index: number): React.CSSProperties => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0)' : 'translateY(24px)',
    transition: `opacity 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms, transform 0.6s cubic-bezier(0.16,1,0.3,1) ${index * 120}ms`,
  });

  return { containerRef, getAnimStyle };
}

// --- MASKED CARD COMPONENT ---

interface MaskedCardProps {
  bgImage?: string;
  position?: MaskPosition;
  imageWidth?: number;
  focalX?: number;
  className?: string;
  children?: React.ReactNode;
  cardRef?: (el: HTMLElement | null) => void;
  style?: React.CSSProperties;
}

const MaskedCard: React.FC<MaskedCardProps> = ({
  bgImage,
  position,
  imageWidth = 0,
  focalX = 0.5,
  className = '',
  children,
  cardRef,
  style = {},
}) => {
  let maskStyle: React.CSSProperties = {};

  if (bgImage && position && position.sh > 0) {
    const overflow = imageWidth > position.sw ? imageWidth - position.sw : 0;
    const focalOffset = overflow * focalX;

    maskStyle = {
      backgroundImage: `url(${bgImage})`,
      backgroundSize: `auto ${position.sh}px`,
      backgroundPosition: `-${position.x + focalOffset}px -${position.y}px`,
      backgroundRepeat: 'no-repeat',
    };
  }

  return (
    <div
      ref={cardRef}
      className={className}
      style={{
        ...maskStyle,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

// --- SPLASH SCREEN ---

const SplashScreen: React.FC<{ onComplete: () => void }> = ({ onComplete }) => {
  const [count, setCount] = useState(0);
  const [exiting, setExiting] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCount((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          return 100;
        }
        return prev + 1;
      });
    }, 15);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (count === 100) {
      const waitTimer = setTimeout(() => {
        setExiting(true);
      }, 150);

      const removeTimer = setTimeout(() => {
        onComplete();
      }, 700);

      return () => {
        clearTimeout(waitTimer);
        clearTimeout(removeTimer);
      };
    }
  }, [count, onComplete]);

  return (
    <div
      className={`fixed inset-0 z-[100] bg-white flex items-end justify-start transition-opacity duration-700 pointer-events-none ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="text-7xl md:text-9xl font-bold tabular-nums p-6 md:p-10 leading-none text-black flex items-center gap-4">
        <img src={LOGO_IMG} alt="Creativa Logo" className="h-16 md:h-24 object-contain" />
        <span>{count}</span>
      </div>
    </div>
  );
};

// --- NAVBAR ---

const Navbar: React.FC<{ onSignIn: () => void }> = ({ onSignIn }) => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Platforms', href: '#platforms' },
    { name: 'Preview', href: '#app-preview' },
    { name: 'Features', href: '#features' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'FAQ', href: '#faq' },
  ];

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-4 md:px-6 py-2 md:py-3 bg-white/80 backdrop-blur-md border-b border-black/5">
        <a href="#" className="flex items-center gap-2">
          <img src={LOGO_IMG} alt="Creativa" className="h-8 md:h-10 object-contain" />
        </a>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          <div className="flex gap-5 text-sm font-semibold text-black">
            {navLinks.map((item) => (
              <a key={item.name} href={item.href} className="hover:opacity-70 transition-opacity">
                {item.name}
              </a>
            ))}
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={onSignIn}
              className="px-5 py-2.5 text-sm font-semibold text-black hover:opacity-70 transition-opacity"
            >
              Sign In
            </button>
            <button
              onClick={onSignIn}
              className="px-6 py-2.5 bg-black rounded-full border border-black text-white text-sm font-semibold hover:bg-white hover:text-black transition-colors duration-200"
            >
              Start Creating
            </button>
          </div>
        </div>

        {/* Mobile Hamburger Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 flex items-center justify-center relative md:hidden z-50 focus:outline-none"
          aria-label="Toggle Menu"
        >
          <span
            className={`absolute h-0.5 w-6 bg-black rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isOpen ? 'rotate-45 translate-y-0' : '-translate-y-2'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-black rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isOpen ? 'opacity-0 scale-x-0' : 'opacity-100 scale-x-100'
            }`}
          />
          <span
            className={`absolute h-0.5 w-6 bg-black rounded-full transition-all duration-300 ease-[cubic-bezier(0.76,0,0.24,1)] ${
              isOpen ? '-rotate-45 translate-y-0' : 'translate-y-2'
            }`}
          />
        </button>
      </nav>

      {/* Mobile Menu Overlay */}
      <div className={`fixed inset-0 z-40 md:hidden ${isOpen ? 'pointer-events-auto' : 'pointer-events-none'}`}>
        <div
          onClick={() => setIsOpen(false)}
          className={`absolute inset-0 bg-black/20 backdrop-blur-sm transition-opacity duration-500 ${
            isOpen ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div
          className={`absolute top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl transition-transform duration-500 ease-[cubic-bezier(0.76,0,0.24,1)] ${
            isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex flex-col justify-center h-full px-8 gap-3">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className={`text-3xl font-bold text-black hover:text-neutral-500 transition-all duration-500 ${
                  isOpen ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-8'
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="mt-6 pt-6 border-t border-neutral-200">
              <button
                onClick={() => {
                  setIsOpen(false);
                  onSignIn();
                }}
                className="w-full px-6 py-4 bg-black rounded-full text-white text-sm font-semibold mb-3"
              >
                Start Creating Free
              </button>
              <button
                onClick={() => {
                  setIsOpen(false);
                  onSignIn();
                }}
                className="w-full px-6 py-3 border border-neutral-300 rounded-full text-black text-sm font-semibold"
              >
                Sign In
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

// --- AUTH MODAL (DIRECT DASHBOARD BYPASS) ---

const AuthModal: React.FC<{ isOpen: boolean; onClose: () => void; onDirectLogin: () => void }> = ({
  isOpen,
  onClose,
  onDirectLogin,
}) => {
  const [isLogin, setIsLogin] = useState(true);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onDirectLogin();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />

      <div className="relative w-full max-w-md bg-white rounded-3xl p-6 md:p-8 shadow-2xl z-10 border border-neutral-200">
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-neutral-500 hover:text-black font-bold"
        >
          ✕
        </button>

        <div className="flex justify-center mb-4">
          <img src={LOGO_IMG} alt="Creativa" className="h-10 object-contain" />
        </div>

        <div className="flex bg-neutral-100 p-1 rounded-full mb-6 max-w-[220px] mx-auto">
          <button
            onClick={() => setIsLogin(true)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${
              isLogin ? 'bg-black text-white shadow' : 'text-neutral-500'
            }`}
          >
            Sign In
          </button>
          <button
            onClick={() => setIsLogin(false)}
            className={`flex-1 py-1.5 text-xs font-bold rounded-full transition-all ${
              !isLogin ? 'bg-black text-white shadow' : 'text-neutral-500'
            }`}
          >
            Sign Up
          </button>
        </div>

        <h3 className="text-2xl font-extrabold text-black text-center mb-1">
          {isLogin ? 'Welcome back to Creativa' : 'Create your account'}
        </h3>
        <p className="text-xs text-neutral-500 text-center mb-6">
          Instant access mode enabled. Click sign in to open dashboard directly.
        </p>

        <form onSubmit={handleSubmit} className="space-y-3">
          {!isLogin && (
            <div>
              <label className="block text-xs font-bold text-black mb-1">Full Name</label>
              <input
                type="text"
                placeholder="Zhou Jason"
                className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-black"
              />
            </div>
          )}
          <div>
            <label className="block text-xs font-bold text-black mb-1">Email</label>
            <input
              type="email"
              placeholder="zhou@creativa.io"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-black"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-black mb-1">Password (Optional)</label>
            <input
              type="password"
              placeholder="••••••••"
              className="w-full px-4 py-3 bg-neutral-50 border border-neutral-200 rounded-xl text-sm focus:outline-none focus:border-black"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3.5 bg-black text-white font-bold rounded-xl hover:bg-neutral-800 transition-colors mt-2 text-sm shadow-lg"
          >
            {isLogin ? 'Enter Dashboard Directly' : 'Get Started Free'}
          </button>
        </form>

        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-neutral-200" /></div>
          <span className="relative bg-white px-3 text-[10px] uppercase font-bold text-neutral-400">Or continuous access</span>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <button
            type="button"
            onClick={onDirectLogin}
            className="py-2.5 px-4 border border-neutral-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-neutral-50"
          >
            <span>Google</span>
          </button>
          <button
            type="button"
            onClick={onDirectLogin}
            className="py-2.5 px-4 border border-neutral-200 rounded-xl text-xs font-bold flex items-center justify-center gap-2 hover:bg-neutral-50"
          >
            <span>Apple</span>
          </button>
        </div>
      </div>
    </div>
  );
};

// --- SLIDING HERO WINDOWS ---

const SlidingHeroWindows: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % featureBars.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-2 shrink-0 z-10">
      {featureBars.map((item, index) => {
        const isActive = activeIndex === index;
        return (
          <div
            key={index}
            onClick={() => setActiveIndex(index)}
            className={`cursor-pointer rounded-xl md:rounded-2xl p-4 md:p-5 transition-all duration-500 relative overflow-hidden border backdrop-blur-md ${
              isActive
                ? 'bg-white/95 border-white text-black shadow-2xl scale-[1.01]'
                : 'bg-black/30 border-white/20 text-white/70 hover:bg-black/40'
            }`}
          >
            {isActive && <div className="absolute top-0 left-0 right-0 h-1 bg-black animate-pulse" />}

            <div className="flex items-center justify-between mb-2">
              <span className={`text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full ${
                isActive ? 'bg-black text-white' : 'bg-white/10 text-white'
              }`}>
                {item.tag}
              </span>
              <span className="text-xs font-mono font-bold opacity-60">0{index + 1}</span>
            </div>

            <h3 className={`text-lg md:text-xl font-extrabold leading-tight ${isActive ? 'text-black' : 'text-white'}`}>
              {item.title}
            </h3>

            <p className={`text-xs mt-1 transition-all duration-300 ${
              isActive ? 'opacity-90 max-h-20' : 'opacity-0 max-h-0 md:max-h-20 md:opacity-60 overflow-hidden'
            }`}>
              {item.subtitle}
            </p>
          </div>
        );
      })}
    </div>
  );
};

// --- MARQUEES ---

const PartnerLogoTicker: React.FC = () => {
  const doubledLogos = [...partnerLogos, ...partnerLogos, ...partnerLogos];

  return (
    <div className="w-full bg-white py-8 border-y border-neutral-200 overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 mb-4 text-center">
        <span className="text-[10px] font-extrabold uppercase tracking-widest text-neutral-400">
          Trusted by leading media teams & global brands
        </span>
      </div>

      <div 
        className="relative w-full overflow-hidden flex group"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent)',
        }}
      >
        <div className="flex gap-12 whitespace-nowrap animate-marquee group-hover:[animation-play-state:paused]">
          {doubledLogos.map((logo, index) => (
            <div key={index} className="flex items-center justify-center min-w-[120px]">
              <span className="text-lg md:text-xl font-extrabold text-neutral-400 hover:text-black transition-colors tracking-widest uppercase">
                {logo.icon}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const TestimonialMarquee: React.FC = () => {
  const doubledTestimonials = [...testimonials, ...testimonials];

  return (
    <section className="w-full py-20 bg-neutral-900 text-white overflow-hidden relative border-t border-neutral-800">
      <div className="max-w-6xl mx-auto px-4 text-center mb-12">
        <span className="inline-block px-4 py-1.5 rounded-full bg-white/10 text-white text-xs font-bold uppercase tracking-widest mb-4">
          Community & Trust
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">
          Loved by Social Media Managers
        </h2>
      </div>

      <div 
        className="relative w-full overflow-hidden flex group"
        style={{
          maskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
          WebkitMaskImage: 'linear-gradient(to right, transparent, black 10%, black 90%, transparent)',
        }}
      >
        <div className="flex gap-6 whitespace-normal animate-marquee group-hover:[animation-play-state:paused] py-4">
          {doubledTestimonials.map((item, index) => (
            <div
              key={index}
              className="w-[320px] md:w-[420px] shrink-0 bg-neutral-800/80 border border-neutral-700/60 rounded-3xl p-6 md:p-8 flex flex-col justify-between backdrop-blur-md shadow-xl hover:border-white/40 transition-colors"
            >
              <p className="text-sm md:text-base text-neutral-200 leading-relaxed font-medium mb-6">
                "{item.quote}"
              </p>

              <div className="flex items-center gap-4 pt-4 border-t border-neutral-700/50">
                <img
                  src={item.avatar}
                  alt={item.author}
                  className="w-12 h-12 rounded-full object-cover border border-white/20"
                />
                <div>
                  <h4 className="font-bold text-white text-sm md:text-base leading-tight">{item.author}</h4>
                  <p className="text-xs text-neutral-400 font-medium">{item.role}</p>
                  <p className="text-[10px] text-neutral-500 font-mono mt-0.5">{item.handle}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- MAIN ROUTE COMPONENT ---

export function LandingPage() {
  const navigate = useNavigate();
  const [showSplash, setShowSplash] = useState(true);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [isAnnual, setIsAnnual] = useState(true);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const isMobile = useIsMobile();

  const handleGoToDashboard = () => {
    navigate({ to: '/dashboard' });
  };

  // Section references for mask hook & reveals
  const section1Ref = useRef<HTMLElement | null>(null);
  const s1CardsRef = useRef<(HTMLElement | null)[]>([]);
  const s1Reveal = useStaggeredReveal(2);

  const section2Ref = useRef<HTMLElement | null>(null);
  const s2CardsRef = useRef<(HTMLElement | null)[]>([]);
  const s2Positions = useMaskPositions(section2Ref, s2CardsRef);
  const s2ImageWidth = useImageWidth(SECTION2_IMAGE, section2Ref);
  const s2Reveal = useStaggeredReveal(4);

  const s3Reveal = useStaggeredReveal(4);
  const appPreviewReveal = useStaggeredReveal(2);
  const pricingReveal = useStaggeredReveal(3);
  const faqReveal = useStaggeredReveal(2);

  return (
    <div className="bg-white text-black font-sans antialiased selection:bg-black selection:text-white">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
      `}</style>

      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}

      <Navbar onSignIn={() => setAuthModalOpen(true)} />
      <AuthModal
        isOpen={authModalOpen}
        onClose={() => setAuthModalOpen(false)}
        onDirectLogin={handleGoToDashboard}
      />

      {/* SECTION 1 - HERO */}
      <section
        ref={(el) => {
          section1Ref.current = el;
          s1Reveal.containerRef.current = el;
        }}
        className="h-screen w-full overflow-hidden flex flex-col pt-20 md:pt-24 px-3 md:px-5 pb-2 md:pb-3 gap-2 relative"
      >
        <div className="absolute inset-0 z-0 overflow-hidden px-3 md:px-5 pt-20 pb-2 md:pb-3">
          <div className="w-full h-full rounded-2xl md:rounded-3xl overflow-hidden relative">
            <video
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover brightness-90 contrast-105"
            >
              <source src={HERO_VIDEO} type="video/mp4" />
            </video>
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent pointer-events-none" />
          </div>
        </div>

        <SlidingHeroWindows />

        <div
          ref={(el) => {
            s1CardsRef.current[3] = el;
          }}
          className="w-full flex-1 min-h-0 rounded-xl md:rounded-2xl overflow-hidden relative z-10 bg-black/10 backdrop-blur-[2px] border border-white/20 flex flex-col justify-between p-4 md:p-8"
          style={s1Reveal.getAnimStyle(1)}
        >
          <div className="flex justify-between items-start z-10">
            <div className="text-white text-xs md:text-sm font-semibold leading-relaxed max-w-[220px] md:max-w-[320px] drop-shadow">
              Your audience is everywhere.
              <br />
              Your workflow shouldn't be scattered.
            </div>

            <div className="hidden lg:flex flex-col gap-2">
              <div className="bg-white/20 backdrop-blur-xl border border-white/30 rounded-xl px-4 py-2 text-white shadow-lg flex items-center gap-3">
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-wider text-white/80">Creativa Engine</p>
                  <p className="text-sm font-extrabold">Active Auto-Syncing</p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 z-10">
            <div>
              <span className="block text-white/80 text-xs md:text-sm font-semibold mb-1 tracking-wider uppercase drop-shadow">
                Creativa Social Command Center
              </span>
              <h1 className="text-white text-[clamp(2.5rem,8vw,7.5rem)] font-extrabold leading-[0.85] tracking-tight drop-shadow-lg">
                Your social.
                <br />
                Without the chaos.
              </h1>
            </div>

            <div className="flex items-center gap-3">
              <button
                onClick={handleGoToDashboard}
                className="text-black bg-white border border-white px-6 py-3.5 rounded-full text-xs md:text-sm font-bold flex items-center gap-2 hover:bg-neutral-200 transition-all duration-300 shadow-xl"
              >
                <span>Launch Dashboard</span>
              </button>
              <a
                href="#app-preview"
                className="text-white bg-white/20 backdrop-blur-md border border-white/40 px-5 py-3.5 rounded-full text-xs md:text-sm font-bold flex items-center gap-2 hover:bg-white hover:text-black transition-all duration-300 shadow-xl"
              >
                <span>Explore Features</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* LOGO MARQUEE TICKER */}
      <PartnerLogoTicker />

      {/* SECTION 2 - PLATFORMS MASKED GRID */}
      <section
        id="platforms"
        ref={(el) => {
          section2Ref.current = el;
          s2Reveal.containerRef.current = el;
        }}
        className="w-full bg-neutral-900 px-3 md:px-5 py-12 md:py-20 flex flex-col gap-3 relative overflow-hidden"
      >
        <div className="max-w-4xl mx-auto text-center mb-8">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-400 mb-2 block">
            Unified Ecosystem
          </span>
          <h2 className="text-3xl md:text-6xl font-extrabold text-white tracking-tight">
            One Hub. Every Channel.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-3 z-10">
          {services.map((service, index) => (
            <MaskedCard
              key={index}
              cardRef={(el) => {
                s2CardsRef.current[index] = el;
              }}
              bgImage={SECTION2_IMAGE}
              position={s2Positions[index]}
              imageWidth={s2ImageWidth}
              className="rounded-2xl border border-white/10 p-6 md:p-8 flex flex-col justify-between min-h-[300px] md:min-h-[420px] relative overflow-hidden group hover:border-white/30 transition-colors"
              style={s2Reveal.getAnimStyle(index)}
            >
              <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />

              <div className="flex justify-between items-start relative z-10">
                <span className="text-2xl font-mono font-bold text-white/80">
                  {service.num || '04'}
                </span>
                {service.active && (
                  <span className="px-3 py-1 bg-white text-black text-[10px] font-extrabold rounded-full uppercase tracking-wider">
                    Most Popular
                  </span>
                )}
              </div>

              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-extrabold text-white whitespace-pre-line leading-tight mb-2">
                  {service.name}
                </h3>
                <p className="text-xs md:text-sm text-neutral-300 font-medium leading-relaxed">
                  {service.tagline}
                </p>
              </div>
            </MaskedCard>
          ))}
        </div>
      </section>

      {/* APP PREVIEW SECTION */}
      <section
        id="app-preview"
        ref={(el) => {
          appPreviewReveal.containerRef.current = el;
        }}
        className="py-20 md:py-32 px-4 max-w-7xl mx-auto text-center"
      >
        <div style={appPreviewReveal.getAnimStyle(0)} className="mb-12">
          <span className="px-4 py-1.5 rounded-full bg-neutral-100 border border-neutral-200 text-xs font-bold uppercase tracking-wider text-neutral-600 mb-4 inline-block">
            Seamless Interface
          </span>
          <h2 className="text-4xl md:text-7xl font-extrabold tracking-tight text-black mb-4">
            Engineered for pure focus.
          </h2>
          <p className="text-base md:text-xl text-neutral-500 max-w-2xl mx-auto">
            Plan, organize, and inspect your multi-platform campaigns from a single unified view.
          </p>
        </div>

        <div
          style={appPreviewReveal.getAnimStyle(1)}
          className="relative rounded-3xl overflow-hidden border border-neutral-200 shadow-2xl bg-neutral-900 group"
        >
          <img
            src={APP_SCREENSHOT}
            alt="Creativa Platform Screenshot"
            className="w-full h-auto object-cover transform group-hover:scale-[1.01] transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent pointer-events-none" />
        </div>
      </section>

      {/* SECTION 3 - INTERACTIVE WORKSPACE GRID */}
      <section
        id="features"
        ref={(el) => {
          s3Reveal.containerRef.current = el;
        }}
        className="py-20 bg-neutral-50 px-4 md:px-8 border-y border-neutral-200"
      >
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6">
          <div
            style={s3Reveal.getAnimStyle(0)}
            className="bg-white border border-neutral-200 rounded-3xl p-8 md:p-12 flex flex-col justify-between shadow-sm relative overflow-hidden group min-h-[400px]"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2 block">01 / CALENDAR</span>
              <h3 className="text-3xl font-extrabold text-black mb-4">Unified Content Calendar</h3>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-md">
                Drag-and-drop posts seamlessly across custom timelines. Preview exact render layouts for each platform side by side.
              </p>
            </div>
            <div className="mt-8 relative rounded-2xl overflow-hidden border border-neutral-100 shadow-inner">
              <img src={SECTION3_IMG1} alt="Calendar Feature" className="w-full h-48 object-cover" />
            </div>
          </div>

          <div
            style={s3Reveal.getAnimStyle(1)}
            className="bg-white border border-neutral-200 rounded-3xl p-8 md:p-12 flex flex-col justify-between shadow-sm relative overflow-hidden group min-h-[400px]"
          >
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-neutral-400 mb-2 block">02 / AI ENGINE</span>
              <h3 className="text-3xl font-extrabold text-black mb-4">Smart Auto-Resizing & Captions</h3>
              <p className="text-neutral-600 text-sm md:text-base leading-relaxed max-w-md">
                Automatically optimize video ratios for TikTok and Reels, while AI tailors hashtags and tone specifically per platform.
              </p>
            </div>
            <div className="mt-8 relative rounded-2xl overflow-hidden border border-neutral-100 shadow-inner">
              <img src={SECTION3_IMG2} alt="AI Feature" className="w-full h-48 object-cover" />
            </div>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS MARQUEE */}
      <TestimonialMarquee />

      {/* PRICING SECTION */}
      <section
        id="pricing"
        ref={(el) => {
          pricingReveal.containerRef.current = el;
        }}
        className="py-24 md:py-36 px-4 max-w-7xl mx-auto"
      >
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-3 block">
            Transparent Pricing
          </span>
          <h2 className="text-4xl md:text-6xl font-extrabold tracking-tight text-black mb-6">
            Simple plans for teams of any size.
          </h2>

          {/* Billing Switch */}
          <div className="inline-flex items-center gap-3 bg-neutral-100 p-1.5 rounded-full border border-neutral-200">
            <button
              onClick={() => setIsAnnual(false)}
              className={`px-5 py-2 text-xs font-bold rounded-full transition-all ${
                !isAnnual ? 'bg-black text-white shadow-md' : 'text-neutral-600'
              }`}
            >
              Monthly Billing
            </button>
            <button
              onClick={() => setIsAnnual(true)}
              className={`px-5 py-2 text-xs font-bold rounded-full transition-all flex items-center gap-1.5 ${
                isAnnual ? 'bg-black text-white shadow-md' : 'text-neutral-600'
              }`}
            >
              <span>Annual Billing</span>
              <span className="bg-emerald-500 text-white text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider font-extrabold">
                Save 20%
              </span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {pricingPlans.map((plan, index) => {
            const price = isAnnual ? plan.annualPrice : plan.monthlyPrice;
            return (
              <div
                key={plan.name}
                style={pricingReveal.getAnimStyle(index)}
                className={`rounded-3xl p-8 md:p-10 flex flex-col justify-between border transition-all duration-300 relative ${
                  plan.popular
                    ? 'bg-black text-white border-black shadow-2xl scale-[1.03] z-10'
                    : 'bg-white text-black border-neutral-200 hover:border-neutral-400'
                }`}
              >
                {plan.popular && (
                  <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-emerald-400 text-black text-[10px] font-extrabold uppercase tracking-widest px-4 py-1 rounded-full shadow-md">
                    Most Popular Choice
                  </span>
                )}

                <div>
                  <h3 className="text-2xl font-extrabold mb-2">{plan.name}</h3>
                  <p className={`text-xs mb-6 font-medium leading-relaxed ${plan.popular ? 'text-neutral-400' : 'text-neutral-500'}`}>
                    {plan.desc}
                  </p>

                  <div className="flex items-baseline gap-1 mb-8">
                    <span className="text-5xl font-extrabold tracking-tight">${price}</span>
                    <span className={`text-xs font-bold uppercase tracking-wider ${plan.popular ? 'text-neutral-400' : 'text-neutral-500'}`}>
                      / month
                    </span>
                  </div>

                  <ul className="space-y-4 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-center gap-3 text-xs md:text-sm font-semibold">
                        <span className={`text-base ${plan.popular ? 'text-emerald-400' : 'text-black'}`}>✓</span>
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={handleGoToDashboard}
                  className={`w-full py-4 rounded-2xl text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                    plan.popular
                      ? 'bg-white text-black hover:bg-neutral-200'
                      : 'bg-black text-white hover:bg-neutral-800'
                  }`}
                >
                  Start Free 14-Day Trial
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* FAQ SECTION */}
      <section
        id="faq"
        ref={(el) => {
          faqReveal.containerRef.current = el;
        }}
        className="py-20 bg-neutral-50 border-t border-neutral-200 px-4"
      >
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <span className="text-xs font-bold uppercase tracking-widest text-neutral-500 mb-2 block">
              Support
            </span>
            <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight text-black">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="space-y-4">
            {faqList.map((faq, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  style={faqReveal.getAnimStyle(index % 2)}
                  className="bg-white border border-neutral-200 rounded-2xl overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => setOpenFaq(isOpen ? null : index)}
                    className="w-full text-left p-6 flex justify-between items-center font-bold text-base md:text-lg text-black focus:outline-none"
                  >
                    <span>{faq.q}</span>
                    <span className="text-xl font-mono ml-4 text-neutral-400">{isOpen ? '−' : '+'}</span>
                  </button>

                  {isOpen && (
                    <div className="px-6 pb-6 text-xs md:text-sm text-neutral-600 leading-relaxed border-t border-neutral-100 pt-4">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* FOOTER CTA */}
      <footer className="bg-black text-white pt-20 pb-12 px-6 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8 pb-16 border-b border-neutral-800">
          <div>
            <img src={LOGO_IMG} alt="Creativa Logo" className="h-10 object-contain mb-4 filter invert" />
            <p className="text-neutral-400 text-sm max-w-sm">
              The unified social media command center for fast-moving creator teams and digital agencies.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 w-full md:w-auto">
            <button
              onClick={handleGoToDashboard}
              className="px-8 py-4 bg-white text-black font-bold text-sm rounded-full hover:bg-neutral-200 transition-colors"
            >
              Get Started Instantly
            </button>
          </div>
        </div>

        <div className="max-w-7xl mx-auto pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-neutral-500 gap-4">
          <p>© {new Date().getFullYear()} Creativa Platform Inc. All rights reserved.</p>
          <div className="flex gap-6 font-semibold">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Security</a>
          </div>
        </div>
      </footer>
    </div>
  );
}