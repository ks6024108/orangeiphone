import { services } from "../data/services";

export default function Services() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-500">OUR SERVICES</span>

          <h2 className="text-5xl font-bold mt-4">
            Expert Apple Repair Solutions
          </h2>

          <p className="text-zinc-400 mt-6 max-w-2xl mx-auto">
            Comprehensive repair services for iPhones, MacBooks, iPads, and
            Apple Watches.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = service.icon;

            return (
              <div
                key={service.title}
                className="
                group
                p-8
                rounded-3xl
                bg-zinc-900
                border
                border-white/5
                hover:border-orange-500/30
                transition-all
                duration-500
                hover:-translate-y-2
                "
              >
                <div
                  className="
                w-14
                h-14
                rounded-2xl
                bg-orange-500/10
                flex
                items-center
                justify-center
                "
                >
                  <Icon size={28} className="text-orange-500" />
                </div>

                <h3 className="text-2xl font-semibold mt-6">{service.title}</h3>

                <p className="text-zinc-400 mt-4">{service.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
