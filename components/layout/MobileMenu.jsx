'use client';

import { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navItems } from '@/data/navigation';

const menuItems = [...navItems, { label: 'التوظيف', href: '#' }];

const socialIcons = [
  {
    label: 'LinkedIn',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[1em] w-[1em]">
        <path d="M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-2-2 2 2 0 00-2 2v7h-4v-7a6 6 0 016-6zM2 9h4v12H2z" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    ),
  },
  {
    label: 'X',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[1em] w-[1em]">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.737-8.835L1.254 2.25H8.08l4.253 5.622 5.911-5.622zm-1.161 17.52h1.833L7.084 4.126H5.117L17.083 19.77z" />
      </svg>
    ),
  },
  {
    label: 'Instagram',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[1em] w-[1em]">
        <path d="M7.75 2h8.5A5.756 5.756 0 0122 7.75v8.5A5.756 5.756 0 0116.25 22h-8.5A5.756 5.756 0 012 16.25v-8.5A5.756 5.756 0 017.75 2zm0 2A3.754 3.754 0 004 7.75v8.5A3.754 3.754 0 007.75 20h8.5A3.754 3.754 0 0020 16.25v-8.5A3.754 3.754 0 0016.25 4h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5.25-2.25a1.25 1.25 0 110 2.5 1.25 1.25 0 010-2.5z" />
      </svg>
    ),
  },
  {
    label: 'YouTube',
    href: '#',
    svg: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-[1em] w-[1em]">
        <path d="M23.5 6.2a3 3 0 00-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 00.5 6.2 31.5 31.5 0 000 12a31.5 31.5 0 00.5 5.8 3 3 0 002.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 002.1-2.1A31.5 31.5 0 0024 12a31.5 31.5 0 00-.5-5.8zM9.6 15.6V8.4L15.8 12l-6.2 3.6z" />
      </svg>
    ),
  },
];

export default function MobileMenu({ isOpen, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-[1050] font-cairo"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
        >
          <motion.button
            type="button"
            aria-label="إغلاق القائمة"
            onClick={onClose}
            className="absolute inset-0 h-full w-full bg-black/55 backdrop-blur-[1px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />

          <motion.aside
            role="dialog"
            aria-modal="true"
            aria-label="القائمة الرئيسية"
            className="absolute inset-y-0 right-0 flex h-full w-full max-w-[375px] flex-col overflow-hidden bg-[#17130f] text-white sm:w-[375px] md:w-[700px] md:max-w-none md:flex-row-reverse"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.55, ease: [0.075, 0.82, 0.165, 1] }}
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق القائمة"
              className="relative z-[100] flex h-[42px] w-full shrink-0 items-center justify-center border-b border-[#917955] bg-[#26221c]/95 text-[#d7c8b1] transition-colors hover:bg-[#5e554b] md:h-full md:w-[6vw] md:min-w-[96px] md:border-b-0 md:border-r md:bg-[#8b744f]/90"
            >
              <span className="relative block h-8 w-8">
                <span className="absolute left-1/2 top-1/2 h-px w-7 -translate-x-1/2 -translate-y-1/2 rotate-45 bg-[#d7c8b1]" />
                <span className="absolute left-1/2 top-1/2 h-px w-7 -translate-x-1/2 -translate-y-1/2 -rotate-45 bg-[#d7c8b1]" />
              </span>
            </button>

            <div className="relative flex min-h-0 flex-1 flex-col overflow-y-auto px-[18px] pb-8 pt-[42px] md:px-[5vw] md:pb-[8vh] md:pt-[8vh]">
              <img
                src="/assets/menu/mobile-menu-bg.png"
                alt=""
                aria-hidden="true"
                className="absolute inset-0 h-full w-full object-cover opacity-25 blur-[2px]"
              />
              <div className="absolute inset-0 bg-[#17130f]/80" />

              <div className="relative z-10 flex min-h-full flex-col items-start">
                <a href="#" onClick={onClose} className="mb-[66px] block self-start md:mb-14">
                  <img
                    src="/assets/logos/mansour-logo.svg"
                    alt="منصور للاستثمار القابضة"
                    className="h-auto w-[128px] max-w-full object-contain md:w-[360px]"
                  />
                </a>

                <nav className="mb-12 flex w-full flex-1 items-start justify-end" dir="rtl">
                  <ul className="flex w-full flex-col items-start gap-[22px] text-right md:gap-5">
                    {menuItems.map((item, index) => (
                      <motion.li
                        key={item.label}
                        initial={{ opacity: 0, x: 24 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.12 + index * 0.045, duration: 0.35 }}
                      >
                        <a
                          href={item.href}
                          onClick={onClose}
                          className="text-[14px] leading-[1.25] text-white/82 transition-colors hover:text-[#b5976a] md:text-[clamp(1.15rem,1.5vw,1.6rem)] md:font-normal md:leading-[1.4]"
                        >
                          {item.label}
                        </a>
                      </motion.li>
                    ))}
                  </ul>
                </nav>

                <div className="mb-8 flex justify-center gap-3 self-start text-[#b5976a] md:mb-14" dir="ltr">
                  {socialIcons.map((social) => (
                    <a
                      key={social.label}
                      href={social.href}
                      aria-label={social.label}
                      className="flex h-8 w-8 items-center justify-center rounded-full border border-[#b5976a]/70 text-[.92rem] transition-colors hover:bg-[#b5976a] hover:text-[#17130f] md:h-9 md:w-9 md:text-[1rem]"
                    >
                      {social.svg}
                    </a>
                  ))}
                </div>

              </div>
            </div>
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
