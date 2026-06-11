import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";
import iphone from "../assets/images/iphone.png";

export default function Hero() {
  const whatsappLink =
    "https://wa.me/918952887999?text=Hello%20Orange%20iPhone%20Repairs,%20I%20need%20help%20with%20my%20Apple%20device.";

  return (
    <section id="top" className="relative min-h-screen overflow-hidden pt-24">
      {/* Background Glow */}

      <div className="absolute top-40 left-20 w-72 h-72 bg-orange-500/20 blur-[120px]" />

      <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-20 items-center w-full">
          {/* Left Content */}

          <div>
            <span
              className="
              inline-flex
              px-4
              py-2
              rounded-full
              border
              border-orange-500/20
              bg-orange-500/10
              text-orange-400
              text-sm
              "
            >
              Apple Device Repair Experts
            </span>

            <h1
              className="
              mt-6
              text-5xl
              md:text-7xl
              font-bold
              leading-tight
              "
            >
              Your Apple Device
              <span className="block text-orange-500">
                Deserves Expert Care.
              </span>
            </h1>

            <p
              className="
              mt-6
              text-zinc-400
              text-lg
              max-w-xl
              leading-relaxed
              "
            >
              Professional iPhone, iPad, MacBook and Apple Watch repair services
              in Jaipur with expert technicians, premium parts and same-day
              repair solutions.
            </p>

            {/* CTA */}

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href="#contact"
                className="
                px-8
                py-4
                rounded-full
                bg-orange-500
                hover:bg-orange-600
                transition
                flex
                items-center
                gap-2
                "
              >
                Free Diagnosis
                <ArrowRight size={18} />
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="
                px-8
                py-4
                rounded-full
                border
                border-white/10
                hover:border-orange-500
                transition
                "
              >
                WhatsApp Us
              </a>
            </div>

            {/* Trust Stats */}

            <div className="flex flex-wrap gap-10 mt-12">
              <div>
                <h3 className="text-3xl font-bold text-orange-500">5000+</h3>

                <p className="text-zinc-500 text-sm">Devices Repaired</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-orange-500">98%</h3>

                <p className="text-zinc-500 text-sm">Success Rate</p>
              </div>

              <div>
                <h3 className="text-3xl font-bold text-orange-500">Same Day</h3>

                <p className="text-zinc-500 text-sm">Repair Service</p>
              </div>
            </div>
          </div>

          {/* Right Side */}

          <motion.div
            animate={{
              y: [0, -15, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="relative flex justify-center"
          >
            {/* Floating Card 1 */}

            <div
              className="
              hidden lg:block
              absolute
              top-12
              -left-8
              px-4
              py-3
              rounded-2xl
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              "
            >
              ✓ Same Day Repair
            </div>

            {/* Floating Card 2 */}

            <div
              className="
              hidden lg:block
              absolute
              bottom-20
              -left-10
              px-4
              py-3
              rounded-2xl
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              "
            >
              ✓ Warranty Support
            </div>

            {/* Floating Card 3 */}

            <div
              className="
              hidden lg:block
              absolute
              top-1/2
              -right-12
              px-4
              py-3
              rounded-2xl
              bg-white/5
              backdrop-blur-xl
              border
              border-white/10
              "
            >
              ✓ Expert Technicians
            </div>

            {/* Image */}

            <img
              src={iphone}
              alt="iPhone Repair"
              className="
              w-full
              max-w-105
              object-contain
              drop-shadow-[0_0_50px_rgba(249,115,22,0.3)]
              "
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}
