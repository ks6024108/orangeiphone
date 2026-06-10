import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Glow Effects */}

      <div className="absolute top-40 left-20 w-72 h-72 bg-orange-500/20 blur-[120px]" />

      <div className="absolute bottom-20 right-20 w-96 h-96 bg-orange-500/10 blur-[150px]" />

      <div className="max-w-7xl mx-auto px-6 min-h-screen flex items-center">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-flex px-4 py-2 rounded-full border border-orange-500/20 bg-orange-500/10 text-orange-400 text-sm">
              Apple Device Repair Experts
            </span>

            <h1 className="mt-6 text-5xl md:text-7xl font-bold leading-tight">
              Fast & Reliable
              <span className="block text-orange-500">Apple Repairs</span>
              in Jaipur
            </h1>

            <p className="mt-6 text-zinc-400 text-lg max-w-xl">
              Professional repair services for iPhone, iPad, MacBook, and Apple
              Watch with expert technicians, premium parts, and same-day
              solutions.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <button className="px-8 py-4 rounded-full bg-orange-500 hover:bg-orange-600 transition flex items-center gap-2">
                Free Diagnosis
                <ArrowRight size={18} />
              </button>

              <button className="px-8 py-4 rounded-full border border-white/10 hover:border-orange-500 transition">
                WhatsApp Us
              </button>
            </div>
          </div>

          <motion.div
            animate={{
              y: [0, -20, 0],
            }}
            transition={{
              duration: 4,
              repeat: Infinity,
            }}
            className="relative flex justify-center"
          >
            <div className="w-[320px] h-155 rounded-[50px] border border-white/10 bg-zinc-900 p-3 shadow-2xl">
              <div className="w-full h-full rounded-[40px] bg-linear-to-br from-zinc-900 via-black to-zinc-800 flex items-center justify-center">
                <div className="text-center">
                  <h3 className="text-3xl font-bold">iPhone Repair</h3>

                  <p className="mt-3 text-zinc-400">
                    Screen • Battery • Camera
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
