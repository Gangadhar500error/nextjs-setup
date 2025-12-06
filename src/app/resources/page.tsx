export const metadata = {
  title: "Resources",
  description: "Guides, templates, and tutorials to help you get the most from LeadsConqr.",
  alternates: { canonical: "/resources" },
};
import FaqSection from "@/components/FaqSection";
import GradientCta from "@/components/GradientCta";
import { resourcesFaqs } from "@/content/faqs";
import { BookOpen, Video, Download, Users, Code, Headset, Search, Filter, Star } from "lucide-react";
export default function Page() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-[#F4EBE2] overflow-hidden h-[55vh]">
        <div className="absolute inset-0 bg-linear-to-r from-[#F4EBE2] via-[#F4EBE2]/90 to-[#F4EBE2]/80"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-left max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
            <h1 className="text-3xl md:text-6xl font-semibold text-gray-800 mb-6 " data-aos="fade-up">
              Discover, Learn, and Grow
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF5F29] to-[#6B21A8]">
                {' '}with Our Resource Library.
              </span>
            </h1>
            <p className="text-lg text-gray-700 max-w-2xl" data-aos="fade-up" data-aos-delay="100">
              Access a curated collection of e-books, video tutorials, templates, and more to empower your learning journey and professional growth.
            </p>
          </div>
        </div>
      </div>

      {/* Feature Grid: Resource Types */}
      <section className="lg:py-20 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Explore Our Resource Types</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">All the tools and knowledge you need to succeed, in one place.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-linear-to-r from-[#FF5F29]/10 to-[#FF5F29]/5 rounded-2xl shadow-xl p-8 flex flex-col items-center">
              <BookOpen className="text-[#FF5F29] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Knowledge Base</h3>
              <p className="text-gray-600 mb-4 text-center">Step-by-step guides, FAQs, and documentation to help you master every feature.</p>
            </div>
            <div className="bg-linear-to-r from-[#6B21A8]/10 to-[#6B21A8]/5 rounded-2xl shadow-xl p-8 flex flex-col items-center">
              <Video className="text-[#6B21A8] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Video Library</h3>
              <p className="text-gray-600 mb-4 text-center">Watch tutorials, webinars, and product walkthroughs from our experts.</p>
            </div>
            <div className="bg-linear-to-r from-[#FF5F29]/10 to-[#FF5F29]/5 rounded-2xl shadow-xl p-8 flex flex-col items-center">
              <Download className="text-[#FF5F29] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Download Center</h3>
              <p className="text-gray-600 mb-4 text-center">Get templates, checklists, and resources to boost your productivity.</p>
            </div>
            <div className="bg-linear-to-r from-[#6B21A8]/10 to-[#6B21A8]/5 rounded-2xl shadow-xl p-8 flex flex-col items-center">
              <Users className="text-[#6B21A8] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Community</h3>
              <p className="text-gray-600 mb-4 text-center">Join discussions, ask questions, and connect with other users and experts.</p>
            </div>
            <div className="bg-linear-to-r from-[#FF5F29]/10 to-[#FF5F29]/5 rounded-2xl shadow-xl p-8 flex flex-col items-center">
              <Code className="text-[#FF5F29] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">API Docs</h3>
              <p className="text-gray-600 mb-4 text-center">Integrate and extend with our detailed API documentation and code samples.</p>
            </div>
            <div className="bg-linear-to-r from-[#6B21A8]/10 to-[#6B21A8]/5 rounded-2xl shadow-xl p-8 flex flex-col items-center">
              <Headset className="text-[#6B21A8] w-10 h-10 mb-4" />
              <h3 className="text-xl font-bold mb-2">Support</h3>
              <p className="text-gray-600 mb-4 text-center">Need help? Our support team is here for you 24/7.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Resource Finder */}
      <section className="lg:py-16 py-10 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-3xl shadow-2xl p-12 flex flex-col items-center">
            <h2 className="text-3xl font-bold text-gray-900 mb-10 text-center">Find the Right Resource</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
              <div className="flex flex-col items-center bg-gray-50 rounded-2xl shadow-md p-8 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-linear-to-tr from-[#FF5F29] to-[#FFB347] mb-4">
                  <Search className="text-white w-6 h-6" />
                </div>
                <span className="font-semibold text-gray-800 text-lg mb-2">Search by Keyword</span>
                <span className="text-gray-500 text-center">Quickly locate resources using keywords</span>
              </div>
              <div className="flex flex-col items-center bg-gray-50 rounded-2xl shadow-md p-8 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-linear-to-tr from-[#6B21A8] to-[#A78BFA] mb-4">
                  <Filter className="text-white w-6 h-6" />
                </div>
                <span className="font-semibold text-gray-800 text-lg mb-2">Filter by Type</span>
                <span className="text-gray-500 text-center">E-books, Videos, Templates, Guides, and more</span>
              </div>
              <div className="flex flex-col items-center bg-gray-50 rounded-2xl shadow-md p-8 border border-gray-100 hover:shadow-lg transition-all">
                <div className="w-16 h-16 flex items-center justify-center rounded-full bg-linear-to-tr from-[#FF5F29] to-[#6B21A8] mb-4">
                  <Star className="text-white w-6 h-6" />
                </div>
                <span className="font-semibold text-gray-800 text-lg mb-2">Recommended Picks</span>
                <span className="text-gray-500 text-center">See what's trending and most useful</span>
              </div>
            </div>
            <p className="mt-10 text-gray-600 text-center text-lg">Our platform offers advanced resource discovery features to help you find exactly what you need—fast and easy.</p>
          </div>
        </div>
      </section>

      {/* Popular Resources */}
      <section className="lg:py-20 py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Popular Resources</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">Check out our most popular and recommended resources, handpicked for you.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100 group transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=400&q=80" alt="Resource 1" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#FF5F29] transition-colors">CRM Implementation Guide</h3>
              <p className="text-gray-600 mb-4 text-center">A step-by-step guide to successfully implementing CRM in your organization.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100 group transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=400&q=80" alt="Resource 2" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#6B21A8] transition-colors">Sales Automation Video Series</h3>
              <p className="text-gray-600 mb-4 text-center">Learn how to automate your sales process with our expert video tutorials.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100 group transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=400&q=80" alt="Resource 3" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#FF5F29] transition-colors">Customer Success Templates</h3>
              <p className="text-gray-600 mb-4 text-center">Download ready-to-use templates for onboarding, support, and more.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100 group transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=400&q=80" alt="Resource 4" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#6B21A8] transition-colors">API Integration Handbook</h3>
              <p className="text-gray-600 mb-4 text-center">Everything you need to know to connect your CRM with other tools.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100 group transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80" alt="Resource 5" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#FF5F29] transition-colors">Webinar: CRM Best Practices</h3>
              <p className="text-gray-600 mb-4 text-center">Watch our latest webinar on maximizing CRM value for your business.</p>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-6 flex flex-col items-center border border-gray-100 group transition-all duration-300">
              <img src="https://images.unsplash.com/photo-1515378791036-0648a3ef77b2?auto=format&fit=crop&w=400&q=80" alt="Resource 6" className="rounded-xl w-full h-40 object-cover mb-4" />
              <h3 className="text-lg font-bold mb-2 group-hover:text-[#6B21A8] transition-colors">Community Q&A Highlights</h3>
              <p className="text-gray-600 mb-4 text-center">See the top questions and answers from our user community.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Success/Testimonials */}
      <section className="lg:py-20 py-10  bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">Customer Success Stories</h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">See how our resources have helped businesses and professionals achieve more.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center border border-gray-100">
              <img src="https://randomuser.me/api/portraits/men/32.jpg" alt="Customer 1" className="w-20 h-20 rounded-full mb-4" />
              <p className="text-gray-700 mb-4 text-center">“The CRM Implementation Guide was a game changer for our team. We streamlined our workflow and improved customer satisfaction.”</p>
              <span className="font-bold text-gray-900">Amit Sharma</span>
              <span className="text-gray-500 text-sm">Sales Manager, TechCorp</span>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center border border-gray-100">
              <img src="https://randomuser.me/api/portraits/women/44.jpg" alt="Customer 2" className="w-20 h-20 rounded-full mb-4" />
              <p className="text-gray-700 mb-4 text-center">“The video tutorials made onboarding new staff so much easier. Highly recommended for any growing business.”</p>
              <span className="font-bold text-gray-900">Priya Desai</span>
              <span className="text-gray-500 text-sm">Operations Lead, FinEdge</span>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 flex flex-col items-center border border-gray-100">
              <img src="https://randomuser.me/api/portraits/men/54.jpg" alt="Customer 3" className="w-20 h-20 rounded-full mb-4" />
              <p className="text-gray-700 mb-4 text-center">“Templates and API docs helped us integrate faster and launch new features for our clients.”</p>
              <span className="font-bold text-gray-900">Rahul Verma</span>
              <span className="text-gray-500 text-sm">Product Owner, Marketify</span>
            </div>
          </div>
        </div>
      </section>
       {/* CTA Section */}
       <GradientCta
        title="Ready to get started?"
        subtitle="Welcome to LeadsConqr, where we'll walk you through our product and showcase what you can achieve with it."
        primaryLabel="Start Free Trial"
        secondaryLabel="Schedule Demo"
      />
      <FaqSection subtitle="Resources FAQs" items={resourcesFaqs} />
    </>
  );
}


