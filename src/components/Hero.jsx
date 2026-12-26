import { useEffect, useState } from "react";
// import { ArrowDown, Download, Import } from "lucide-react";
import { ArrowDown, Download } from "lucide-react";
import { site } from "../data/site";
import { Socials } from "./ui";
import AnimatedProfile from "./AnimatedProfile";
const words = [
  "Full Stack MERN Developer",
  "Python Programmer",
  "AI Enthusiast",
];
function useTyping() {
  const [s, set] = useState({ i: 0, n: 0, del: false });
  useEffect(() => {
    const w = words[s.i],
      full = !s.del && s.n === w.length;
    const t = setTimeout(
      () =>
        set(
          full
            ? { ...s, del: true }
            : s.del && s.n === 0
              ? { i: (s.i + 1) % words.length, n: 0, del: false }
              : { ...s, n: s.n + (s.del ? -1 : 1) },
        ),
      full ? 1500 : s.del ? 35 : 75,
    );
    return () => clearTimeout(t);
  }, [s]);
  return words[s.i].slice(0, s.n);
}
export default function Hero() {
  const text = useTyping();
  return (
    <section
      id="home"
      className="relative mx-auto grid min-h-svh max-w-6xl items-center gap-10 px-5 pb-20 pt-28 md:grid-cols-[1.4fr_1fr]"
    >
      <div>
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
          Hi, I'm Shavan Singh
        </h1>
        <p className="mt-5 text-lg text-zinc-300">
          Full Stack MERN Developer | Python | AI Enthusiast
        </p>
        <p
          aria-hidden
          className="mt-2 h-8 font-display text-xl text-violet-300"
        >
          {text}
          <span className="animate-pulse">|</span>
        </p>
        <p className="mt-4 max-w-xl text-zinc-400">
          I build modern, scalable and intelligent web applications with clean
          code, creative interfaces and powerful technologies.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-fill">
            View My Work
          </a>
          <a href="/resume.pdf" download className="btn">
            <Download size={18} />
            Download Resume
          </a>
        </div>
        <div className="mt-5">
          <Socials />
        </div>
      </div>
      <div className="relative mx-auto w-full max-w-sm md:max-w-md">
        <AnimatedProfile
          photo={`${import.meta.env.BASE_URL}images/profile.png`}
        />
      </div>
      <a
        href="#about"
        aria-label="Scroll to About"
        className="absolute bottom-6 left-1/2 animate-bounce text-violet-300"
      >
        <ArrowDown />
      </a>
    </section>
  );
}
