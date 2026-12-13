import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";

const navItems = [
  { label: "Accueil", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Biens", href: "/biens" },
  { label: "Réalisations", href: "/realisations" },
  { label: "Devis", href: "/devis" },
  { label: "Rendez-vous", href: "/rendez-vous" },
  { label: "À Propos", href: "/a-propos" },
  { label: "Contact", href: "/contact" },
];


const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-card/90 backdrop-blur-xl border-b border-border shadow-card">
      {/* Single bar: brand name + navigation */}
      <div className="container px-4 h-16 lg:h-[4.5rem] flex items-center justify-between gap-6">
        <Link to="/" className="flex flex-col leading-tight min-w-0 shrink-0">
          <span className="font-display text-lg sm:text-xl font-bold text-primary whitespace-nowrap">
            Gestimmo <span className="text-foreground">Digital</span>
          </span>
          <span className="text-[10px] sm:text-xs font-normal text-muted-foreground tracking-wide">
            Benedit
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-4 xl:gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              className={`relative whitespace-nowrap text-[0.9rem] font-body font-medium tracking-wide transition-colors py-2 after:absolute after:left-0 after:right-0 after:-bottom-0.5 after:h-0.5 after:rounded-full after:transition-transform after:duration-300 after:origin-left ${
                location.pathname === item.href
                  ? "text-primary after:bg-primary after:scale-x-100"
                  : "text-foreground/80 hover:text-primary after:bg-primary after:scale-x-0 hover:after:scale-x-100"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          className="lg:hidden shrink-0 text-foreground p-1"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Fermer le menu" : "Ouvrir le menu"}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-card border-b border-border px-5 py-2 flex flex-col">
          {navItems.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={() => setOpen(false)}
              className={`text-base font-medium py-3 border-b border-border/60 last:border-b-0 transition-colors ${
                location.pathname === item.href
                  ? "text-primary"
                  : "text-foreground/85 hover:text-primary"
              }`}
            >
              {item.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Navbar;
