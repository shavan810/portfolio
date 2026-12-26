import { useState } from "react";
import { Mail } from "lucide-react";
import { Section, Socials } from "./ui";
import { site } from "../data/site";
const empty = { name: "", email: "", subject: "", message: "" };
export default function Contact() {
  const [v, setV] = useState(empty),
    [err, setErr] = useState({}),
    [status, setStatus] = useState("");
  const submit = (e) => {
    e.preventDefault();
    const x = {};
    for (const k in empty) if (!v[k].trim()) x[k] = `Enter your ${k}.`;
    if (!x.email && !/^\S+@\S+\.\S+$/.test(v.email))
      x.email = "Enter a valid email, like name@domain.com.";
    if (!x.message && v.message.trim().length < 10)
      x.message = "Write at least 10 characters.";
    setErr(x);
    setStatus("");
    if (Object.keys(x).length) return;
    location.href = `mailto:${site.email}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(`${v.message}\n\nFrom: ${v.name} (${v.email})`)}`;
    setStatus(
      "Opening your email app. The message is sent only after you press Send there.",
    );
  };
  return (
    <Section id="contact" title="Contact">
      <div className="grid gap-8 md:grid-cols-[1fr_1.5fr]">
        <div className="space-y-4">
          <p className="text-zinc-300">
            Have an opportunity or a project in mind? Write to me.
          </p>
          <a
            href={`mailto:${site.email}`}
            className="flex items-center gap-2 break-all text-violet-300"
          >
            <Mail size={18} />
            {site.email}
          </a>
          <Socials />
        </div>
        <form noValidate onSubmit={submit} className="glass space-y-4 p-6">
          {Object.keys(empty).map((k) => {
            const Tag = k === "message" ? "textarea" : "input";
            return (
              <label key={k} className="block text-sm capitalize">
                {k}
                <Tag
                  type={k === "email" ? "email" : "text"}
                  rows={5}
                  value={v[k]}
                  onChange={(e) => setV({ ...v, [k]: e.target.value })}
                  aria-invalid={!!err[k]}
                  className="mt-1 w-full rounded-xl border border-white/10 bg-black/40 p-3 text-base focus:border-violet-400"
                />
                {err[k] && (
                  <span role="alert" className="normal-case text-rose-300">
                    {err[k]}
                  </span>
                )}
              </label>
            );
          })}
          <button className="btn btn-fill">Open email app</button>
          <p role="status" className="text-sm text-violet-300">
            {status}
          </p>
        </form>
      </div>
    </Section>
  );
}
