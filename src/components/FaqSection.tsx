import type { FaqItem } from "@/types/faq";

type Props = {
  title?: string;
  subtitle?: string;
  items: FaqItem[];
  sectionClassName?: string;
  useAccentLeft?: boolean;
};

export default function FaqSection({
  title = "Frequently Asked Questions",
  subtitle,
  items,
  sectionClassName = "lg:py-16 py-10  bg-gray-50",
  useAccentLeft = false,
}: Props) {
  return (
    <section className={sectionClassName}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16" data-aos="fade-up">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">{title}</h2>
          {subtitle && (
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">{subtitle}</p>
          )}
        </div>
        <div className="grid md:grid-cols-2 gap-8">
          {items.map((item, idx) => (
            <div
              key={idx}
              className={
                useAccentLeft
                  ? "bg-white rounded-2xl shadow-lg p-8 hover:shadow-xl transition-all duration-300 "
                  : "bg-white rounded-2xl shadow-lg p-8 border border-gray-100"
              }
              data-aos="fade-up"
              data-aos-delay={(idx + 1) * 100}
              style={useAccentLeft ? { borderLeftColor: item.color ?? "#FF5F29" } : undefined}
            >
              <h3
                className="font-semibold text-lg mb-3"
                style={{ color: item.color ?? "#FF5F29" }}
              >
                {item.question}
              </h3>
              <p className="text-gray-700">{item.answer}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


