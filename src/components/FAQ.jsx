import { useState } from "react";
import { ChevronDown } from "lucide-react";

const faqs = [
  {
    question: "How long does screen replacement take?",
    answer: "Most screen repairs are completed the same day.",
  },
  {
    question: "Do you provide warranty?",
    answer: "Yes, warranty is available on eligible repairs.",
  },
  {
    question: "Do you repair water damaged devices?",
    answer: "Yes, we provide advanced water damage repair services.",
  },
];

export default function FAQ() {
  const [active, setActive] = useState(null);

  return (
    <section id="faq" className="py-32 bg-zinc-950">
      <div className="max-w-4xl mx-auto px-6">
        <div className="text-center mb-16">
          <span className="text-orange-500">FAQ</span>

          <h2 className="text-5xl font-bold mt-4">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="
              rounded-2xl
              bg-black
              border
              border-white/5
              "
            >
              <button
                onClick={() => setActive(active === index ? null : index)}
                className="
                w-full
                p-6
                flex
                justify-between
                items-center
                text-left
                "
              >
                {faq.question}

                <ChevronDown />
              </button>

              {active === index && (
                <div className="px-6 pb-6 text-zinc-400">{faq.answer}</div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
