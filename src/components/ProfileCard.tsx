import { useRef } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { GlassPanel } from "@/components/glassyui/glass-panel";
import { GlassProvider } from "@/components/glassyui/glass-provider";
import { Component as StripeBackdrop } from "@/components/ui/stripe-like-gradient-shader";

// GlassPanel forwards its ref, so Framer Motion can drive the entrance without
// adding a wrapper element that would break the glass stacking context.
const MotionGlassPanel = motion.create(GlassPanel);

interface LinkItem {
  id: string;
  title: string;
  subtitle: string;
  url: string;
  type: "instagram" | "menu" | "map" | "tiktok";
}

const links: LinkItem[] = [
  {
    id: "instagram",
    title: "Instagram",
    subtitle: "@jerokajanan",
    url: "https://www.instagram.com/jerokajanan/",
    type: "instagram",
  },
  {
    id: "menu",
    title: "Menu Makanan & Minuman",
    subtitle: "Lihat daftar lengkap",
    url: "https://drive.google.com/file/d/1havxY8twoDxbfJiVEx-_aBONhCjtXTSX/view?usp=sharing",
    type: "menu",
  },
  {
    id: "map",
    title: "Lokasi",
    subtitle: "Buka di Google Maps",
    url: "https://maps.app.goo.gl/PhsrNy9MDBtrQt4RA",
    type: "map",
  },
  {
    id: "tiktok",
    title: "TikTok",
    subtitle: "@jerokajanan",
    url: "https://www.tiktok.com/@jerokajanan",
    type: "tiktok",
  },
];

// Inline glyphs replace the icon font, so the page ships no third party CSS.
function LinkGlyph({ type }: { type: LinkItem["type"] }) {
  switch (type) {
    case "instagram":
      return (
        <>
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
        </>
      );
    case "menu":
      return (
        <>
          <path d="M3 2v6.5c0 1.4 1.1 2.5 2.5 2.5h3c1.4 0 2.5-1.1 2.5-2.5V2" />
          <path d="M7 2v20" />
          <ellipse cx="17.5" cy="7" rx="2.8" ry="4.6" />
          <path d="M17.5 11.6V22" />
        </>
      );
    case "map":
      return (
        <>
          <path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 0 1 16 0Z" />
          <circle cx="12" cy="10" r="3" />
        </>
      );
    case "tiktok":
      return (
        <path
          fill="currentColor"
          stroke="none"
          d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z"
        />
      );
  }
}

// Finite opening gesture per link type. Each one settles under a second.
const getIconOpeningAnimation = (type: LinkItem["type"], delay: number) => {
  switch (type) {
    case "map":
      return {
        initial: { scale: 0, y: -18, opacity: 0 },
        animate: { scale: [0, 1.12, 0.97, 1], y: [-18, 0, -4, 0], opacity: 1 },
        transition: { delay: delay + 0.1, duration: 0.7, ease: "easeOut" as const },
      };
    case "tiktok":
      return {
        initial: { scale: 0, rotate: -18, opacity: 0 },
        animate: { scale: [0, 1.15, 0.94, 1], rotate: [-18, 8, -4, 0], opacity: 1 },
        transition: { delay: delay + 0.1, duration: 0.65, ease: "easeOut" as const },
      };
    case "instagram":
      return {
        initial: { scale: 0, rotate: -35, opacity: 0 },
        animate: { scale: [0, 1.12, 0.96, 1], rotate: [-35, 10, -4, 0], opacity: 1 },
        transition: { delay: delay + 0.08, duration: 0.6, ease: "easeOut" as const },
      };
    case "menu":
      return {
        initial: { scale: 0, rotate: 25, opacity: 0 },
        animate: { scale: [0, 1.12, 0.96, 1], rotate: [25, -10, 4, 0], opacity: 1 },
        transition: { delay: delay + 0.1, duration: 0.6, ease: "easeOut" as const },
      };
  }
};

// Single short response on hover, no repeating loop.
const getIconHoverAnimation = (type: LinkItem["type"]) => {
  switch (type) {
    case "instagram":
      return { scale: 1.1, rotate: 8, transition: { duration: 0.25 } };
    case "tiktok":
      return { scale: 1.12, rotate: -6, transition: { duration: 0.25 } };
    case "menu":
      return { scale: 1.1, rotate: -6, transition: { duration: 0.25 } };
    case "map":
      return { scale: 1.12, y: -3, transition: { duration: 0.25 } };
  }
};

export default function ProfileCard() {
  const reduceMotion = useReducedMotion();
  const dialogRef = useRef<HTMLDialogElement>(null);

  const fadeIn = (delay: number, distance = 12) =>
    reduceMotion
      ? { initial: false as const, animate: { opacity: 1, y: 0 } }
      : {
          initial: { opacity: 0, y: distance },
          animate: { opacity: 1, y: 0 },
          transition: { delay, duration: 0.4, ease: [0.16, 1, 0.3, 1] as const },
        };

  return (
    <GlassProvider defaultTheme="dark">
      <div className="relative flex min-h-screen w-full items-center justify-center bg-base-200 px-4 py-10 selection:bg-primary selection:text-primary-content sm:px-6">
        {/* Animated backdrop: the glass above blurs and dims this shader */}
        <StripeBackdrop className="pointer-events-none absolute inset-0 h-full w-full" />

        {/* Main profile card: smoked glass over the animated shader */}
        <MotionGlassPanel
          variant="card"
          preset="standard"
          elevation="raised"
          className="relative z-10 w-full max-w-sm p-0 text-base-content"
          initial={reduceMotion ? false : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="card-body items-center gap-0 text-center">
            {/* Logo: the single point where `primary` is used */}
            <motion.button
              type="button"
              onClick={() => dialogRef.current?.showModal()}
              aria-label="Lihat logo Jero Kajanan"
              className="avatar mb-4 cursor-pointer rounded-full focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
              initial={reduceMotion ? false : { scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={
                reduceMotion
                  ? { duration: 0 }
                  : { type: "spring", stiffness: 260, damping: 20, delay: 0.1 }
              }
              whileHover={reduceMotion ? undefined : { scale: 1.04 }}
              whileTap={reduceMotion ? undefined : { scale: 0.97 }}
            >
              <div className="w-24 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                <picture>
                  <source srcSet="/photo/logo-108w.webp 1x, /photo/logo-216w.webp 2x" type="image/webp" />
                  <img
                    src="/photo/logo-optimized.png"
                    alt="Logo Jero Kajanan"
                    width={108}
                    height={108}
                    loading="eager"
                    decoding="async"
                    fetchPriority="high"
                    className="h-full w-full rounded-full object-cover"
                  />
                </picture>
              </div>
            </motion.button>

            <motion.h1
              {...fadeIn(0.18)}
              className="font-display text-3xl font-bold tracking-tight text-base-content"
            >
              Jero Kajanan
            </motion.h1>

            <motion.p {...fadeIn(0.24, 8)} className="mt-1 text-sm text-base-content/85">
              rasa yang bikin kangen pulang.
            </motion.p>

            <span className="badge badge-outline badge-sm mt-3">Masakan rumahan</span>

            <div className="divider my-3 text-xs font-medium tracking-wide text-base-content/85">
              Tautan
            </div>

            <nav aria-label="Tautan Jero Kajanan" className="w-full">
              <ul className="menu w-full gap-2 p-0">
                {links.map((link, index) => {
                  const cardDelay = 0.3 + index * 0.08;
                  const iconAnim = getIconOpeningAnimation(link.type, cardDelay);
                  const iconHover = getIconHoverAnimation(link.type);

                  return (
                    <motion.li
                      key={link.id}
                      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={
                        reduceMotion
                          ? { duration: 0 }
                          : { duration: 0.4, delay: cardDelay, ease: [0.22, 1, 0.36, 1] }
                      }
                    >
                      <a
                        className="group flex items-center gap-3 rounded-box border border-base-300 bg-base-200 px-4 py-3 transition-colors hover:border-primary/40 hover:bg-base-300 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-base-100"
                        href={link.url}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <span className="grid size-10 shrink-0 place-items-center rounded-field bg-base-300 text-base-content group-hover:text-primary">
                          <motion.svg
                            viewBox="0 0 24 24"
                            aria-hidden="true"
                            focusable="false"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth={1.8}
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="size-5"
                            initial={reduceMotion ? false : iconAnim.initial}
                            animate={
                              reduceMotion
                                ? { opacity: 1, scale: 1, rotate: 0, x: 0, y: 0 }
                                : iconAnim.animate
                            }
                            transition={reduceMotion ? { duration: 0 } : iconAnim.transition}
                            whileHover={reduceMotion ? undefined : iconHover}
                          >
                            <LinkGlyph type={link.type} />
                          </motion.svg>
                        </span>

                        <span className="flex min-w-0 flex-1 flex-col items-start text-left">
                          <strong className="text-sm font-semibold text-base-content">{link.title}</strong>
                          <small className="text-xs text-base-content/85">{link.subtitle}</small>
                        </span>

                        <svg
                          viewBox="0 0 24 24"
                          aria-hidden="true"
                          focusable="false"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth={2}
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          className="size-4 shrink-0 text-base-content/70 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        >
                          <path d="M15 3h6v6" />
                          <path d="M10 14 21 3" />
                          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
                        </svg>
                      </a>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </div>
        </MotionGlassPanel>

        {/* Enlarged logo. Native <dialog> supplies focus trap, Escape and backdrop close. */}
        <dialog ref={dialogRef} className="modal" aria-labelledby="popup-title">
          <div className="modal-box relative flex flex-col items-center gap-4 text-center">
            <form method="dialog" className="absolute right-2 top-2">
              <button className="btn btn-circle btn-ghost btn-sm" type="submit" aria-label="Tutup">
                &#10005;
              </button>
            </form>

            <a
              href="/photo/logo-optimized.png"
              target="_blank"
              rel="noopener noreferrer"
              className="avatar"
            >
              <div className="w-40 rounded-full ring ring-primary ring-offset-2 ring-offset-base-100">
                <picture>
                  <source srcSet="/photo/logo-168w.webp 1x, /photo/logo-336w.webp 2x" type="image/webp" />
                  <img
                    src="/photo/logo-optimized.png"
                    alt="Logo Jero Kajanan"
                    width={168}
                    height={168}
                    className="h-full w-full rounded-full object-cover"
                  />
                </picture>
              </div>
            </a>

            <h3 id="popup-title" className="font-display text-lg font-semibold text-base-content">
              Selamat datang di Jero Kajanan.
            </h3>
          </div>
          <form method="dialog" className="modal-backdrop">
            <button aria-label="Tutup">close</button>
          </form>
        </dialog>
      </div>
    </GlassProvider>
  );
}
