import { Star } from "lucide-react";

const reviews = [
  {
    name: "Rahul Sharma",
    review:
      "Excellent iPhone screen replacement service. Fast and professional.",
  },
  {
    name: "Priya Gupta",
    review: "MacBook issue solved within a few hours. Highly recommended.",
  },
  {
    name: "Amit Verma",
    review: "Affordable pricing and very knowledgeable technicians.",
  },
];

export default function Testimonials() {
  return (
    <section className="py-32">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-500">TESTIMONIALS</span>

          <h2 className="text-5xl font-bold mt-4">What Customers Say</h2>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.name}
              className="
              p-8
              rounded-3xl
              bg-zinc-900
              border
              border-white/5
              "
            >
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="currentColor"
                    className="text-orange-500"
                  />
                ))}
              </div>

              <p className="mt-5 text-zinc-400">"{review.review}"</p>

              <h4 className="mt-6 font-semibold">{review.name}</h4>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
