export default function TrustBar() {
  const stats = [
    {
      value: "5000+",
      label: "Devices Repaired",
    },
    {
      value: "98%",
      label: "Success Rate",
    },
    {
      value: "Same Day",
      label: "Repairs",
    },
    {
      value: "100%",
      label: "Customer Satisfaction",
    },
  ];

  return (
    <section className="py-20 border-y border-white/10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-4 gap-10">
          {stats.map((item) => (
            <div key={item.label} className="text-center">
              <h3 className="text-4xl font-bold text-orange-500">
                {item.value}
              </h3>

              <p className="mt-3 text-zinc-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
