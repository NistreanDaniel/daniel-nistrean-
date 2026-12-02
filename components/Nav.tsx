"use client";

import { useRouter } from "next/navigation";
import { motion, MotionConfig } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { CvContent, Locale, SectionId } from "@/content/types";
import { profile } from "@/content/profile";
import { SPRING } from "./Disclosure";
import { SECTIONS } from "./sections";

/** Height of the fixed navigation, from the --nav-offset CSS variable. */
function navOffset() {
  const probe = document.createElement("div");
  probe.style.cssText = "position:absolute;visibility:hidden;height:var(--nav-offset)";
  document.body.appendChild(probe);
  const h = probe.getBoundingClientRect().height;
  probe.remove();
  return h;
}

/**
 * Scroll spy + programmatic scrolling.
 * Active = last section whose top passed (nav offset + 30% of the viewport);
 * at the very bottom, the last section. While a tapped scroll is running,
 * spy updates are paused so the indicator doesn't flicker through sections.
 */
function useScrollSpy() {
  const [active, setActive] = useState<SectionId>("profile");
  const locked = useRef(false);
  const unlockTimer = useRef<number | undefined>(undefined);

  const compute = useCallback(() => {
    if (locked.current) return;
    const line = navOffset() + window.innerHeight * 0.3;
    const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
    let current: SectionId = SECTIONS[0].id;
    if (atBottom) current = SECTIONS[SECTIONS.length - 1].id;
    else
      for (const { id } of SECTIONS) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
    setActive(current);
  }, []);

  useEffect(() => {
    let frame = 0;
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(compute);
    };
    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [compute]);

  const goTo = useCallback(
    (id: SectionId) => (e: React.MouseEvent<HTMLAnchorElement>) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return; // new tab etc.
      const el = document.getElementById(id);
      if (!el) return;
      e.preventDefault();

      setActive(id);
      locked.current = true;
      // Unlock once scrolling has been idle for 150ms (works with or without `scrollend`).
      const unlock = () => {
        window.clearTimeout(unlockTimer.current);
        window.removeEventListener("scroll", onScrollWhileLocked);
        locked.current = false;
        compute();
      };
      const onScrollWhileLocked = () => {
        window.clearTimeout(unlockTimer.current);
        unlockTimer.current = window.setTimeout(unlock, 150);
      };
      window.addEventListener("scroll", onScrollWhileLocked, { passive: true });
      // Also unlock if no scroll happens at all (already at the target).
      window.clearTimeout(unlockTimer.current);
      unlockTimer.current = window.setTimeout(unlock, 400);

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const top = el.getBoundingClientRect().top + window.scrollY - navOffset();
      window.scrollTo({ top: Math.max(0, top), behavior: reduce ? "auto" : "smooth" });
      history.replaceState(history.state, "", `#${id}`);
    },
    [compute],
  );

  return { active, goTo };
}

function Segmented({ locale }: { locale: Locale }) {
  const router = useRouter();
  const [selected, setSelected] = useState<Locale>(locale);
  const options = ["en", "ro"] as const;
  const index = options.indexOf(selected);

  return (
    <div
      className="relative grid shrink-0 grid-cols-2 rounded-[9px] bg-fill p-[2px] text-[13px] font-semibold"
      role="group"
      aria-label="Language"
    >
      {/* Sliding thumb */}
      <motion.span
        aria-hidden
        className="absolute top-[2px] bottom-[2px] left-[2px] w-[calc(50%-2px)] rounded-[7px] bg-cell shadow-[0_3px_8px_rgba(0,0,0,0.12),0_0_0_0.5px_rgba(0,0,0,0.04)] dark:bg-[#636366]"
        initial={false}
        animate={{ x: index === 0 ? "0%" : "100%" }}
        transition={SPRING}
      />
      {options.map((l) => (
        <a
          key={l}
          href={`/${l}`}
          lang={l}
          aria-current={l === locale ? "true" : undefined}
          onClick={(e) => {
            e.preventDefault();
            if (l === selected) return;
            setSelected(l);
            // Let the thumb slide before the page switches language.
            const hash = window.location.hash;
            setTimeout(() => router.push(`/${l}${hash}`, { scroll: false }), 220);
          }}
          className={`relative min-w-11 px-3 py-1 text-center uppercase transition-colors ${
            l === selected ? "" : "text-label/70"
          }`}
        >
          {l}
        </a>
      ))}
    </div>
  );
}

export function Nav({ locale, nav }: { locale: Locale; nav: CvContent["nav"] }) {
  const { active, goTo } = useScrollSpy();
  const [scrolled, setScrolled] = useState(false);

  // iOS Safari only applies :active styles (press feedback) when a touch listener exists.
  useEffect(() => {
    const noop = () => {};
    document.addEventListener("touchstart", noop, { passive: true });
    return () => document.removeEventListener("touchstart", noop);
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 120);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const tabActive = active === "education" ? "skills" : active;

  return (
    <MotionConfig reducedMotion="user">
      {/* Desktop: floating glass tab bar, like iPadOS 26. Content scrolls underneath. */}
      <nav
        aria-label="Sections"
        className="glass fixed inset-x-0 top-4 z-40 mx-auto hidden w-fit items-center gap-1 rounded-full p-1.5 lg:flex"
      >
        <ul className="flex items-center">
          {SECTIONS.map(({ id, icon: Icon }) => {
            const on = active === id;
            return (
              <li key={id} className="relative">
                {on && (
                  <motion.span
                    layoutId="tab-bubble-desktop"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-fill"
                    transition={SPRING}
                  />
                )}
                <a
                  href={`#${id}`}
                  onClick={goTo(id)}
                  aria-current={on ? "true" : undefined}
                  className={`press relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[15px] font-medium transition-colors active:bg-fill ${
                    on ? "text-tint" : "text-label hover:text-label/70"
                  }`}
                >
                  <Icon className="h-[18px] w-[18px]" strokeWidth={on ? 2.3 : 1.9} />
                  {nav[id]}
                </a>
              </li>
            );
          })}
        </ul>
        <span aria-hidden className="mx-1 h-6 w-px bg-sep" />
        <Segmented key={locale} locale={locale} />
      </nav>

      {/* Mobile navigation bar: glass once the large title scrolls away */}
      <header
        className={`fixed inset-x-0 top-0 z-40 pt-[env(safe-area-inset-top)] transition-[background-color,box-shadow,backdrop-filter] duration-300 lg:hidden ${
          scrolled ? "glass glass-flat rounded-none border-x-0 border-t-0" : "border-transparent bg-transparent"
        }`}
      >
        <div className="flex h-12 items-center justify-between px-4">
          <motion.span
            className="text-[17px] font-semibold"
            initial={false}
            animate={{ opacity: scrolled ? 1 : 0, y: scrolled ? 0 : 6 }}
            transition={SPRING}
            aria-hidden={!scrolled}
          >
            {profile.name}
          </motion.span>
          <Segmented key={locale} locale={locale} />
        </div>
      </header>

      {/* Floating glass tab bar */}
      <nav
        aria-label="Sections"
        className="glass fixed inset-x-3 bottom-[calc(10px+env(safe-area-inset-bottom))] z-40 mx-auto max-w-[440px] rounded-full p-1 lg:hidden"
      >
        <ul className="flex h-[58px] items-stretch">
          {SECTIONS.filter((s) => s.tab).map(({ id, icon: Icon }) => {
            const on = tabActive === id;
            return (
              <li key={id} className="relative flex-1">
                {on && (
                  <motion.span
                    layoutId="tab-bubble"
                    aria-hidden
                    className="absolute inset-0 rounded-full bg-fill"
                    transition={SPRING}
                  />
                )}
                <a
                  href={`#${id}`}
                  onClick={goTo(id)}
                  aria-current={on ? "true" : undefined}
                  className={`press relative flex h-full flex-col items-center justify-center gap-0.5 rounded-full text-[10px] font-medium transition-colors active:bg-fill ${
                    on ? "text-tint" : "text-label"
                  }`}
                >
                  <Icon className="h-[22px] w-[22px]" strokeWidth={on ? 2.3 : 1.8} />
                  {nav[id]}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>
    </MotionConfig>
  );
}
