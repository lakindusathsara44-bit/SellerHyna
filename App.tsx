import type { CSSProperties } from 'react';
import { ArrowRight } from 'lucide-react';

const BRAND = 'VS INTERACTIVE';
const VIDEO_SRC =
  'https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260717_120352_eb988725-1351-43b3-8095-16e4a1005e3d.mp4';

const delay = (seconds: number): CSSProperties => ({ animationDelay: `${seconds}s` });

// Replace each href with your real profile URL.
const SOCIALS = [
  {
    name: 'X',
    href: 'https://x.com/',
    path: 'M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/',
    path: 'M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z',
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/',
    path: 'M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z',
  },
];

function Logo() {
  return (
    <svg
      viewBox="0 0 256 256"
      className="w-14 h-14 md:w-16 md:h-16"
      fill="white"
      role="img"
      aria-label={`${BRAND} logo`}
    >
      <title>{`${BRAND} logo`}</title>
      <path d="M8 8L120 8A112 112 0 0 1 8 120Z" />
      <path d="M136 120L136 8A112 112 0 0 1 248 120Z" />
      <path d="M120 136L120 248A112 112 0 0 1 8 136Z" />
      <path d="M248 248L136 248A112 112 0 0 1 248 136Z" />
    </svg>
  );
}

export default function App() {
  return (
    <div className="h-screen w-full bg-black p-3 md:p-4 font-inter">
      <div className="w-full h-full rounded-2xl flex flex-col overflow-hidden relative bg-black">
        <video
          className="absolute inset-0 w-full h-full object-cover anim-fade"
          style={delay(0.2)}
          src={VIDEO_SRC}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          disablePictureInPicture
          aria-hidden="true"
          tabIndex={-1}
        />

        {/* Navbar */}
        <nav
          aria-label="Primary"
          className="relative z-50 flex items-center justify-between gap-3 px-4 sm:px-6 md:px-10 pt-6 md:pt-8"
        >
          <a
            href="./"
            aria-label={`${BRAND} home`}
            title={`${BRAND} home`}
            className="anim-stagger flex flex-col items-center"
            style={delay(0.1)}
          >
            <Logo />
            <span className="text-white text-[10px] md:text-xs tracking-[0.4em] mt-1 font-light uppercase">
              VS Interactive
            </span>
          </a>

          <div className="anim-stagger flex items-center gap-3" style={delay(0.2)}>
            <div className="hidden xl:flex items-center gap-4 text-white/85 text-xs">
              <a href="./about-us.html" className="hover:text-white">About</a>
              <a href="./services.html" className="hover:text-white">Services</a>
              <a href="./portfolio.html" className="hover:text-white">Portfolio</a>
              <a href="./pricing.html" className="hover:text-white">Pricing</a>
              <a href="./testimonials.html" className="hover:text-white">Testimonials</a>
              <a href="./faq.html" className="hover:text-white">FAQ</a>
              <a href="./home2.html" className="hover:text-white">Home 2</a>
            </div>
            <details className="relative xl:hidden">
              <summary className="list-none cursor-pointer border border-white/40 px-4 py-2.5 text-white text-xs">Menu +</summary>
              <div className="absolute right-0 top-12 z-30 min-w-48 border border-white/20 bg-black/95 p-2 shadow-2xl flex flex-col gap-1">
                <a href="./about-us.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">About Us</a>
                <a href="./services.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">Our Services</a>
                <a href="./portfolio.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">Portfolio</a>
                <a href="./pricing.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">Pricing</a>
                <a href="./testimonials.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">Testimonials</a>
                <a href="./faq.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">FAQ</a>
                <a href="./home2.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">Home 2</a>
                <a href="./contact.html" className="px-3 py-2 text-white text-xs hover:bg-white/10">Contact Us</a>
              </div>
            </details>
            <a
              href="./contact.html"
              title="Contact VS Interactive"
              className="block shrink-0 whitespace-nowrap px-3 sm:px-5 py-2.5 bg-white text-black text-xs sm:text-sm hover:bg-white/90 btn-cut"
            >
              Contact Us
            </a>
          </div>
        </nav>

        {/* Main content */}
        <main className="relative z-10 flex-1 flex flex-col justify-between px-4 sm:px-6 md:px-10 pb-8 md:pb-10">
          <div className="flex-1 flex items-center relative">
            <aside
              className="anim-stagger hidden lg:flex flex-col gap-6 absolute left-0 top-[18%]"
              style={delay(0.4)}
            >
              <p className="text-white/80 text-base leading-relaxed max-w-[220px]">
                Your vision,<br />engineered for<br />the modern web
              </p>
              <div className="flex flex-col gap-2 mt-4">
                <div className="flex items-center gap-1" aria-hidden="true">
                  <span className="w-4 h-4 rounded-full border border-white/40" />
                  <span className="w-4 h-4 rounded-full border border-white/40" />
                </div>
                <div className="flex items-center gap-2 mt-2">
                  <span className="text-white/70 text-xs">
                    Subdomain<br />Included
                  </span>
                  <span className="text-white/50 text-xs" aria-hidden="true">01</span>
                </div>
              </div>
            </aside>

            <div className="anim-stagger w-full text-center" style={delay(0.5)}>
              <h1
                className="text-white text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-normal leading-[1.1] tracking-[-0.04em]"
                style={{ textShadow: '0 2px 12px rgba(0,0,0,0.25)' }}
              >
                <span className="block">Websites &amp; Web Systems</span>
                <span className="block">Built to Launch Fast</span>
                <span className="block">{BRAND}</span>
              </h1>
            </div>
          </div>

          {/* Bottom row */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mt-8">
            <div
              className="anim-stagger flex items-center justify-center md:justify-end"
              style={delay(0.7)}
            >
              <p className="text-white text-sm leading-relaxed max-w-[260px] text-center md:text-left md:ml-auto">
                Portfolios, SaaS platforms, marketplace stores and POS systems, plus professional CVs, applications and letters.
              </p>
            </div>

            <div className="anim-stagger flex flex-col items-center gap-8 md:gap-24" style={delay(0.85)}>
              <h2 className="text-white text-2xl md:text-3xl font-medium">Web &amp; IT Services</h2>
              <a
                href="./start-a-project.html"
                title="Start your website or IT project with VS Interactive"
                className="w-full max-w-[280px] py-3.5 bg-white flex items-center justify-center gap-2 text-black hover:bg-white/90 transition-colors group btn-cut"
              >
                <span className="text-sm font-medium">Start Your Project</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
              </a>
            </div>

            <nav
              aria-label="Social media"
              className="anim-stagger flex items-center justify-center md:justify-end gap-3"
              style={delay(1)}
            >
              {SOCIALS.map(({ name, href, path }) => (
                <a
                  key={name}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${BRAND} on ${name}`}
                  title={`${BRAND} on ${name}`}
                  className="w-10 h-10 bg-white flex items-center justify-center text-black hover:bg-white/90 transition-colors btn-cut-sm"
                >
                  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor" aria-hidden="true" focusable="false">
                    <path d={path} />
                  </svg>
                </a>
              ))}
            </nav>
          </div>
        </main>
      </div>
    </div>
  );
}
