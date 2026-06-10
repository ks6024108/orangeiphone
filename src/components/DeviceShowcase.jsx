export default function DeviceShowcase() {
  const devices = ["iPhone", "MacBook", "iPad", "Apple Watch"];

  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-500">DEVICES WE REPAIR</span>

          <h2 className="text-5xl font-bold mt-4">
            Supporting Every Apple Device
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {devices.map((device) => (
            <div
              key={device}
              className="
              h-80
              rounded-4xl
              bg-zinc-900
              border
              border-white/5
              flex
              items-center
              justify-center
              text-4xl
              font-bold
              hover:border-orange-500/30
              transition
              "
            >
              {device}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
