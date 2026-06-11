import {
  ShieldCheck,
  Clock3,
  Wrench,
  BadgeCheck,
  Cpu,
  Wallet,
} from "lucide-react";

const features = [
  {
    icon: ShieldCheck,
    title: "Repair Warranty",
  },
  {
    icon: Clock3,
    title: "Same Day Service",
  },
  {
    icon: Wrench,
    title: "Expert Technicians",
  },
  {
    icon: BadgeCheck,
    title: "Quality Parts",
  },
  {
    icon: Cpu,
    title: "Advanced Diagnostics",
  },
  {
    icon: Wallet,
    title: "Affordable Pricing",
  },
];

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="py-32 bg-zinc-950">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-500">WHY CHOOSE US</span>

          <h2 className="text-5xl font-bold mt-4">Trusted By Apple Users</h2>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="
                p-8
                rounded-3xl
                bg-black
                border
                border-white/5
                "
              >
                <Icon className="text-orange-500" size={36} />

                <h3 className="mt-5 text-xl font-semibold">{item.title}</h3>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
