import { useEffect, useState } from "react";
import { Menu, X, Download } from "lucide-react";
import { nav, site } from "../data/site";
import ThemeToggle from "./ThemeToggle";
export default function Navbar() {
  const [open, setOpen] = useState(false),
    [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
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
        aria-current={active === id ? "true" : undefined}
        className={`border-b-2 py-1 transition ${active === id ? "border-violet-400 text-white" : "border-transparent text-zinc-400 hover:text-white"}`}
      >
        {n}
      </a>
    );
  });
  const resume = (
    <a
      href={`${import.meta.env.BASE_URL}resume.pdf`}
      download="Shavan-Singh-Resume.pdf"
      className="btn !py-2"
    >
      <Download size={16} />
      Resume
    </a>
  );
  return (
    <header className="fixed inset-x-0 top-0 z-40 border-b border-white/5 bg-black/60 backdrop-blur">
      <nav
        aria-label="Main"
        className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3"
      >
        <a href="#home" className="font-display text-lg font-bold">
          {site.name}
        </a>
        <div className="hidden items-center gap-5 text-sm lg:flex">
          {links}
          {resume}
          <ThemeToggle />
        </div>
        <button
          className="p-2 lg:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </nav>
      {open && (
        <div className="flex max-h-[80dvh] flex-col items-start gap-4 overflow-y-auto bg-[#0b0912] p-5 lg:hidden">
          {links}
          {resume}
          <ThemeToggle />
        </div>
      )}
    </header>
  );
}
