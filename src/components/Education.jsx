import { GraduationCap } from "lucide-react";
import { Section, Reveal } from "./ui";
const list = [
  ["Master of Computer Applications (MCA)", "Sandip University", "9.0"],
  [
    "Bachelor of Computer Science",
    "H.P.T. Arts & R.Y.K. Science College",
    "7.02",
  ],
];
export default function Education() {
  return (
    <Section id="education" title="Education">
      <div className="grid gap-5 md:grid-cols-2">
        {list.map(([d, s, g]) => (
          <Reveal key={d}>
            <div className="glass h-full p-7">
              <GraduationCap className="mb-4 text-violet-300" />
              <h3 className="text-xl font-bold">{d}</h3>
              <p className="text-zinc-400">{s}</p>
              <p className="mt-4 font-display text-2xl text-violet-300">
                CGPA: {g}
              </p>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
