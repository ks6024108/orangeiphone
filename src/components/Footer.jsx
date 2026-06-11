import { Phone, MapPin, Clock, Star, ArrowUpRight } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black">
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid lg:grid-cols-4 gap-12">
          {/* Company */}

          <div>
            <h2 className="text-2xl font-bold">
              Orange
              <span className="text-orange-500">.</span>
            </h2>

            <p className="mt-5 text-zinc-400 leading-relaxed">
              Professional Apple device repair specialists in Jaipur. Fast,
              reliable and affordable solutions for iPhone, iPad, MacBook and
              Apple Watch repairs.
            </p>

            <div className="mt-6 flex items-center gap-2 text-orange-500">
              <Star size={18} fill="currentColor" />
              <span>Trusted Apple Repair Experts</span>
            </div>
          </div>

          {/* Quick Links */}

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>

            <ul className="mt-6 space-y-3 text-zinc-400">
              <li>
                <a href="#services">Services</a>
              </li>

              <li>
                <a href="#process">Repair Process</a>
              </li>

              <li>
                <a href="#faq">FAQ</a>
              </li>

              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </div>

          {/* Services */}

          <div>
            <h3 className="text-lg font-semibold">Services</h3>

            <ul className="mt-6 space-y-3 text-zinc-400">
              <li>iPhone Repair</li>

              <li>MacBook Repair</li>

              <li>iPad Repair</li>

              <li>Apple Watch Repair</li>

              <li>Battery Replacement</li>

              <li>Screen Replacement</li>
            </ul>
          </div>

          {/* Contact */}

          <div>
            <h3 className="text-lg font-semibold">Contact</h3>

            <div className="mt-6 space-y-5">
              <div className="flex gap-3">
                <Phone size={18} className="text-orange-500 mt-1" />

                <a href="tel:8952887999" className="text-zinc-400">
                  +9189528 87999
                </a>
              </div>

              <div className="flex gap-3">
                <MapPin size={18} className="text-orange-500 mt-1" />

                <p className="text-zinc-400">
                  C-225, Ganesh Marg, Mahesh Nagar, Gopal Pura Mode, Jaipur,
                  Rajasthan
                </p>
              </div>

              <div className="flex gap-3">
                <Clock size={18} className="text-orange-500 mt-1" />

                <p className="text-zinc-400">Open Daily</p>
              </div>
            </div>
          </div>
        </div>

        {/* Google Review CTA */}

        <div
          className="
          mt-16
          p-8
          rounded-3xl
          bg-zinc-900
          border
          border-white/5
          flex
          flex-col
          lg:flex-row
          justify-between
          items-center
          gap-6
          "
        >
          <div>
            <h3 className="text-2xl font-semibold">See What Customers Say</h3>

            <p className="text-zinc-400 mt-2">
              Read reviews from our satisfied customers.
            </p>
          </div>

          <a
            href="https://www.google.com/search?sca_esv=4a455b0f3ad2390b&sxsrf=ANbL-n5AsTU-0EYhNE5-AlKKWxbebPicSQ:1781069975097&kgmid=/g/11h12h8bmz&q=Orange+Mobile+Repairs&shem=rimspwouoe&shndl=30&source=sh/x/loc/uni/m1/1&kgs=75757687b2144139&utm_source=rimspwouoe,sh/x/loc/uni/m1/1"
            target="_blank"
            rel="noopener noreferrer"
            className="
            px-6
            py-3
            rounded-full
            bg-orange-500
            hover:bg-orange-600
            transition
            flex
            items-center
            gap-2
            "
          >
            View Google Reviews
            <ArrowUpRight size={18} />
          </a>
        </div>

        {/* Bottom */}

        <div
          className="
          mt-12
          pt-8
          border-t
          border-white/10
          flex
          flex-col
          md:flex-row
          justify-between
          items-center
          gap-4
          "
        >
          <p className="text-zinc-500 text-sm">
            © 2026 Orange iPhone Repairs. All Rights Reserved.
          </p>

          <p className="text-zinc-500 text-sm">
            Designed with ❤️ for Apple Users
          </p>
        </div>
      </div>
    </footer>
  );
}
