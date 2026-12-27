
import { useEffect, useState } from "react";
import { Download } from "lucide-react";
import { site } from "../data/site";
import { Socials } from "./ui";
import AnimatedProfile from "./AnimatedProfile";
import AIChatAssistant from "./AIChatAssistant";

const words = [
  "Full Stack MERN Developer",
  "Python Programmer",
  "AI Enthusiast",
];

function useTyping() {
  const [s, set] = useState({ i: 0, n: 0, del: false });

  useEffect(() => {
    const word = words[s.i];
    const full = !s.del && s.n === word.length;

    const timer = setTimeout(
      () => {
        set(
          full
            ? { ...s, del: true }
            : s.del && s.n === 0
              ? { i: (s.i + 1) % words.length, n: 0, del: false }
              : { ...s, n: s.n + (s.del ? -1 : 1) }
        );
      },
      full ? 1500 : s.del ? 35 : 75
    );

    return () => clearTimeout(timer);
  }, [s]);

  return words[s.i].slice(0, s.n);
}

export default function Hero() {
  const text = useTyping();

  return (
    <section
      id="home"
      className="mx-auto grid min-h-screen w-full max-w-6xl grid-cols-1 items-center gap-10 px-5 pb-12 pt-28 md:grid-cols-[1.4fr_1fr] md:gap-8"
    >
      {/* Hero Content */}
      <div className="min-w-0">
        <h1 className="text-4xl font-bold leading-tight sm:text-5xl lg:text-7xl">
          Hi, I'm Shavan Singh
        </h1>

        <p className="mt-5 text-base text-zinc-300 sm:text-lg">
          Full Stack MERN Developer | Python | AI Enthusiast
        </p>

        <p className="mt-2 min-h-8 font-display text-lg text-violet-300 sm:text-xl">
          {text}
          <span className="animate-pulse">|</span>
        </p>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
          I build modern, scalable and intelligent web applications with clean
          code, creative interfaces and powerful technologies.
        </p>

        {/* Buttons */}
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#projects" className="btn btn-fill">
            View My Work
          </a>

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Shavan-Singh-Resume.pdf"
            className="btn"
          >
            <Download size={18} />
            Download Resume
          </a>
        </div>

        <div className="mt-5">
          <Socials />
        </div>

        {/* Non-floating Chatbot */}
        <div className="mt-8 w-full max-w-md">
          <AIChatAssistant />
        </div>
      </div>

      {/* Profile Image */}
      <div className="mx-auto w-full max-w-sm md:max-w-md">
        <AnimatedProfile photo={site.photo} />
      </div>

    </section>
  );
}
