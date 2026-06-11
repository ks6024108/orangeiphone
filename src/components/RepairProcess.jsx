import { Search, ClipboardCheck, Wrench, ShieldCheck } from "lucide-react";

const steps = [
  {
    icon: Search,
    title: "Device Inspection",
    desc: "Complete diagnostic check of your Apple device.",
  },
  {
    icon: ClipboardCheck,
    title: "Issue Analysis",
    desc: "Identify the exact problem and repair solution.",
  },
  {
    icon: Wrench,
    title: "Professional Repair",
    desc: "Repair performed using quality components.",
  },
  {
    icon: ShieldCheck,
    title: "Quality Testing",
    desc: "Final testing before device handover.",
  },
];

export default function RepairProcess() {
  return (
    <section id="process" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-orange-500">REPAIR PROCESS</span>

          <h2 className="text-5xl font-bold mt-4">
            Simple & Transparent Process
          </h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon;

            return (
              <div key={step.title} className="relative">
                <div className="p-8 rounded-3xl bg-black border border-white/5">
                  <div className="w-14 h-14 rounded-2xl bg-orange-500/10 flex items-center justify-center">
                    <Icon className="text-orange-500" size={28} />
                  </div>

                  <div className="mt-6 text-orange-500 font-bold">
                    0{index + 1}
                  </div>

                  <h3 className="mt-3 text-xl font-semibold">{step.title}</h3>

                  <p className="mt-3 text-zinc-400">{step.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
