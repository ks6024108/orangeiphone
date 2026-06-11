import { serviceCategories } from "../data/services";

export default function Services() {
  return (
    <section id="services" className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-20">
          <span className="text-orange-500">OUR SERVICES</span>

          <h2 className="text-5xl font-bold mt-4">
            Expert Apple Repair Solutions
          </h2>

          <p className="text-zinc-400 mt-6 max-w-2xl mx-auto">
            Professional repair services for all Apple devices with experienced
            technicians and premium-quality parts.
          </p>
        </div>

        {serviceCategories.map((category) => (
          <div key={category.title} className="mb-20">
            <h3 className="text-3xl font-bold mb-8">{category.title}</h3>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.services.map((service) => {
                const Icon = service.icon;

                return (
                  <div
                    key={service.title}
                    className="
                    group
                    p-6
                    rounded-3xl
                    bg-zinc-900
                    border
                    border-white/5
                    hover:border-orange-500/30
                    hover:-translate-y-2
                    transition-all
                    duration-500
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

                    <h4 className="text-xl font-semibold mt-5">
                      {service.title}
                    </h4>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
