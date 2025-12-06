export const metadata = {
  title: "Admissions CRM",
  description: "Admissions workflows, tracking, and automation with LeadsConqr Education CRM.",
  alternates: { canonical: "/admissions" },
};
import GradientCta from "@/components/GradientCta";
import { Check, Cloud, LineChart, Smartphone, Shield, Cog, Users } from "lucide-react";
import FaqSection from "@/components/FaqSection";
import { admissionsFaqs } from "@/content/faqs";
export default function Page() {
  return (
    <>
      {/* Hero Section with Background Color */}
      <div className="relative bg-[#F4EBE2] overflow-hidden h-[55vh]">
        <div className="absolute inset-0 bg-linear-to-r from-[#F4EBE2] via-[#F4EBE2]/90 to-[#F4EBE2]/80"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-left max-w-7xl  px-4 sm:px-6 lg:px-8 pt-10">
            <h1 className="text-3xl md:text-6xl font-semibold text-gray-800 mb-6 " data-aos="fade-up">
              Streamline, engage, and convert{' '}
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF5F29] to-[#6B21A8]">
                {' '}potential students centrally.
              </span>
            </h1>
          </div>
        </div>
      </div>

      {/* Feature Section 1: Left Image, Right Text */}
      <div className="lg:py-20 py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1" id="aosTarget" data-aos="fade-up">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2071&q=80" 
                   alt="Student Management" 
                   className="rounded-2xl shadow-2xl" />
            </div>
            <div className="order-1 lg:order-2" data-aos="fade-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Centralized Student Management
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Manage all student data, applications, and communications from a single, powerful platform. 
                Our system provides real-time insights and automated workflows to streamline your admission process.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <div className="w-6 h-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700">Automated application processing</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700">Real-time communication tracking</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700">Advanced analytics and reporting</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 2: Left Text, Right Image */}
      <div className="lg:py-20 py-10  bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div id="aosTarget" data-aos="fade-up">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Smart Communication Hub
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Engage with prospective students through multiple channels with intelligent automation. 
                Our communication hub ensures no lead falls through the cracks while maintaining a personal touch.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <div className="w-6 h-6 bg-[#6B21A8] rounded-full flex items-center justify-center mr-4">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700">Multi-channel messaging (email, SMS, WhatsApp)</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 bg-[#6B21A8] rounded-full flex items-center justify-center mr-4">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700">Personalized follow-up sequences</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 bg-[#6B21A8] rounded-full flex items-center justify-center mr-4">
                    <Check className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-gray-700">Lead scoring and qualification</span>
                </li>
              </ul>
            </div>
            <div data-aos="fade-up">
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2070&q=80" 
                   alt="Communication Hub" 
                   className="rounded-2xl shadow-2xl" />
            </div>
          </div>
        </div>
      </div>

      {/* Characteristics Section */}
      <div className="lg:py-20 py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Characteristics of Web-Based Admission Management
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Discover the key features that make our admission management system the preferred choice for educational institutions worldwide.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-[#FF5F29] group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
              <div className="w-14 h-14 bg-linear-to-r from-[#FF5F29] to-[#e14d1b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Cloud className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Cloud-Based Access</h3>
              <p className="text-gray-600 leading-relaxed">Access your admission data from anywhere, anytime. Secure cloud infrastructure ensures your data is always protected and accessible.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-[#6B21A8] group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
              <div className="w-14 h-14 bg-linear-to-r from-[#6B21A8] to-[#581c87] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <LineChart className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Real-Time Analytics</h3>
              <p className="text-gray-600 leading-relaxed">Get instant insights into your admission funnel with comprehensive dashboards and detailed reporting tools.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-[#FF5F29] group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
              <div className="w-14 h-14 bg-linear-to-r from-[#FF5F29] to-[#e14d1b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Smartphone className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Mobile Responsive</h3>
              <p className="text-gray-600 leading-relaxed">Complete mobile compatibility ensures students can apply and track their status from any device seamlessly.</p>
            </div>

            {/* Card 4 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-[#6B21A8] group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="400">
              <div className="w-14 h-14 bg-linear-to-r from-[#6B21A8] to-[#581c87] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Secure & Compliant</h3>
              <p className="text-gray-600 leading-relaxed">Enterprise-grade security with GDPR compliance ensures student data protection and regulatory adherence.</p>
            </div>

            {/* Card 5 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-[#FF5F29] group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="500">
              <div className="w-14 h-14 bg-linear-to-r from-[#FF5F29] to-[#e14d1b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Cog className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Automated Workflows</h3>
              <p className="text-gray-600 leading-relaxed">Streamline your admission process with intelligent automation that reduces manual work and improves efficiency.</p>
            </div>

            {/* Card 6 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-500 p-8 border border-gray-100 hover:border-[#6B21A8] group transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="600">
              <div className="w-14 h-14 bg-linear-to-r from-[#6B21A8] to-[#581c87] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Users className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Multi-User Support</h3>
              <p className="text-gray-600 leading-relaxed">Collaborate effectively with role-based access control and team management features for your admission staff.</p>
            </div>
          </div>
        </div>
      </div>
      {/* CTA Section */}
      <GradientCta
        title="Ready to get started?"
        subtitle="Welcome to LeadsConqr, where we'll walk you through our product and showcase what you can achieve with it."
        primaryLabel="Start Free Trial"
        secondaryLabel="Schedule Demo"
      />
      {/* Admissions FAQs */}
      <FaqSection
        subtitle="Everything you need to know about our admission management system"
        useAccentLeft
        items={admissionsFaqs}
      />
    </>
  );
}


