
import { useState } from "react";
import { Section, Reveal } from "./ui";
import { skills } from "../data/skills";

export default function Skills() {
  const [showAll, setShowAll] = useState(false);

  const visibleSkills = showAll ? skills : skills.slice(0, 3);

  return (
    <Section id="skills" title="Technical skills">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleSkills.map(({ title, icon: Icon, items }, i) => (
          <Reveal key={title} delay={(i % 3) * 0.08}>
            <div className="glass h-full p-6 transition hover:-translate-y-1 hover:border-violet-400">
              <h3 className="mb-4 flex items-center gap-3 text-xl font-bold">
                <Icon className="text-violet-300" />
                {title}
              </h3>

              <ul className="flex flex-wrap gap-2">
                {items.map((s) => (
                  <li
                    key={s}
                    className="rounded-full border border-white/10 px-3 py-1 text-sm text-zinc-300"
                  >
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>

      {/* Load More / Show Less Button */}
      {skills.length > 3 && (
        <div className="mt-8 flex justify-center">
          <button
            onClick={() => setShowAll(!showAll)}
            className="rounded-full border border-violet-400 px-6 py-3 font-semibold text-violet-300 transition hover:bg-violet-500 hover:text-white"
          >
            {showAll ? "Show Less ↑" : "Load More ↓"}
          </button>
        </div>
      )}
    </Section>
  );
}
