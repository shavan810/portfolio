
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
    <motion.div
      className="relative mx-auto flex aspect-square w-full max-w-md items-center justify-center"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.8 }}
    >
      {/* Background Glow */}
      <motion.div
        className="absolute h-3/4 w-3/4 rounded-full bg-violet-600/30 blur-[80px]"
        animate={{
          scale: [0.9, 1.2, 0.9],
          opacity: [0.4, 0.8, 0.4],
        }}
        transition={{ duration: 4, repeat: Infinity }}
      />

      {/* Outer Rotating Ring */}
      <motion.div
        className="absolute inset-1 rounded-full border border-dashed border-violet-400/50"
        animate={{ rotate: 360 }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Second Ring */}
      <motion.div
        className="absolute inset-5 rounded-full border-2 border-fuchsia-400/40"
        animate={{ rotate: -360 }}
        transition={{
          duration: 18,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Neon Orbit */}
      <motion.div
        className="absolute inset-10 rounded-full border-t-2 border-r-2 border-violet-300 shadow-[0_0_25px_rgba(139,92,246,0.5)]"
        animate={{ rotate: 360 }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Floating Tech Icons */}
      {techIcons.map(({ Icon, position, color }, i) => (
        <motion.div
          key={i}
          className={`absolute ${position} z-20 flex h-11 w-11 items-center justify-center rounded-xl border border-violet-400/30 bg-zinc-950/80 shadow-[0_0_20px_rgba(139,92,246,0.2)] backdrop-blur-md`}
          animate={{
            y: [0, -12, 0],
            rotate: [0, 8, 0],
          }}
          transition={{
            duration: 3 + i * 0.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          <Icon size={21} className={color} />
        </motion.div>
      ))}

      {/* Profile Image */}
      <motion.div
        className="relative z-10 h-[76%] w-[76%] overflow-hidden rounded-full border-2 border-violet-400/60 bg-violet-900/30 shadow-[0_0_50px_rgba(139,92,246,0.35)]"
        initial={{ opacity: 0, scale: 0.3, rotate: -15 }}
        animate={{
          opacity: 1,
          scale: 1,
          rotate: 0,
          y: [0, -8, 0],
        }}
        transition={{
          opacity: { delay: 2, duration: 1 },
          scale: { delay: 2, duration: 1.2, type: "spring" },
          rotate: { delay: 2, duration: 1 },
          y: { delay: 3.2, duration: 4, repeat: Infinity },
        }}
        whileHover={{ scale: 1.04 }}
      >
        <img
          src={photo}
          alt="Shavan Singh - Full Stack Developer"
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Orbiting Light */}
      <motion.div
        className="absolute z-30 h-3 w-3 rounded-full bg-fuchsia-300 shadow-[0_0_20px_5px_rgba(217,70,239,0.8)]"
        animate={{
          rotate: 360,
        }}
        style={{ offsetPath: "ellipse(48% 48% at 50% 50%)" }}
        transition={{ duration: 7, repeat: Infinity, ease: "linear" }}
      />
    </motion.div>
  );
}
