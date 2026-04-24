import LogoMark from "./LogoMark";
import ThemeToggle from "./ThemeToggle";

export default function Nav() {
  return (
    <header className="nav">
      <div className="wrap nav-inner">
        <a className="logo" href="#">
          <LogoMark />
          Lumio
        </a>
        <nav className="nav-links">
          <a href="#features">Features</a>
          <a href="#open">Open source</a>
          <a href="#privacy">Privacy</a>
          <a href="#free">Free forever</a>
          <a href="#faq">FAQ</a>
        </nav>
        <div className="nav-cta">
          <ThemeToggle />
          <a href="#" className="btn btn-ghost">GitHub ★</a>
          <a href="#" className="btn btn-primary">Web App</a>
        </div>
      </div>
    </header>
  );
}
