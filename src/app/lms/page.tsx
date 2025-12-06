export const metadata = {
  title: "LMS – Learning Management",
  description: "Learning management features integrated within LeadsConqr Education Suite.",
  alternates: { canonical: "/lms" },
};
import GradientCta from "@/components/GradientCta";
import FaqSection from "@/components/FaqSection";
import { lmsFaqs } from "@/content/faqs";
import { Laptop, BarChart3, Smartphone, Gamepad2, MessageSquare, Lock } from "lucide-react";
export default function Page() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-[#F4EBE2] overflow-hidden h-[55vh]">
        <div className="absolute inset-0 bg-linear-to-r from-[#F4EBE2] via-[#F4EBE2]/90 to-[#F4EBE2]/80"></div>
        <div className="relative h-full flex items-center justify-center">
          <div className="text-left max-w-7xl px-4 sm:px-6 lg:px-8 pt-10">
            <h1
              className="text-3xl md:text-6xl font-semibold text-gray-800 mb-2 "
              data-aos="fade-up"
            >
              Experiment, Observe And Conclude –
              <span className="text-transparent bg-clip-text bg-linear-to-r from-[#FF5F29] to-[#6B21A8]">
                {' '}The Right Way Of Learning.
              </span>
            </h1>
            <p
              className="text-lg text-gray-700 max-w-2xl"
              data-aos="fade-up"
              data-aos-delay="100"
            >
              Making your child's learning a memorable journey with best teaching solutions
            </p>
          </div>
        </div>
      </div>

      

      {/* Feature Section 1: Left Image, Right Text */}
      <div className="lg:py-20 py-10 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1" data-aos="fade-right">
              <img
                src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=800&q=80"
                alt="Course Management"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2" data-aos="fade-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Why do educational organizations need LMS?
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Educational organizations, whether schools, colleges, or training institutions, require efficient systems to manage their learning processes. A Learning Management System (LMS) serves as a crucial tool in this regard, facilitating various aspects of teaching and learning in a digital environment.
              </p>
              <ul className="space-y-4">
                <li className="flex items-start">
                  <div className="w-6 h-6 min-w-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4 mt-1">
                    {/* Check icon */}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-3.5 h-3.5 text-white"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700">
                    LMS platforms offer a centralized hub for educators to organize, deliver, and track educational content and activities.
                  </span>
                </li>
                <li className="flex items-start">
                  <div className="w-6 h-6 min-w-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4 mt-1">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                      className="w-3.5 h-3.5 text-white"
                      aria-hidden="true"
                    >
                      <path
                        fillRule="evenodd"
                        d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                  <span className="text-gray-700">
                    They streamline administrative tasks, improve communication between instructors and learners, and provide valuable insights into student progress.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 2: Right Image, Left Text */}
      <div className="lg:py-20 py-10  bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-1" data-aos="fade-right">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Live Classes
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                LMS platforms often support live virtual classrooms, enabling educators to conduct real-time interactive sessions with students regardless of their physical location. This feature maintains active participation, facilitates immediate feedback, and promotes dynamic engagement in learning.
              </p>
              <ul className="space-y-4">
                <li className="flex items-center">
                  <div className="w-6 h-6 min-w-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-white" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Active participation</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 min-w-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-white" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Facilitates immediate feedback</span>
                </li>
                <li className="flex items-center">
                  <div className="w-6 h-6 min-w-6 bg-[#FF5F29] rounded-full flex items-center justify-center mr-4">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-3.5 h-3.5 text-white" aria-hidden="true">
                      <path fillRule="evenodd" d="M16.704 5.29a1 1 0 010 1.414l-7.25 7.25a1 1 0 01-1.414 0l-3.25-3.25a1 1 0 111.414-1.414l2.543 2.543 6.543-6.543a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                  </div>
                  <span className="text-gray-700">Promotes dynamic engagement in learning</span>
                </li>
              </ul>
            </div>
            <div className="order-2" data-aos="fade-left">
              <img
                src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=800&q=80"
                alt="Progress Tracking"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 3: Left Image, Right Text */}
      <div className="lg:py-20 py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1" data-aos="fade-right">
              <img
                src="https://images.unsplash.com/photo-1503676382389-4809596d5290?auto=format&fit=crop&w=800&q=80"
                alt="Interactive Learning"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2" data-aos="fade-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Interactive Animations
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Incorporating interactive multimedia elements such as animations enhances the effectiveness of educational content. LMS platforms enable educators to integrate engaging visuals and simulations into their lessons, making learning more interactive, immersive, and enjoyable for students.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 4: Right Image, Left Text */}
      <div className="lg:py-20 py-10  bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-1" data-aos="fade-right">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Learning Content
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                LMS platforms serve as a bank for a wide range of learning materials, including text-based resources, multimedia presentations, videos, and documents. Educators can organize and deliver relevant content to students according to their learning objectives, ensuring accessibility and flexibility in learning materials.
              </p>
            </div>
            <div className="order-2" data-aos="fade-left">
              <img
                src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
                alt="Mobile Learning"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 5: Left Image, Right Text */}
      <div className="lg:py-20 py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-2 lg:order-1" data-aos="fade-right">
              <img
                src="https://images.unsplash.com/photo-1465101046530-73398c7f28ca?auto=format&fit=crop&w=800&q=80"
                alt="Secure & Compliant"
                className="rounded-2xl shadow-2xl"
              />
            </div>
            <div className="order-1 lg:order-2" data-aos="fade-left">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Practice Tests
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                LMS platforms often feature built-in assessment tools that allow educators to create and administer practice tests and quizzes. These assessments help evaluate student comprehension, identify areas for improvement, and provide personalized feedback to support individual learning needs.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Section 6: Right Image, Left Text */}
      <div className="lg:py-20 py-10  bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="order-1" data-aos="fade-right">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                Virtual Assistant
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                Advanced LMS platforms include virtual assistant functionalities, offering personalized support and guidance to both educators and learners. Virtual assistants can assist with course navigation, provide instant responses to queries, and offer recommendations based on individual learning preferences and performance data.
              </p>
            </div>
            <div className="order-2" data-aos="fade-left">
              <img
                src="https://images.unsplash.com/photo-1519125323398-675f0ddb6308?auto=format&fit=crop&w=800&q=80"
                alt="Mobile Learning"
                className="rounded-2xl shadow-2xl"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Benefits Grid Section */}
      <div className="lg:py-20 py-10  bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              Elevate enrolments with comprehensive automation
            </h2>
            <p className="text-lg text-gray-600 max-w-3xl mx-auto">
              Automate engagement for your prospects across channels to ensure multiple touchpoints that lead to faster and increased conversions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 ease-out p-8 border border-gray-100 hover:border-[#FF5F29] group transform " data-aos="fade-up" data-aos-delay="100">
              <div className="w-14 h-14 bg-linear-to-r from-[#FF5F29] to-[#e14d1b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ease-out shadow-lg">
                <Laptop className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Centralized Content</h3>
              <p className="text-gray-600 leading-relaxed">All your learning materials, resources, and assignments in one place for easy access and management.</p>
            </div>
            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 ease-out p-8 border border-gray-100 hover:border-[#6B21A8] group " data-aos="fade-up" data-aos-delay="200">
              <div className="w-14 h-14 bg-linear-to-r from-[#6B21A8] to-[#581c87] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ease-out shadow-lg">
                <BarChart3 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Real-Time Analytics</h3>
              <p className="text-gray-600 leading-relaxed">Track student engagement, course completion, and performance with powerful analytics tools.</p>
            </div>
            {/* Card 3 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 ease-out p-8 border border-gray-100 hover:border-[#FF5F29] group " data-aos="fade-up" data-aos-delay="300">
              <div className="w-14 h-14 bg-linear-to-r from-[#FF5F29] to-[#e14d1b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ease-out shadow-lg">
                <Smartphone className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Mobile Learning</h3>
              <p className="text-gray-600 leading-relaxed">Access courses and assignments from any device, anywhere, anytime with a fully responsive design.</p>
            </div>
            {/* Card 4 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 ease-out p-8 border border-gray-100 hover:border-[#6B21A8] group " data-aos="fade-up" data-aos-delay="400">
              <div className="w-14 h-14 bg-linear-to-r from-[#6B21A8] to-[#581c87] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ease-out shadow-lg">
                <Gamepad2 className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Gamification</h3>
              <p className="text-gray-600 leading-relaxed">Motivate learners with badges, leaderboards, and rewards for course achievements.</p>
            </div>
            {/* Card 5 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 ease-out p-8 border border-gray-100 hover:border-[#FF5F29] group " data-aos="fade-up" data-aos-delay="500">
              <div className="w-14 h-14 bg-linear-to-r from-[#FF5F29] to-[#e14d1b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ease-out shadow-lg">
                <MessageSquare className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Interactive Learning</h3>
              <p className="text-gray-600 leading-relaxed">Foster collaboration with discussion forums, live chat, and group projects.</p>
            </div>
            {/* Card 6 */}
            <div className="bg-white rounded-2xl shadow-xl hover:shadow-2xl transition-all duration-700 ease-out p-8 border border-gray-100 hover:border-[#6B21A8] group " data-aos="fade-up" data-aos-delay="600">
              <div className="w-14 h-14 bg-linear-to-r from-[#6B21A8] to-[#581c87] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500 ease-out shadow-lg">
                <Lock className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Secure & Compliant</h3>
              <p className="text-gray-600 leading-relaxed">Enterprise-grade security and privacy controls to protect your data and meet compliance standards.</p>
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
      {/* LMS FAQs */}
      <FaqSection
        subtitle="Answers to common questions about our Learning Management System."
        items={lmsFaqs}
      />
    </>
  );
}


