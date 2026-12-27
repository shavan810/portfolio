
import { useEffect, useState } from "react";

export default function Effects() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const height =
        document.documentElement.scrollHeight - window.innerHeight;

      setProgress(
        height > 0
          ? (window.scrollY / height) * 100
          : 0
      );
    };

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () =>
      window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      className="fixed left-0 top-0 z-50 h-0.5 bg-violet-400"
      style={{ width: `${progress}%` }}
    />
  );
}
