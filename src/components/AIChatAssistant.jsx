
import { useState } from "react";
import { Bot } from "lucide-react";

const qa = {
  "What are your skills?":
    "React.js, JavaScript, Tailwind CSS, Node.js, Express.js, MongoDB, MySQL and Python.",

  "Tell me about projects":
    "FindBack is a lost-and-found intelligence system. HireSmart is an AI-powered job portal.",

  "Internship experience?":
    "Software Engineer Intern at Sumago Infotech Pvt. Ltd. for 6 months.",

  "Education?":
    "MCA at Sandip University (CGPA 9.0) and Bachelor of Computer Science (CGPA 7.02).",
};

export default function AIChatAssistant() {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([]);

  return (
    <div className="relative mx-auto w-full max-w-md">

      <button
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="btn btn-fill flex w-full justify-center gap-2"
      >
        <Bot size={20} />
        {open ? "Close Assistant" : "Ask Portfolio Assistant"}
      </button>

      {open && (
        <div className="glass mt-4 w-full p-4 text-sm">

          <h3 className="font-bold">
            Portfolio Assistant
          </h3>

          <p className="mt-1 text-xs text-zinc-400">
            Predefined answers. Not connected to a real AI service.
          </p>

          <div className="my-4 max-h-48 space-y-3 overflow-y-auto">
            {log.map((q, i) => (
              <div key={i}>
                <p className="text-right text-violet-300">
                  {q}
                </p>
                <p className="mt-1">
                  {qa[q]}
                </p>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap gap-2">
            {Object.keys(qa).map((q) => (
              <button
                key={q}
                onClick={() => setLog((prev) => [...prev, q])}
                className="rounded-full border border-violet-400/40 px-3 py-2 text-xs hover:bg-violet-500/20"
              >
                {q}
              </button>
            ))}
          </div>

        </div>
      )}
    </div>
  );
}
