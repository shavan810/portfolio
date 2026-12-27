
import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { nav, site } from "../data/site";
import ThemeToggle from "./ThemeToggle";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );

    nav.forEach((n) => {
      const el = document.getElementById(n.toLowerCase());
      if (el) io.observe(el);
    });

    return () => io.disconnect();
  }, []);

  const links = nav.map((n) => {
    const id = n.toLowerCase();

    return (
      <a
        key={id}
        href={`#${id}`}
        onClick={() => setOpen(false)}
        aria-current={active === id ? "page" : undefined}
        className={`border-b-2 py-2 transition-colors ${
          active === id
            ? "border-violet-400 text-white"
            : "border-transparent text-zinc-400 hover:text-white"
        }`}
      >
        {n}
      </a>
    );
  });

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/10 bg-[#080808]">
      <nav
        aria-label="Main"
        className="mx-auto flex w-full max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6"
      >
        <a
          href="#home"
          className="min-w-0 truncate font-display text-lg font-bold"
        >
          {site.name}
        </a>

        {/* Desktop Menu */}
        <div className="hidden items-center gap-5 text-sm lg:flex">
          {links}

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Shavan-Singh-Resume.pdf"
            className="btn !py-2"
          >
            <Download size={16} />
            Resume
          </a>

          <ThemeToggle />
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          className="flex shrink-0 items-center justify-center rounded-lg p-2 text-white lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile Dropdown */}
      {open && (
        <div className="flex w-full flex-col gap-3 border-t border-white/10 bg-[#0b0912] px-5 py-4 lg:hidden">
          {links}

          <a
            href={`${import.meta.env.BASE_URL}resume.pdf`}
            download="Shavan-Singh-Resume.pdf"
            className="btn w-fit !py-2"
          >
            <Download size={16} />
            Resume
          </a>

          <ThemeToggle />
        </div>
      )}
    </header>
  );
}
