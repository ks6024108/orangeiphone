import { Star } from "lucide-react";

const reviews = [
  {
    name: "MK Shrakar",
    review:
      "I suddenly started getting restart problem in two minutes on iphone 15 pro. I want to apple authorized service center. He told me the cost was very high. Then I looked for orange mobile on line on google; it had very good review. Then I want to orange mobile where they repaired it just one hours and at a very low price. I am very happy thanks orange iphone repairs. !!!!!",
  },
  {
    name: "Sumit Jhawar",
    review:
      "My iphone 16 pro had an overheating problem when it was on charging. I was very worried, then I went to a shop somewhere in jaipur. I was not satisfied with the conversation there. I then went to orange mobile the unlocked my iphone in front of me and gave me the proper solution. I would say this anyone in jaipur needing an iphone apple repair shold definitely visit orange mobile. Thanks Dinesh sir!!!",
  },
  {
    name: "Khushbu Verma",
    review:
      "The battery in my apple macbook pro went bad. Then I got the battery changed from Orange iphone repair. It's been over six months now. The battery has been replaced and is giving very good backup. And today My iphone 14 pro suddenly had the display turn green. Then Dinesh sir repaired the same display and gave it to me at very low price. I want to thanks Orange iphone repair.!!!",
  },
];

export default function Testimonials() {
  return (
    <section id="reviews" className="py-32">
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
