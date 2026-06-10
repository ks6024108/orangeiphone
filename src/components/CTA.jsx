import { ArrowRight } from "lucide-react";

export default function CTA() {
  return (
    <section className="py-32">
      <div className="max-w-6xl mx-auto px-6">
        <div
          className="
          rounded-[40px]
          overflow-hidden
          relative
          p-16
          text-center
          bg-linear-to-r
          from-orange-500
          to-orange-600
          "
        >
          <h2 className="text-5xl font-bold">
            Need Your Apple Device Fixed Today?
          </h2>

          <p className="mt-6 text-white/80 max-w-2xl mx-auto">
            Get professional repair services from experienced technicians in
            Jaipur.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <button className="px-8 py-4 rounded-full bg-black">
              Call Now
            </button>

            <button className="px-8 py-4 rounded-full bg-white text-black flex items-center gap-2">
              WhatsApp
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
