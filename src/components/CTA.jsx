import { ArrowRight, Phone, MapPin, MessageCircle } from "lucide-react";

export default function CTA() {
  const whatsappLink =
    "https://wa.me/918952887999?text=Hello%20Orange%20iPhone%20Repairs,%20I%20need%20help%20with%20my%20Apple%20device.";

  return (
    <section id="contact" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div
          className="
          relative
          overflow-hidden
          rounded-[40px]
          bg-linear-to-r
          from-orange-500
          to-orange-600
          p-8
          md:p-16
          "
        >
          {/* Background Glow */}

          <div className="absolute top-0 right-0 w-72 h-72 bg-white/10 blur-[100px]" />

          <div className="relative z-10">
            <div className="text-center">
              <span className="inline-block px-4 py-2 rounded-full bg-white/10 border border-white/20 text-sm">
                Free Device Diagnosis
              </span>

              <h2 className="mt-6 text-4xl md:text-6xl font-bold leading-tight">
                Need Your Apple Device
                <span className="block">Fixed Today?</span>
              </h2>

              <p className="mt-6 text-white/80 max-w-2xl mx-auto text-lg">
                Professional iPhone, MacBook, iPad and Apple Watch repairs by
                experienced technicians in Jaipur.
              </p>
            </div>

            {/* Buttons */}

            <div className="mt-10 flex flex-wrap justify-center gap-4">
              <a
                href="tel:+918952887999"
                className="
                px-8
                py-4
                rounded-full
                bg-black
                hover:bg-zinc-900
                transition
                flex
                items-center
                gap-2
                "
              >
                <Phone size={18} />
                Call Now
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="
                px-8
                py-4
                rounded-full
                bg-white
                text-black
                hover:bg-zinc-200
                transition
                flex
                items-center
                gap-2
                "
              >
                <MessageCircle size={18} />
                WhatsApp Us
                <ArrowRight size={18} />
              </a>
            </div>

            {/* Contact Info Cards */}

            <div className="grid md:grid-cols-3 gap-6 mt-14">
              <div className="bg-white/10 border border-white/20 rounded-3xl p-6">
                <h4 className="font-semibold text-lg">Call Us</h4>

                <p className="mt-2 text-white/80">+9189528 87999</p>
              </div>

              <div className="bg-white/10 border border-white/20 rounded-3xl p-6">
                <h4 className="font-semibold text-lg">WhatsApp</h4>

                <p className="mt-2 text-white/80">Instant Support Available</p>
              </div>

              <div className="bg-white/10 border border-white/20 rounded-3xl p-6">
                <h4 className="font-semibold text-lg">Location</h4>

                <p className="mt-2 text-white/80">Gopal Pura Mode, Jaipur</p>
              </div>
            </div>

            {/* Address */}

            <div className="mt-10 flex justify-center">
              <div className="flex items-start gap-3 max-w-2xl text-center">
                <MapPin className="mt-1 shrink-0" />

                <p className="text-white/90">
                  C-225, Ganesh Marg, C-Block, Mahesh Nagar, Shri Gopal Nagar,
                  Gopal Pura Mode, Jaipur, Rajasthan 302015
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
