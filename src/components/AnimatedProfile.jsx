
import { motion } from "framer-motion";
import {
  Code2,
  BrainCircuit,
  Database,
  Cpu,
  Terminal,
  Atom,
} from "lucide-react";

const techIcons = [
  { Icon: Code2, position: "top-5 left-5", color: "text-violet-300" },
  { Icon: Database, position: "top-8 right-3", color: "text-cyan-300" },
  { Icon: BrainCircuit, position: "bottom-8 left-2", color: "text-fuchsia-300" },
  { Icon: Terminal, position: "bottom-4 right-8", color: "text-green-300" },
  { Icon: Cpu, position: "left-0 top-1/2", color: "text-blue-300" },
  { Icon: Atom, position: "right-0 top-1/2", color: "text-pink-300" },
];

export default function AnimatedProfile({ photo }) {
  return (
    <div className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center">

      {/* Background Glow */}
      <div className="absolute h-3/4 w-3/4 rounded-full bg-violet-600/20 blur-2xl" />

      {/* Outer Ring */}
      <motion.div
        className="absolute inset-1 rounded-full border border-dashed border-violet-400/40"
        animate={{ rotate: 360 }}
        transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
      />

      {/* Inner Ring */}
      <motion.div
        className="absolute inset-5 rounded-full border border-fuchsia-400/30"
        animate={{ rotate: -360 }}
        transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
      />

      {/* Neon Ring */}
      <motion.div
        className="absolute inset-10 rounded-full border-t-2 border-r-2 border-violet-300/70"
        animate={{ rotate: 360 }}
        transition={{ duration: 35, repeat: Infinity, ease: "linear" }}
      />

      {/* Fixed Tech Icons */}
      {techIcons.map(({ Icon, position, color }, i) => (
        <div
          key={i}
          className={`absolute ${position} z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-violet-400/30 bg-zinc-950 shadow-lg sm:h-11 sm:w-11`}
        >
          <Icon size={19} className={color} />
        </div>
      ))}

      {/* Fixed Profile Image */}
      <div className="relative z-10 h-[76%] w-[76%] overflow-hidden rounded-full border-2 border-violet-400/60 bg-violet-900/30 shadow-[0_0_25px_rgba(139,92,246,0.25)]">
        <img
          src={photo}
          alt="Shavan Singh - Full Stack Developer"
          className="h-full w-full object-cover"
          fetchPriority="high"
          decoding="async"
        />
      </div>

    </div>
  );
}
