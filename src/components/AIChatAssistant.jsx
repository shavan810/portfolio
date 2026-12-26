import { useState } from "react";
import { Bot, X } from "lucide-react";
const qa = {
  "What are your skills?":
    "React.js, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL, Python and more.",
  "Tell me about projects":
    "FindBack is a lost-and-found intelligence system. HireSmart is an AI-powered job portal.",
  "Internship experience?":
    "Software Engineer Intern at Sumago Infotech Pvt. Ltd. for 6 months.",
  "Education?":
    "MCA at Sandip University (CGPA 9.0) and Bachelor of Computer Science (CGPA 7.02).",
};
export default function AIChatAssistant() {
  const [open, setOpen] = useState(false),
    [log, setLog] = useState([]);
  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3">
      {open && (
        <div className="glass w-[min(20rem,calc(100vw-2.5rem))] !bg-[#100c1a] p-4 text-sm">
          <p className="font-bold">Portfolio assistant (demo)</p>
          <p className="text-xs text-zinc-400">
            Predefined answers only. Not connected to a real AI service.
          </p>
          <div
            aria-live="polite"
            className="my-3 max-h-48 space-y-2 overflow-y-auto"
          >
            {log.map((q, i) => (
              <div key={i}>
                <p className="text-right text-violet-300">{q}</p>
                <p>{qa[q]}</p>
              </div>
            ))}
          </div>
          <div className="flex flex-wrap gap-2">
            {Object.keys(qa).map((q) => (
              <button
                key={q}
                onClick={() => setLog([...log, q])}
                className="rounded-full border border-violet-400/40 px-3 py-1 hover:bg-violet-500/20"
              >
                {q}
              </button>
            ))}
          </div>
        </div>
      )}
      <button
        aria-label="Toggle demo assistant"
        aria-expanded={open}
        onClick={() => setOpen(!open)}
        className="btn btn-fill !p-4"
      >
        {open ? <X /> : <Bot />}
      </button>
    </div>
  );
}
