
import { useState } from "react";
import { Github, ExternalLink } from "lucide-react";
import { Section, Ext, Reveal } from "./ui";
import { projects } from "../data/projects";

export default function Projects() {
  const [filter, setFilter] = useState("All");
  const [visibleCount, setVisibleCount] = useState(2);

  const cats = ["All", ...new Set(projects.map((p) => p.category))];

  const filteredProjects = projects.filter(
    (p) => filter === "All" || p.category === filter
  );

  const visibleProjects = filteredProjects.slice(0, visibleCount);

  const handleFilter = (category) => {
    setFilter(category);
    setVisibleCount(2);
  };

  return (
    <Section id="projects" title="Projects">
      {/* Category Filters */}
      <div className="mb-8 flex flex-wrap gap-2">
        {cats.map((c) => (
          <button
            key={c}
            aria-pressed={filter === c}
            onClick={() => handleFilter(c)}
            className={`btn !py-2 ${
              filter === c ? "btn-fill" : ""
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      {/* Project Cards */}
      <div className="grid gap-6 md:grid-cols-2">
        {visibleProjects.map((p) => (
          <Reveal key={p.title}>
            <article className="glass group h-full overflow-hidden transition hover:-translate-y-1 hover:border-violet-400">
              <div className="overflow-hidden">
                <img
                  src={p.image}
                  alt={`${p.title} cover artwork`}
                  loading="lazy"
                  className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105"
                />
              </div>

              <div className="p-6">
                <h3 className="text-2xl font-bold">{p.title}</h3>

                <p className="text-violet-300">{p.subtitle}</p>

                <p className="mt-3 text-zinc-400">
                  {p.description}
                </p>

                <ul className="my-5 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <li
                      key={t}
                      className="rounded-full bg-violet-500/15 px-3 py-1 text-xs"
                    >
                      {t}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-3">
                  <Ext href={p.live} label={`${p.title} live demo`}>
                    <ExternalLink size={16} />
                    Live Demo
                  </Ext>

                  <Ext href={p.github} label={`${p.title} GitHub`}>
                    <Github size={16} />
                    GitHub
                  </Ext>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      {/* Load More / Show Less */}
      {filteredProjects.length > 2 && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() =>
              setVisibleCount((prev) =>
                prev >= filteredProjects.length
                  ? 2
                  : prev + 2
              )
            }
            className="btn rounded-full border border-violet-400 px-8 py-3 font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white"
          >
            {visibleCount >= filteredProjects.length
              ? "Show Less ↑"
              : "Load More ↓"}
          </button>
        </div>
      )}
    </Section>
  );
}
