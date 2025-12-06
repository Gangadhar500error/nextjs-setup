export const metadata = {
  title: "LeadsConqr Blog",
  description: "News, guides, and insights on admissions and education CRM.",
  alternates: { canonical: "/blog" },
};
import { Calendar, User2 } from "lucide-react";
export default function Page() {
  return (
    <>
      {/* Hero Section (CRM/Blog Themed) */}
      <div className="relative bg-[#F4EBE2] overflow-hidden h-[55vh]">
        <div className="absolute inset-0 bg-linear-to-r from-[#F4EBE2] via-[#F4EBE2]/90 to-[#F4EBE2]/80"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-left max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
            <h1 className="text-3xl md:text-6xl font-bold text-gray-800 mb-6 " data-aos="fade-up">
              Stay Ahead with CRM Insights
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF5F29] to-[#6B21A8]">
                {' '}Latest from Our Blog
              </span>
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl" data-aos="fade-up" data-aos-delay="100">
              Explore expert articles, tips, and real-world stories to help you get the most out of your CRM journey.
            </p>
          </div>
        </div>
      </div>

      {/* CRM Blog Section */}
      <section className="lg:py-20 py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Latest from Our CRM Blog</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Insights, strategies, and stories to help you grow with CRM.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Blog Card 1 */}
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100">
              <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80" alt="CRM Blog 1" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 text-[#FF5F29]">5 CRM Trends to Watch in 2024</h3>
              <p className="text-gray-600 mb-4 text-center">Discover the latest trends shaping the future of customer relationship management and how you can leverage them for your business.</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1"><User2 className="w-4 h-4" /> Priya Desai</span>
                <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4" /> May 2025</span>
              </div>
            </div>
            {/* Blog Card 2 */}
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100">
              <img src="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80" alt="CRM Blog 2" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 text-[#6B21A8]">How to Boost Sales with CRM Automation</h3>
              <p className="text-gray-600 mb-4 text-center">Learn actionable strategies to automate your sales process, save time, and close more deals using CRM tools.</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1"><User2 className="w-4 h-4" /> Amit Sharma</span>
                <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4" /> April 2025</span>
              </div>
            </div>
            {/* Blog Card 3 */}
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100">
              <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80" alt="CRM Blog 3" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 text-[#FF5F29]">Customer Success Stories: Real Results</h3>
              <p className="text-gray-600 mb-4 text-center">Read how businesses like yours have transformed their customer relationships and grown with CRM solutions.</p>
              <div className="flex items-center gap-4 text-sm text-gray-500">
                <span className="inline-flex items-center gap-1"><User2 className="w-4 h-4" /> Rahul Verma</span>
                <span className="inline-flex items-center gap-1"><Calendar className="w-4 h-4" /> October 2025</span>
              </div>
            </div>
          </div>
        </div>
    </section>
    </>
  );
}


