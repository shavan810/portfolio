import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
export default function Effects() {
  const dot = useRef(),
    glow = useRef();
  const { scrollYProgress } = useScroll();
  const [top, setTop] = useState(false);
  useEffect(() => {
    const scroll = () => setTop(window.scrollY > 600);
    const fine = matchMedia(
      "(pointer: fine) and (prefers-reduced-motion: no-preference)",
    ).matches;
    const move = (e) => {
      dot.current.style.cssText = `opacity:1;transform:translate(${e.clientX - 10}px,${e.clientY - 10}px)`;
      glow.current.style.cssText = `opacity:1;transform:translate(${e.clientX - 200}px,${e.clientY - 200}px)`;
    };
    addEventListener("scroll", scroll, { passive: true });
    if (fine) addEventListener("pointermove", move);
    return () => {
      removeEventListener("scroll", scroll);
      removeEventListener("pointermove", move);
    };
  }, []);
  return (
    <>
      <motion.div
        style={{ scaleX: scrollYProgress }}
        className="fixed inset-x-0 top-0 z-50 h-0.5 origin-left bg-violet-400"
      />
      <div
        ref={glow}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 -z-10 size-[400px] rounded-full bg-violet-600/15 opacity-0 blur-3xl"
      />
      <div
        ref={dot}
        aria-hidden
        className="pointer-events-none fixed left-0 top-0 z-[90] size-5 rounded-full border border-violet-300 opacity-0"
      />
      {Array.from({ length: 18 }, (_, i) => (
        <span
          key={i}
          aria-hidden
          className="particle"
          style={{
            left: `${(i * 37) % 97}%`,
            top: `${(i * 53) % 93}%`,
            animationDelay: `-${i}s`,
          }}
        />
      ))}
      {top && (
        <button
          aria-label="Back to top"
          onClick={() => scrollTo({ top: 0 })}
          className="btn fixed bottom-24 right-5 z-40 bg-black/80 !p-3"
        >
          <ArrowUp size={18} />
        </button>
      )}
    </>
  );
}
