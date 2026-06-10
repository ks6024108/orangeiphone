import { useState } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = ["Services", "Why Us", "Process", "Reviews", "Contact"];

  return (
    <header className="fixed top-0 left-0 w-full z-50 border-b border-white/10 backdrop-blur-xl bg-black/40">
      <div className="max-w-7xl mx-auto px-6">
        <div className="h-20 flex items-center justify-between">
          <div>
            <h2 className="font-bold text-xl">
              Orange<span className="text-orange-500">.</span>
            </h2>
          </div>

          <nav className="hidden lg:flex gap-8">
            {links.map((item) => (
              <a
                key={item}
                href="/"
                className="text-zinc-300 hover:text-white transition"
              >
                {item}
              </a>
            ))}
          </nav>

          <div className="hidden lg:flex gap-3">
            <button className="px-5 py-2 rounded-full border border-white/10">
              WhatsApp
            </button>

            <button className="px-5 py-2 rounded-full bg-orange-500 hover:bg-orange-600 transition">
              Call Now
            </button>
          </div>

          <button className="lg:hidden" onClick={() => setOpen(!open)}>
            {open ? <X /> : <Menu />}
          </button>
        </div>

        {open && (
          <div className="lg:hidden py-4 flex flex-col gap-4">
            {links.map((item) => (
              <a key={item} href="/">
                {item}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}
