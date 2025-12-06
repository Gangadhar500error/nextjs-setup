import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Andhra Pradesh Results",
  description: "Andhra Pradesh results page.",
  alternates: { canonical: "/results/andhrapradesh" },
};

export default function AndhraPradeshPage() {
  return (
    <div className="max-w-6xl mx-auto w-full px-4 mt-16 py-8">
      {/* State Banner Section */}
      <div className="relative mb-10 rounded-3xl overflow-hidden shadow-lg bg-linear-to-r from-[#6B21A8] to-[#FF5F29]">
        <div className="flex flex-col md:flex-row items-center md:items-stretch justify-between w-full h-full">
          {/* Left: Image & Logo */}
          <div className="flex flex-col items-center justify-center md:w-1/2 w-full p-6 md:p-10">
            <div className="relative w-full flex flex-col items-center">
              <img src="https://staticimg.amarujala.com/assets/images/results.amarujala.com/2024/04/22/ap-10th-results-2024_472af063c00cb1fcb59f3fe1de54d097.jpeg" alt="Andhra Pradesh Landmark" className="w-full h-56 md:h-72 object-cover object-center rounded-2xl shadow-lg border-4 border-white mb-4 md:mb-6" />
              <img src="https://www.manabadi.com/wp-content/uploads/2017/07/andhra-pradesh-ssc-supply-results-2017-300x300.jpg" alt="Andhra Pradesh Logo" className="w-20 h-20 rounded-full border-4 border-white shadow absolute -bottom-8 left-1/2 -translate-x-1/2 bg-white p-1" />
            </div>
          </div>
          {/* Right: Text */}
          <div className="flex flex-col justify-center md:w-1/2 w-full p-6 md:p-10 text-center md:text-left">
            <h1 className="text-4xl md:text-5xl font-extrabold text-white drop-shadow mb-4">Andhra Pradesh Results 2024</h1>
            <div className="text-lg md:text-xl text-white font-medium drop-shadow mb-2">Central Board of Secondary Education (Andhra Pradesh) Results 2024</div>
          </div>
        </div>
      </div>

      {/* Latest Announce Section */}
      <h2 className="text-2xl font-bold text-[#4a90e2] mb-6 border-b-2 border-[#4db2ec] pb-2">ANDHRA PRADESH SSC & INTER RESULT 2024</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        {/* SSC Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-[#4db2ec]/30 p-8 flex flex-col justify-between hover:shadow-2xl transition">
          <div>
            <h3 className="text-xl font-bold text-[#494677] flex items-center gap-2 mb-2">
              ANDHRA PRADESH SSC RESULTS 2024 <img alt="ANDHRA PRADESH SSC RESULTS" src="https://jeemain.nta.ac.in/images/gif-new_v1.gif" className="w-6 h-6" />
            </h3>
            <p className="text-gray-700">Stay updated with the latest results of the Andhra Pradesh State SSC examinations. The AP SSC Exams concluded in March 2024, and the results are scheduled to be announced on April 22, 2024.</p>
          </div>
          <div className="mt-6">
            <a href="https://results.bse.ap.gov.in/" className="inline-block bg-[#e93740] hover:bg-[#f3656c] text-white font-bold rounded-lg px-8 py-3 shadow transition text-lg" target="_blank" rel="noopener noreferrer">Check Result</a>
          </div>
        </div>
        {/* INTER Card */}
        <div className="bg-white rounded-2xl shadow-xl border border-[#4db2ec]/30 p-8 flex flex-col justify-between hover:shadow-2xl transition">
          <div>
            <h3 className="text-xl font-bold text-[#494677] flex items-center gap-2 mb-2">ANDHRA PRADESH INTER RESULT 2024 <img src="https://jeemain.nta.ac.in/images/gif-new_v1.gif" className="w-6 h-6" alt="New" /></h3>
            <p className="text-gray-700">The Andhra Pradesh Intermediate first and second-year Exams concluded in March 2024, and the results are scheduled to be announced in the last week of April and May 2024.</p>
          </div>
          <div className="mt-6">
            <a href="https://resultsbie.ap.gov.in/" className="inline-block bg-[#e93740] hover:bg-[#f3656c] text-white font-bold rounded-lg px-8 py-3 shadow transition text-lg" target="_blank" rel="noopener noreferrer">Check Result</a>
          </div>
        </div>
      </div>

      {/* Other Results Section */}
      <div className="mb-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {/* EAMCET Result Card */}
          <div className="bg-white rounded-2xl shadow-2xl border border-[#4db2ec]/30 p-4 flex flex-col justify-center hover:scale-105 hover:shadow-3xl transition-transform duration-300 group h-full">
            <div className="flex items-start gap-3 w-full">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#4db2ec]/10 overflow-hidden shrink-0 mt-1">
                <img src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=80&q=80" alt="Exam Icon" className="w-7 h-7 object-contain" />
              </div>
              <div className="flex-1 flex flex-col items-start">
                <div className="text-[#494677] text-base font-semibold mb-1">Andhra Pradesh EAMCET Results 2024</div>
                <a href="https://cets.apsche.ap.gov.in/APSCHE/APSCHEHome.aspx" target="_blank" rel="noopener noreferrer" className="mt-2 text-red-600 text-sm font-semibold hover:underline">Result</a>
              </div>
            </div>
          </div>
          {/* SK University Result Card */}
          <div className="bg-white rounded-2xl shadow-2xl border border-[#4db2ec]/30 p-4 flex flex-col justify-center hover:scale-105 hover:shadow-3xl transition-transform duration-300 group h-full">
            <div className="flex items-start gap-3 w-full">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#4db2ec]/10 overflow-hidden shrink-0 mt-1">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2e/Sri_Krishnadevaraya_University_Logo.png" alt="SK University Logo" className="w-7 h-7 object-contain" />
              </div>
              <div className="flex-1 flex flex-col items-start">
                <div className="text-[#494677] text-base font-semibold mb-1">AP SK University Result 2024</div>
                <a href="#" className="mt-2 text-red-600 text-sm font-semibold hover:underline">Result</a>
              </div>
            </div>
          </div>
          {/* SV University Result Card */}
          <div className="bg-white rounded-2xl shadow-2xl border border-[#4db2ec]/30 p-4 flex flex-col justify-center hover:scale-105 hover:shadow-3xl transition-transform duration-300 group h-full">
            <div className="flex items-start gap-3 w-full">
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-[#4db2ec]/10 overflow-hidden shrink-0 mt-1">
                <img src="https://upload.wikimedia.org/wikipedia/commons/2/2a/Sri_Venkateswara_University_Logo.png" alt="SV University Logo" className="w-7 h-7 object-contain" />
              </div>
              <div className="flex-1 flex flex-col items-start">
                <div className="text-[#494677] text-base font-semibold mb-1">AP SV University Result 2024</div>
                <a href="#" className="mt-2 text-red-600 text-sm font-semibold hover:underline">Result</a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Time Table Table */}
      <div className="overflow-x-auto mb-12">
        <table className="min-w-full bg-white rounded-2xl shadow border border-[#4db2ec]/20 text-base">
          <tbody>
            <tr className="bg-[#4db2ec]/10">
              <td colSpan={2} className="py-4 px-6 font-bold text-xl text-[#4a90e2]">Andhra Pradesh Time Table 2024 Overview</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-3 px-6 font-semibold text-[#494677]">Aspects</td>
              <td className="py-3 px-6 font-semibold text-[#494677]">Details</td>
            </tr>
            <tr>
              <td className="py-3 px-6">Board</td>
              <td className="py-3 px-6">Andhra Pradesh Board</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-3 px-6">Announcement Here</td>
              <td className="py-3 px-6">Time Table of Andhra Pradesh Board Class 10 Exam</td>
            </tr>
            <tr>
              <td className="py-3 px-6">All Exam Dates of This Board</td>
              <td className="py-3 px-6">Andhra Pradesh Board Time Table</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-3 px-6">Level of Education Board</td>
              <td className="py-3 px-6">Andhra Pradesh</td>
            </tr>
            <tr>
              <td className="py-3 px-6">Place Where Board Functions</td>
              <td className="py-3 px-6">Andhra Pradesh</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-3 px-6">Name of Education Board</td>
              <td className="py-3 px-6 font-bold text-[#4db2ec]">BSEAP</td>
            </tr>
            <tr>
              <td className="py-3 px-6">Full Form of BSEAP</td>
              <td className="py-3 px-6">Board of Secondary Education, Andhra Pradesh</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-3 px-6">Official Website</td>
              <td className="py-3 px-6">BSEAP.Andhra Pradesh.gov.in</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Result Date Table */}
      <h2 className="text-xl font-bold text-[#4a90e2] mb-2">Andhra Pradesh Result Date 2024</h2>
      <p className="text-gray-700 mb-4">Refer to the table given below to know all the important dates of events related to Andhra Pradesh result 2024:</p>
      <div className="overflow-x-auto mb-12">
        <table className="min-w-full bg-white rounded-2xl shadow border border-[#4db2ec]/20 text-base">
          <tbody>
            <tr className="bg-[#4db2ec]/10">
              <th className="py-3 px-6">Event</th>
              <th className="py-3 px-6">Dates</th>
            </tr>
            <tr>
              <td className="py-3 px-6">BSEAP SSC Exam Dates 2024</td>
              <td className="py-3 px-6">March 25 to April 6, 2024</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-3 px-6">SSC result Andhra Pradesh date 2024</td>
              <td className="py-3 px-6">May 2024</td>
            </tr>
            <tr>
              <td className="py-3 px-6">BSEAP SSC Revaluation/Rechecking result 2024 date</td>
              <td className="py-3 px-6">June 2024</td>
            </tr>
            <tr className="bg-gray-50">
              <td className="py-3 px-6">BSEAP SSC Supplementary exam date 2024</td>
              <td className="py-3 px-6">June 2024</td>
            </tr>
            <tr>
              <td className="py-3 px-6">BSEAP SSC Supplementary 2024 result date</td>
              <td className="py-3 px-6">June 2024</td>
            </tr>
          </tbody>
        </table>
      </div>

      {/* Board Description Section */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-[#4a90e2] mb-2">The Andhra Pradesh Board of Secondary Education - 10th class</h2>
        <p className="text-gray-700 mb-2">The Andhra Pradesh Board of Secondary Education (BSEAP), also known as the Directorate of Government Examinations, was established in 1953. It operates independently under the Andhra Pradesh Department of Education. The board oversees the high school education system in Andhra Pradesh. Its responsibilities include creating study courses, recommending syllabi, organizing exams, and publishing intermediate results. Additionally, it grants affiliation to schools and institutions. The board offers guidance and leadership to all secondary education institutions. The Directorate of Examinations, a separate department under the Secondary Education Board, conducts exams and releases results for SSC and OSSC Public Examinations twice a year, along with various other minor tests, ensuring compliance with proper rules and certifications.</p>
        <p className="text-gray-700">BSEAP holds the Andhra SSC & OSSC Exams in the state, with over 14 lakh students participating each year. The Andhra Pradesh SSC Exams 2024 are done for March 2024, and the AP SSC Result 2024 will come out in May 2024.</p>
      </div>
      <div className="mb-12">
        <h2 className="text-xl font-bold text-[#4a90e2] mb-2">Board of Intermediate</h2>
        <p className="text-gray-700 mb-2">In 1964, an important decision was made to change the Secondary School System from 11 years to 10 years. After completing this 10-year system, students would then attend a two-year Intermediate Collegiate Education instead of the previous Higher Secondary and Multi-purpose system. The board offers two-year courses in 85 subject streams and conducts exams for them. Additionally, the two-year Intermediate course would be followed by a three-year Degree course. This new education pattern started in the academic year 1964-65, with a unified syllabus introduced for 6th class. The first group of students under this new system reached 10th class in 1968-69 and took their Public Examinations in March/April 1969.</p>
        <p className="text-gray-700">To address the challenges in introducing the two-year Intermediate course in 1969-70, the Government of Andhra Pradesh issued orders in October 1968. These orders named the proposed two-year Intermediate course as the "INTERMEDIATE COURSE OF TWO YEAR DURATION" and introduced it in certain colleges, Higher Secondary, and Multipurpose High Schools, which were designated as Junior Colleges in June 1969. Consequently, the Intermediate Education System (IES)/Junior College System (JCS) in Andhra Pradesh began operating from 1969-70 under the supervision of the Director of Public Instruction (DPI).</p>
      </div>

      {/* How to Check Result Section */}
      <div className="mb-12">
        <h2 className="text-xl font-bold text-[#4a90e2] mb-4">How to check your Andhra Pradesh Result 2024 online</h2>
        <ol className="list-decimal list-inside space-y-2 text-gray-700">
          <li>
            Go to Andhra Pradesh's Official Website <a href="#" className="text-[#e93740] hover:text-[#f3656c] underline font-bold transition">www.AndhraPradesh.gov.in</a> or log on to: <a href="#" className="text-[#e93740] hover:text-[#f3656c] underline font-bold transition">https://www.results.LeadsConqr/AndhraPradesh/</a>.
          </li>
          <li>Select from Andhra Pradesh Class 10 or Andhra Pradesh Class 12 Results 2024.</li>
          <li>Enter your Roll Number & other required details such as Date of Birth / Admit Card ID etc.</li>
          <li>Your Andhra Pradesh Result 2024 will be displayed instantly. Keep a printout of your result for future reference.</li>
        </ol>
      </div>
    </div>
  );
}


