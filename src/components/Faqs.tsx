export default function Faqs() {
  return (
    <section className="bg-white text-gray-900 lg:py-20 py-10 px-6" id="faqs">
      <div className="max-w-6xl mx-auto text-center mb-12">
        <h2 className="text-2xl sm:text-5xl font-extrabold mb-4 text-[#ff5722]">Frequently Asked Questions</h2>
        <p className="text-base text-gray-600">Answers to your common questions about CRM and admission management systems.</p>
      </div>

      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
        <details className="group border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300">
          <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-lg font-medium group-open:bg-[#ff5722]/10 group-open:text-[#ff5722] transition">
            What is a CRM Software?
            <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="px-6 pb-4 text-base text-gray-700 leading-relaxed">
            CRM software helps businesses manage and track customer interactions and data across the lifecycle. It centralizes data, tracks sales, automates marketing, and enhances support across teams.
          </div>
        </details>

        <details className="group border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300">
          <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-lg font-medium group-open:bg-[#ff5722]/10 group-open:text-[#ff5722] transition">
            What are the benefits of CRM software?
            <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="px-6 pb-4 text-base text-gray-700 leading-relaxed space-y-2">
            <p><strong>1. Improved Relationships:</strong> Personalize communication using customer data.</p>
            <p><strong>2. Better Support:</strong> Access past interactions for efficient service.</p>
            <p><strong>3. Faster Sales:</strong> Automate leads, opportunities, and forecasts.</p>
          </div>
        </details>

        <details className="group border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300">
          <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-lg font-medium group-open:bg-[#ff5722]/10 group-open:text-[#ff5722] transition">
            What is an admission management system?
            <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="px-6 pb-4 text-base text-gray-700 leading-relaxed">
            It’s a platform that streamlines the student enrollment process — from inquiry and eligibility to document submission and fee payments — all online.
          </div>
        </details>

        <details className="group border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300">
          <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-lg font-medium group-open:bg-[#ff5722]/10 group-open:text-[#ff5722] transition">
            Why do you need an online admission system?
            <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="px-6 pb-4 text-base text-gray-700 leading-relaxed space-y-2">
            <p>- Low inquiry-to-admission ratio</p>
            <p>- No real-time tracking or lead management</p>
            <p>- Manual data handling via spreadsheets</p>
            <p>An online system automates and secures every step of the admission journey.</p>
          </div>
        </details>

        <details className="group border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300">
          <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-lg font-medium group-open:bg-[#ff5722]/10 group-open:text-[#ff5722] transition">
            How secure is the data in the CRM?
            <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
          </summary>
          <div className="px-6 pb-4 text-base text-gray-700 leading-relaxed">
            Highly secure. All sensitive data is encrypted and protected with strict access controls and compliance with industry standards.
          </div>
        </details>

        <details className="group border border-gray-200 rounded-xl shadow-sm overflow-hidden transition-all duration-300">
          <summary className="flex items-center justify-between cursor-pointer px-6 py-4 text-lg font-medium group-open:bg-[#ff5722]/10 group-open:text-[#ff5722] transition">
            Makes student admissions easy and organized.
            <svg className="w-5 h-5 text-gray-500 group-open:rotate-180 transition-transform duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path d="M19 9l-7 7-7-7" />
            </svg>
            </summary>
          <div className="px-6 pb-4 text-base text-gray-700 leading-relaxed space-y-2">
            <p><strong>Automation:</strong> Simplifies document and application handling.</p>
            <p><strong>Better Communication:</strong> Keeps applicants updated.</p>
            <p><strong>User-Friendly:</strong> Enhances student experience with portals.</p>
            <p><strong>Centralized Data:</strong> Easy access and insights for decision-making.</p>
          </div>
          </details>
      </div>
    </section>
  );
}


