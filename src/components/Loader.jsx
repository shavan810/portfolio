import { motion } from "framer-motion";
export default function Loader() {
  return (
    <motion.div
      role="status"
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] grid place-content-center justify-items-center gap-4 bg-[#080808]"
    >
      <div className="size-14 animate-spin rounded-full border-2 border-violet-900 border-t-violet-300" />
      <p className="font-display">Shavan Singh</p>
    </motion.div>
  );
}
