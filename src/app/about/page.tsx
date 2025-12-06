export const metadata = {
  title: "About LeadsConqr",
  description: "Learn about LeadsConqr and our mission to modernize student admissions with an Education CRM.",
  alternates: { canonical: "/about" },
};
import FaqSection from "@/components/FaqSection";
import { aboutFaqs } from "@/content/faqs";
import { Target, Eye, CheckCircle, Star, Heart, Rocket, Handshake, Lightbulb, Shield, Users as UsersIcon } from "lucide-react";
import StatsCounters from "@/components/StatsCounters";
export default function Page() {
  return (
    <>
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-[#F4EBE2] via-[#fbeee6] to-[#f7d9c4] overflow-hidden min-h-[60vh] flex items-center">
        <div className="absolute inset-0 bg-linear-to-r from-[#F4EBE2] via-[#F4EBE2]/90 to-[#F4EBE2]/80"></div>
        <div className="absolute top-10 left-10 w-32 h-32 bg-[#FF5F29]/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute bottom-10 right-20 w-24 h-24 bg-[#6B21A8]/10 rounded-full blur-2xl animate-bounce"></div>
        <div className="relative h-full flex items-center justify-center w-full">
          <div className="max-w-4xl px-4 sm:px-6 lg:px-8 pt-10 text-center mx-auto z-10">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 leading-tight tracking-tight drop-shadow-lg" data-aos="fade-up">
              Who We Are
            </h1>
            <p className="text-lg md:text-2xl text-gray-700 mb-8 font-medium max-w-2xl mx-auto" data-aos="fade-up" data-aos-delay="200">
              At <span className="font-bold text-[#FF5F29]">LeadsConqr</span>, we empower educational institutions to transform admissions and student engagement through innovative technology, a passion for progress, and a commitment to your success.
            </p>
            <div className="flex flex-wrap gap-4 justify-center" data-aos="fade-up" data-aos-delay="400">
              <a href="#core-values" className="bg-[#FF5F29] text-white hover:bg-[#FF5F29] px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-lg">Our Core Values</a>
              <a href="#leadership" className="border-2 border-[#6B21A8] text-[#6B21A8] hover:bg-[#6B21A8] hover:text-white px-8 py-3 rounded-lg font-semibold transition duration-300 shadow-lg">Meet Leadership</a>
            </div>
          </div>
        </div>
      </div>

      {/* Company Story Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div data-aos="fade-right">
              <img src="https://images.unsplash.com/photo-1551434678-e076c223a692?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80" alt="Our Journey" className="rounded-2xl shadow-2xl" />
            </div>
            <div data-aos="fade-left">
              <h3 className="text-3xl font-bold text-[#6B21A8] mb-6">A Journey of Innovation</h3>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Founded with a vision to bridge the gap between technology and education, LeadsConqr emerged from the recognition that educational institutions needed better tools to manage their admission processes efficiently. Our journey began with a simple yet powerful idea: to create a platform that would revolutionize how educational institutions connect with and manage their prospective students.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                What started as a simple solution has evolved into a comprehensive platform that serves thousands of educational institutions worldwide, helping them streamline operations and enhance student engagement. We've grown from a small startup to a trusted partner for educational institutions across the globe, continuously innovating and adapting to meet the ever-changing needs of the education sector.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Our commitment to excellence and customer satisfaction has been the cornerstone of our success. We believe that every educational institution deserves access to world-class technology that can help them achieve their goals and provide the best possible experience for their students. This belief drives everything we do, from product development to customer support.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                Today, LeadsConqr stands as a testament to what can be achieved when passion meets innovation. We continue to push the boundaries of what's possible in educational technology, always with the goal of making education more accessible, efficient, and impactful for institutions and students alike.
              </p>
            </div>
          </div>
        </div>
      </section>

      
      {/* Mission & Vision Section */}
      <section className="py-20 bg-linear-to-r from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Our Mission & Vision
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              The driving forces behind everything we do at LeadsConqr
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            {/* Mission */}
            <div className="bg-linear-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition duration-500 transform hover:-translate-y-3 border-[#6B21A8]" data-aos="fade-up" data-aos-delay="100">
              <div className="w-20 h-20 bg-linear-to-br from-[#6B21A8] to-[#7C3AED] rounded-3xl flex items-center justify-center mb-8 shadow-lg">
                <Target className="text-white w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Mission</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To empower educational institutions with cutting-edge technology solutions that streamline admission processes, enhance student engagement, and drive institutional success through innovation and excellence.
              </p>
              <div className="bg-[#6B21A8]/10 rounded-2xl p-6">
                <h4 className="font-semibold text-[#6B21A8] mb-3">What We Strive For:</h4>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-center">
                    <CheckCircle className="text-[#6B21A8] w-5 h-5 mr-3" />
                    Seamless admission management
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-[#6B21A8] w-5 h-5 mr-3" />
                    Enhanced student engagement
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="text-[#6B21A8] w-5 h-5 mr-3" />
                    Data-driven decision making
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Vision */}
            <div className="bg-linear-to-br from-white to-gray-50 rounded-3xl shadow-2xl p-10 hover:shadow-3xl transition duration-500 transform hover:-translate-y-3 border-[#FF5F29]" data-aos="fade-up" data-aos-delay="200">
              <div className="w-20 h-20 bg-linear-to-br from-[#FF5F29] to-[#e14d1b] rounded-3xl flex items-center justify-center mb-8 shadow-lg">
                <Eye className="text-white w-10 h-10" />
              </div>
              <h3 className="text-3xl font-bold text-gray-900 mb-6">Our Vision</h3>
              <p className="text-lg text-gray-600 leading-relaxed mb-6">
                To become the global leader in educational technology, creating a world where every educational institution has access to the tools they need to provide exceptional learning experiences and achieve their goals.
              </p>
              <div className="bg-[#FF5F29]/10 rounded-2xl p-6">
                <h4 className="font-semibold text-[#FF5F29] mb-3">Our Future Goals:</h4>
                <ul className="text-gray-700 space-y-2">
                  <li className="flex items-center">
                    <Star className="text-[#FF5F29] w-5 h-5 mr-3" />
                    Global technology leadership
                  </li>
                  <li className="flex items-center">
                    <Star className="text-[#FF5F29] w-5 h-5 mr-3" />
                    Universal access to quality tools
                  </li>
                  <li className="flex items-center">
                    <Star className="text-[#FF5F29] w-5 h-5 mr-3" />
                    Exceptional learning experiences
                  </li>
                </ul>
              </div>
            </div>
          </div>
          
          {/* Additional Info Section */}
          <div className="mt-16 bg-linear-to-r from-[#6B21A8] to-[#FF5F29] rounded-3xl p-10 text-white" data-aos="fade-up" data-aos-delay="300">
            <div className="text-center">
              <h3 className="text-3xl font-bold mb-6">Why We Do What We Do</h3>
              <p className="text-xl text-white/90 mb-8 max-w-4xl mx-auto">
                Education is the foundation of progress. We believe that by empowering educational institutions with the right tools, we can help shape a brighter future for students worldwide. Our commitment to innovation, excellence, and customer success drives every decision we make.
              </p>
              <div className="grid md:grid-cols-3 gap-8 mt-10">
                <div className="text-center" data-aos="fade-up" data-aos-delay="400">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Heart className="text-white w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2">Passion for Education</h4>
                  <p className="text-white/80">We're driven by a deep passion for improving education through technology.</p>
                </div>
                <div className="text-center" data-aos="fade-up" data-aos-delay="500">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Rocket className="text-white w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2">Innovation First</h4>
                  <p className="text-white/80">We constantly push boundaries to create better solutions for our clients.</p>
                </div>
                <div className="text-center" data-aos="fade-up" data-aos-delay="600">
                  <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Handshake className="text-white w-7 h-7" />
                  </div>
                  <h4 className="text-xl font-semibold mb-2">Partnership Approach</h4>
                  <p className="text-white/80">We work as partners with our clients to achieve shared success.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section id="core-values" className="py-20 bg-linear-to-br from-[#f7d9c4] via-[#fbeee6] to-[#F4EBE2]">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-6 tracking-tight">
              Our Core Values
            </h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">
              The principles that guide everything we do at LeadsConqr
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="group bg-white rounded-3xl shadow-2xl p-8 border-t-8 border-[#6B21A8] hover:border-[#FF5F29] transition-all duration-300" data-aos="fade-up" data-aos-delay="100">
              <div className="w-16 h-16 bg-linear-to-br from-[#6B21A8] to-[#FF5F29] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Lightbulb className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Innovation</h3>
              <p className="text-gray-600">We constantly push boundaries to create better solutions for education.</p>
            </div>
            <div className="group bg-white rounded-3xl shadow-2xl p-8 border-t-8 border-[#FF5F29] hover:border-[#6B21A8] transition-all duration-300" data-aos="fade-up" data-aos-delay="200">
              <div className="w-16 h-16 bg-linear-to-br from-[#FF5F29] to-[#e14d1b] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Star className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Excellence</h3>
              <p className="text-gray-600">We deliver the highest quality products and services to our clients.</p>
            </div>
            <div className="group bg-white rounded-3xl shadow-2xl p-8 border-t-8 border-[#6B21A8] hover:border-[#FF5F29] transition-all duration-300" data-aos="fade-up" data-aos-delay="300">
              <div className="w-16 h-16 bg-linear-to-br from-[#6B21A8] to-[#7C3AED] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <Shield className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#6B21A8] transition-colors">Integrity</h3>
              <p className="text-gray-600">We operate with honesty, transparency, and ethical business practices.</p>
            </div>
            <div className="group bg-white rounded-3xl shadow-2xl p-8 border-t-8 border-[#FF5F29] hover:border-[#6B21A8] transition-all duration-300" data-aos="fade-up" data-aos-delay="400">
              <div className="w-16 h-16 bg-linear-to-br from-[#FF5F29] to-[#6B21A8] rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg">
                <UsersIcon className="text-white w-8 h-8" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4 group-hover:text-[#FF5F29] transition-colors">Collaboration</h3>
              <p className="text-gray-600">We work together with clients and partners to achieve shared success.</p>
            </div>
          </div>
        </div>
      </section>
      {/* Statistics Section */}
      <section className="py-20 bg-linear-to-r from-[#6B21A8] to-[#FF5F29] text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Our Impact in Numbers</h2>
            <p className="text-xl text-white/90">The results speak for themselves</p>
          </div>
          <StatsCounters
            className=""
            stats={[
              { target: 100, label: "Educational Institutions", suffix: "+" },
              { target: 1000, label: "Students Enrolled", suffix: "+" },
              { target: 98, label: "Client Satisfaction %" },
              { target: 24, label: "Hours Support" },
            ]}
          />
        </div>
      </section>

      {/* Leadership Section */}
      <section id="leadership" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-semibold text-gray-900 mb-6 tracking-tight">Meet Our Leadership Team</h2>
            <p className="text-xl text-gray-700 max-w-3xl mx-auto">The passionate individuals driving innovation and success at LeadsConqr</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-10">
            <div className="bg-linear-to-br from-[#F4EBE2] to-[#fbeee6] rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition duration-500 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
              <img src="https://images.pexels.com/photos/1707828/pexels-photo-1707828.jpeg?auto=compress&w=500&q=80" alt="CEO" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Arjun Ramesh</h3>
                <p className="text-[#6B21A8] font-semibold mb-4">Chief Executive Officer</p>
                <p className="text-gray-600">Visionary leader with 18+ years of experience in educational technology and business development across South India.</p>
              </div>
            </div>
            <div className="bg-linear-to-br from-[#fbeee6] to-[#F4EBE2] rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition duration-500 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
              <img src="https://thumbs.dreamstime.com/b/portrait-young-indian-woman-talk-video-call-close-up-screen-view-female-employee-look-camera-have-webcam-digital-214577663.jpg" alt="CTO" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Divya Nandakumar</h3>
                <p className="text-[#FF5F29] font-semibold mb-4">Chief Technology Officer</p>
                <p className="text-gray-600">Technology expert passionate about creating innovative solutions that transform education in South India.</p>
              </div>
            </div>
            <div className="bg-linear-to-br from-[#F4EBE2] to-[#fbeee6] rounded-3xl shadow-2xl overflow-hidden hover:shadow-3xl transition duration-500 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
              <img src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&w=500&q=80" alt="COO" className="w-full h-64 object-cover" />
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-2">Suresh Menon</h3>
                <p className="text-[#6B21A8] font-semibold mb-4">Chief Operations Officer</p>
                <p className="text-gray-600">Operations specialist focused on delivering exceptional service and driving operational excellence across South Indian institutions.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-linear-to-br from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16" data-aos="fade-up">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">What Our Clients Say</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">Real feedback from educational institutions we've helped transform</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition duration-500 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="100">
              <div className="flex text-yellow-400 mb-4">
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
              </div>
              <p className="text-gray-600 mb-6 italic">“LeadsConqr has revolutionized our admission process. The efficiency gains and improved student engagement have been remarkable.”</p>
              <div className="flex items-center">
                <img src="https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&w=100&q=80" alt="Client" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <div className="font-semibold text-gray-900">Dr. Lakshmi Narayanan</div>
                  <div className="text-gray-600">Dean of Admissions, Chennai Public School</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition duration-500 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="200">
              <div className="flex text-yellow-400 mb-4">
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
              </div>
              <p className="text-gray-600 mb-6 italic">“The automation features have saved us countless hours. Our team can now focus on what matters most - student success.”</p>
              <div className="flex items-center">
                <img src="https://images.pexels.com/photos/1707828/pexels-photo-1707828.jpeg?auto=compress&w=100&q=80" alt="Client" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <div className="font-semibold text-gray-900">Prof. Anitha Raj</div>
                  <div className="text-gray-600">Director, Kerala Institute of Technology</div>
                </div>
              </div>
            </div>
            <div className="bg-white rounded-2xl shadow-xl p-8 hover:shadow-2xl transition duration-500 transform hover:-translate-y-2" data-aos="fade-up" data-aos-delay="300">
              <div className="flex text-yellow-400 mb-4">
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
                <Star className="fill-yellow-400 text-yellow-400 w-5 h-5" />
              </div>
              <p className="text-gray-600 mb-6 italic">“Outstanding support team and intuitive platform. LeadsConqr has exceeded our expectations in every way.”</p>
              <div className="flex items-center">
                <img src="https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg?auto=compress&w=100&q=80" alt="Client" className="w-12 h-12 rounded-full mr-4" />
                <div>
                  <div className="font-semibold text-gray-900">Ravi Kumar</div>
                  <div className="text-gray-600">Admissions Manager, Bangalore College of Science</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <FaqSection subtitle="Common questions about LeadsConqr" items={aboutFaqs} />
    </>
  );
}


