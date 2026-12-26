import { Section, Reveal } from "./ui";
const points = [
  "MERN Stack development",
  "Building with React.js and Node.js",
  "REST API development",
  "JWT authentication",
  "Working with MongoDB",
  "UI/UX design using Figma",
  "Documentation and project development",
];
export default function Experience() {
  return (
    <Section id="experience" title="Experience">
      <Reveal className="relative border-l border-violet-500/50 pl-6 md:pl-10">
        <span className="absolute -left-2 top-7 size-4 rounded-full bg-violet-400 shadow-[0_0_20px_#a78bfa]" />
        <div className="glass p-6 md:p-8">
          <h3 className="text-2xl font-bold">Software Engineer Intern</h3>
          <p className="text-violet-300">Sumago Infotech Pvt. Ltd.</p>
          <p className="text-sm text-zinc-400">Duration: 6 Months</p>
          <ul className="mt-5 grid list-disc gap-2 pl-5 text-zinc-300 sm:grid-cols-2">
            {points.map((p) => (
              <li key={p}>{p}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </Section>
  );
}
