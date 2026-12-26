
import { useState } from "react";
import { Download, Eye, ExternalLink } from "lucide-react";
import { Section } from "./ui";

export default function Resume() {
  const [show, setShow] = useState(false);

  const resumeUrl = `${import.meta.env.BASE_URL}resume.pdf`;

  return (
    <Section id="resume" title="Resume">
      <div className="glass p-6 md:p-8">
        <p className="mb-6 text-zinc-300">
          My skills, experience and education in one document.
        </p>

        <div className="flex flex-wrap gap-3">
          <a
            className="btn btn-fill"
            href={resumeUrl}
            download="Shavan-Singh-Resume.pdf"
          >
            <Download size={18} />
            Download Resume
          </a>

          <button
            className="btn"
            aria-expanded={show}
            onClick={() => setShow(!show)}
          >
            <Eye size={18} />
            {show ? "Hide preview" : "Preview resume"}
          </button>

          <a
            className="btn"
            href={resumeUrl}
            target="_blank"
            rel="noreferrer"
          >
            <ExternalLink size={18} />
            Open in new tab
          </a>
        </div>

        {show && (
          <iframe
            title="Resume preview"
            src={resumeUrl}
            className="mt-6 h-[70vh] w-full rounded-xl bg-white"
          />
        )}
      </div>
    </Section>
  );
}
