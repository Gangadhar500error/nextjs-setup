"use client";

type Props = {
  title?: string;
  subtitle?: string;
  primaryLabel?: string;
  onPrimaryClick?: () => void;
  secondaryLabel?: string;
  onSecondaryClick?: () => void;
  className?: string;
};

export default function GradientCta({
  title = "Ready to get started?",
  subtitle = "Welcome to LeadsConqr, where we'll walk you through our product and showcase what you can achieve with it.",
  primaryLabel = "Start Free Trial",
  onPrimaryClick,
  secondaryLabel = "Schedule Demo",
  onSecondaryClick,
  className = "",
}: Props) {
  const handleSecondaryClick = () => {
    if (onSecondaryClick) {
      onSecondaryClick();
      return;
    }
    // Default behavior: open contact modal used elsewhere in the app
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event("open-contact-modal"));
    }
  };

  return (
    <section className={`lg:py-20 py-10 bg-linear-to-r from-[#6B21A8] to-[#FF5F29] ${className}`} data-aos="fade-up">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-white mb-6">{title}</h2>
        <p className="text-xl text-white/90 mb-8 max-w-3xl mx-auto">{subtitle}</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            type="button"
            onClick={onPrimaryClick}
            className="bg-white text-[#6B21A8] hover:bg-gray-100 px-8 py-4 rounded-lg font-semibold transition duration-300"
          >
            {primaryLabel}
          </button>
          <button
            type="button"
            onClick={handleSecondaryClick}
            className="contactFabBtn border-2 border-white text-white hover:bg-white hover:text-[#6B21A8] px-8 py-4 rounded-lg font-semibold transition duration-300"
          >
            {secondaryLabel}
          </button>
        </div>
      </div>
    </section>
  );
}


