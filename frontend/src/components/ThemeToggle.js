import React, { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [dark, setDark] = useState(() => localStorage.getItem("theme")==="dark");
  useEffect(() => {
    document.body.classList.toggle("dark-mode", dark);
    localStorage.setItem("theme", dark ? "dark" : "light");
  }, [dark]);
  return (
    <button id="themeToggle" className="btn btn-outline-secondary me-2" onClick={() => setDark(d => !d)}>
      {dark ? "☀️ Light" : "🌙 Dark"}
    </button>
  );
}
