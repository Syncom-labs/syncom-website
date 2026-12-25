import { useState } from "react";
import { Menu, X } from "lucide-react";
import Container from "../ui/Container";
import Logo from "../ui/Logo";
import Button from "../ui/Button";

const navigation = [
  { name: "Home", href: "#home" },
  { name: "About", href: "#about" },
  { name: "Products", href: "#products" },
  { name: "Our Values", href: "#values" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-black/[0.04] bg-[#F5F5F7]/90 backdrop-blur-xl">
      <Container>
        <nav className="flex h-20 items-center justify-between">
          <Logo />

          {/* Desktop navigation */}
          <div className="hidden items-center gap-9 md:flex">
            {navigation.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="text-sm text-[#6E6E73] transition-colors hover:text-[#1473E6]"
              >
                {item.name}
              </a>
            ))}
          </div>

          <div className="hidden md:block">
            <Button href="#contact">Get in touch</Button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="rounded-full p-2 text-[#1D1D1F] md:hidden"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </nav>

        {/* Mobile navigation */}
        {menuOpen && (
          <div className="border-t border-gray-200 py-5 md:hidden">
            <div className="flex flex-col gap-5">
              {navigation.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="text-base text-[#1D1D1F]"
                >
                  {item.name}
                </a>
              ))}

              <Button href="#contact">Get in touch</Button>
            </div>
          </div>
        )}
      </Container>
    </header>
  );
}

export default Navbar;