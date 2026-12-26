import { nav, site } from "../data/site";
import { Socials } from "./ui";
export default function Footer() {
  return (
    <footer className="border-t border-white/10 px-5 pb-28 pt-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-5 text-center">
        <p className="font-display text-xl font-bold">{site.name}</p>
        <nav
          aria-label="Footer"
          className="flex flex-wrap justify-center gap-4 text-sm text-zinc-400"
        >
          {nav.map((n) => (
            <a
              key={n}
              href={`#${n.toLowerCase()}`}
              className="hover:text-white"
            >
              {n}
            </a>
          ))}
        </nav>
        <Socials />
        <a href="#home" className="btn !py-2">
          Back to top
        </a>
        <p className="text-sm text-zinc-500">
          © {new Date().getFullYear()} {site.name}
        </p>
      </div>
    </footer>
  );
}
