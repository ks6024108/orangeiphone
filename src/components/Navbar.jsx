import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    {
      name: "Services",
      href: "#services",
    },
    {
      name: "Why Us",
      href: "#why-us",
    },
    {
      name: "Process",
      href: "#process",
    },
    {
      name: "Reviews",
      href: "#reviews",
    },
    {
      name: "Contact",
      href: "#contact",
    },
  ];

  const whatsappLink =
    "https://wa.me/918952887999?text=Hello%20Orange%20iPhone%20Repairs,%20I%20would%20like%20to%20get%20my%20Apple%20device%20repaired.";

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-xl bg-black/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">
          {/* Logo */}

          <a href="#top" className="group">
            <h2 className="font-bold text-xl tracking-wide">
              Orange
              <span className="text-orange-500 group-hover:text-orange-400 transition">
                .
              </span>
            </h2>
          </a>

          {/* Desktop Navigation */}

          <nav className="hidden lg:flex gap-8">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.href}
                className="
                text-zinc-300
                hover:text-orange-500
                transition-colors
                duration-300
                "
              >
                {item.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}

          <div className="hidden lg:flex gap-3">
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="
              px-5
              py-2.5
              rounded-full
              border
              border-green-500/30
              text-white
              hover:bg-green-500
              transition-all
              duration-300
              "
            >
              WhatsApp
            </a>

            <a
              href="#contact"
              className="
              px-5
              py-2.5
              rounded-full
              bg-orange-500
              hover:bg-orange-600
              text-white
              transition-all
              duration-300
              "
            >
              Free Diagnosis
            </a>
          </div>

          {/* Mobile Menu Button */}

          <button
            className="lg:hidden text-white"
            onClick={() => setOpen(!open)}
          >
            {open ? <X size={26} /> : <Menu size={26} />}
          </button>
        </div>

        {/* Mobile Menu */}

        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            open ? "max-h-125 pb-6" : "max-h-0"
          }`}
        >
          <div className="flex flex-col gap-5 pt-4">
            {links.map((item) => (
              <a
                key={item.name}
                href={item.href}
                onClick={() => setOpen(false)}
                className="
                text-zinc-300
                hover:text-orange-500
                transition
                "
              >
                {item.name}
              </a>
            ))}

            <div className="flex flex-col gap-3 pt-4">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="
                text-center
                rounded-full
                border
                border-green-500/30
                py-3
                hover:bg-green-500
                transition
                "
              >
                WhatsApp
              </a>

              <a
                href="#contact"
                onClick={() => setOpen(false)}
                className="
                text-center
                rounded-full
                bg-orange-500
                py-3
                hover:bg-orange-600
                transition
                "
              >
                Free Diagnosis
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
