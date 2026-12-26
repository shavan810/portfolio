import { Layers, Briefcase, Rocket, Brain } from "lucide-react";
import { Section, Reveal } from "./ui";
const cards = [
  [
    Layers,
    "Full-stack developer",
    "Building with React, Node.js, Express and MongoDB and Many More.",
  ],
  [
    Briefcase,
    "Internship experience",
    "6 months as a Software Engineer Intern.",
  ],
  [
    Rocket,
    "Problem Solver",
    "Turning complex challenges into simple, efficient and scalable digital solutions.",
  ],
  [Brain, "Python and AI/ML", "Learning to create intelligent applications."],
];
export default function About() {
  return (
    <Section id="about" title="About me">
      <div className="grid gap-10 md:grid-cols-2">
        <Reveal className="space-y-4 text-lg text-zinc-300">
          <p>
            I am an MCA student at Sandip University and a Full Stack MERN
            Developer.
          </p>
          <p>
            My practical internship experience and project work have taught me
            to take an idea from interface design through to APIs and data. I am
            currently expanding my skills in Python, AI/ML and Generative AI to
            create intelligent applications.
          </p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map(([Icon, t, d], i) => (
            <Reveal
              key={t}
              delay={i * 0.08}
              className="glass p-5 transition-colors hover:border-violet-400"
            >
              <Icon className="mb-3 text-violet-300" />
              <h3 className="font-bold">{t}</h3>
              <p className="mt-1 text-sm text-zinc-400">{d}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
