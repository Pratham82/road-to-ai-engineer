import { useEffect } from "react"

const root = document.documentElement

function savedTheme() {
  try {
    return localStorage.getItem("theme")
  } catch {
    return null
  }
}

/**
 * The theme lives only in data-theme on <html>. Colours and the icon both read
 * it in CSS, so there is no React state that could disagree with the page.
 */
export default function ThemeToggle() {
  // Follow the system theme until the reader picks one.
  useEffect(() => {
    const system = matchMedia("(prefers-color-scheme: dark)")
    const follow = () => {
      if (!savedTheme()) root.dataset.theme = system.matches ? "dark" : "light"
    }
    system.addEventListener("change", follow)
    return () => system.removeEventListener("change", follow)
  }, [])

  const toggle = () => {
    const next = root.dataset.theme === "dark" ? "light" : "dark"
    root.dataset.theme = next
    try {
      localStorage.setItem("theme", next)
    } catch {
      // Storage is blocked: the choice lasts until reload.
    }
  }

  return (
    <button
      id="theme"
      type="button"
      aria-label="Switch between light and dark mode"
      title="Switch between light and dark mode"
      onClick={toggle}
    >
      <svg
        viewBox="0 0 24 24"
        width="22"
        height="22"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        <path
          className="sun"
          d="M12 8a4 4 0 1 0 0 8 4 4 0 0 0 0-8zM12 2v2M12 20v2M2 12h2M20 12h2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"
        />
        <path className="moon" d="M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5z" />
      </svg>
    </button>
  )
}
