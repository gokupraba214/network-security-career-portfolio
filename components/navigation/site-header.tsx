const navigationItems = [
  { href: "#about", label: "Academic background" },
  { href: "#career-paths", label: "Career exploration" },
  { href: "#network-security", label: "Network security" },
  { href: "#future-prospects", label: "Future prospects" },
  { href: "#skills", label: "Skills & gaps" },
  { href: "#development-plan", label: "Development plan" },
  { href: "#reflection", label: "Reflection" },
  { href: "#evidence", label: "Evidence & references" },
];

export function SiteHeader() {
  return (
    <header className="site-header">
      <div className="header-inner">
        <a className="brand" href="#home">
          GOKULNATH
        </a>
        <nav className="site-nav" aria-label="Main navigation">
          {navigationItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
