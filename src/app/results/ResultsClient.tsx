'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import BoardsOfEducation from './BoardsOfEducation';

function classNames(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ');
}

export default function ResultsClient() {
  const sliderRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const [scrollIndex, setScrollIndex] = useState(0);
  const [maxIndex, setMaxIndex] = useState(0);

  const computeGapPx = useCallback((el: HTMLElement | null) => {
    if (!el) return 24; // default fallback ~ gap-6
    const styles = getComputedStyle(el);
    const gap = parseFloat(styles.columnGap || styles.gap || '24');
    return Number.isNaN(gap) ? 24 : gap;
  }, []);

  const updateSlider = useCallback(() => {
    const slider = sliderRef.current;
    const viewport = viewportRef.current;
    if (!slider || !viewport || slider.children.length === 0) return;

    const firstCard = slider.children[0] as HTMLElement;
    const gap = computeGapPx(slider);
    const cardWidth = firstCard.offsetWidth + gap;
    const visibleCount = Math.max(1, Math.floor(viewport.offsetWidth / cardWidth));
    const newMaxIndex = Math.max(0, slider.children.length - visibleCount);

    setMaxIndex(newMaxIndex);
    setScrollIndex((prev) => Math.max(0, Math.min(prev, newMaxIndex)));

    // apply transform
    const nextIndex = Math.max(0, Math.min(scrollIndex, newMaxIndex));
    slider.style.transform = `translateX(-${nextIndex * cardWidth}px)`;
  }, [computeGapPx, scrollIndex]);

  // keep transform in sync when index changes
  useEffect(() => {
    const slider = sliderRef.current;
    const viewport = viewportRef.current;
    if (!slider || !viewport || slider.children.length === 0) return;
    const firstCard = slider.children[0] as HTMLElement;
    const gap = computeGapPx(slider);
    const cardWidth = firstCard.offsetWidth + gap;
    slider.style.transform = `translateX(-${scrollIndex * cardWidth}px)`;
  }, [scrollIndex, computeGapPx]);

  useEffect(() => {
    updateSlider();
    const onResize = () => updateSlider();
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, [updateSlider]);

  const canScrollLeft = scrollIndex > 0;
  const canScrollRight = scrollIndex < maxIndex;

  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const resultCards = useMemo(
    () => [
      { label: 'SSC Results', href: '#', highlight: true },
      { label: '11th Results', href: '#' },
      { label: '12th Results', href: '#', highlight: true },
      { label: 'B.Tech Results', href: '#' },
      { label: 'M.Tech Results', href: '#' },
      { label: 'M.Com Results', href: '#' },
      { label: 'PG Results', href: '#' },
      { label: 'BSC', href: '#' },
      { label: 'B.Com', href: '#' },
      { label: 'BCA', href: '#' },
      { label: 'CAT', href: '#' },
      { label: 'IIT', href: '#' },
      { label: 'NEET', href: '#' },
      { label: 'JEE-Mains', href: '#' },
      { label: 'CEE', href: '#' },
      { label: 'ICSE', href: '#' },
      { label: 'Diploma', href: '#' },
      { label: 'Polytechnic', href: '#' },
      { label: 'University Results', href: '#' },
      { label: 'Scholarship', href: '#' },
      { label: 'Open School', href: '#' },
    ],
    []
  );

  return (
    <div className="font-open">
      {/* HERO SECTION */}
      <div className="relative min-h-[60vh] flex items-center bg-linear-to-br from-[#F4EBE2] via-[#FF5F29]/10 to-[#6B21A8]/10 overflow-hidden rounded-b-3xl">
        <div className="max-w-7xl mx-auto w-full flex flex-col md:flex-row items-center justify-between px-8 py-16 md:py-28">
          <div className="md:w-1/2 z-10 mt-10 lg:mt-0">
            <h1 className="text-4xl md:text-6xl font-extrabold text-gray-900 mb-6 tracking-tight font-heading leading-tight drop-shadow-lg">
              India Results 2025
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-10 font-body max-w-2xl">
              Fast, reliable, and always up-to-date results for all boards, universities, and entrance exams across India. Empowering students to check their results with ease and confidence.
            </p>
            <a href="#results-section" className="inline-block bg-linear-to-r from-[#FF5F29] to-[#6B21A8] text-white font-bold px-10 py-5 rounded-2xl shadow-xl hover:scale-105 transition-all text-xl">
              Check Your Results
            </a>
          </div>
          <div className="md:w-1/2 flex justify-end relative mt-12 md:mt-0">
            <img
              src="https://images.unsplash.com/photo-1513258496099-48168024aec0?auto=format&fit=crop&w=600&q=80"
              alt="Happy Students"
              className="rounded-3xl shadow-2xl w-[360px] md:w-[480px] lg:w-[540px] object-cover border-4 border-white/90"
            />
            <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-linear-to-br from-[#FF5F29]/40 to-[#6B21A8]/40 rounded-full blur-2xl opacity-70" />
          </div>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-linear-to-br from-transparent via-white/40 to-transparent pointer-events-none" />
      </div>

      {/* CATEGORY SLIDER */}
      <div id="results-section" className="relative z-20 max-w-7xl mx-auto px-4 py-14">
        <div className="mb-8 text-center">
          <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 font-heading inline-block relative">
            Browse 2025 Results by Category
            <span className="block w-20 h-1 bg-linear-to-r from-[#FF5F29] to-[#6B21A8] rounded-full mx-auto mt-3" />
          </h2>
        </div>
        <div className="relative bg-linear-to-r from-[#FF5F29]/20 via-white/90 to-[#6B21A8]/20 rounded-3xl ring-2 ring-[#FF5F29]/10 backdrop-blur-md px-8 py-10 overflow-hidden shadow-xl">
          <button
            aria-label="Scroll left"
            onClick={() => setScrollIndex((i) => Math.max(0, i - 1))}
            disabled={!canScrollLeft}
            className={classNames(
              'absolute left-3 top-1/2 -translate-y-1/2 z-30 rounded-full p-3 transition duration-200 shadow-lg border',
              'bg-white/90 border-[#FF5F29] text-[#FF5F29] hover:bg-[#FF5F29] hover:text-white',
              !canScrollLeft && 'opacity-50 cursor-not-allowed'
            )}
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div ref={viewportRef} className="overflow-x-hidden" id="sliderViewport">
            <div
              ref={sliderRef}
              id="resultsSlider"
              className="flex gap-6 transition-transform duration-500 touch-pan-x"
              style={{ transform: 'translateX(0px)' }}
            >
              {resultCards.map((card, idx) => (
                <a
                  key={idx}
                  href={card.href}
                  className={classNames(
                    'min-w-[160px] bg-white/95 rounded-2xl flex flex-col items-center justify-center px-6 py-6 font-semibold lg:text-lg text-base text-gray-800 transition cursor-pointer font-heading shadow-md border-2',
                    card.highlight
                      ? 'border-[#FF5F29]/30 hover:bg-[#FF5F29]/10 hover:text-[#FF5F29] relative group'
                      : 'border-[#6B21A8]/20 hover:bg-[#6B21A8]/10 hover:text-[#6B21A8]'
                  )}
                >
                  {card.label}
                  {card.highlight && (
                    <span className="absolute top-3 right-3 bg-linear-to-r from-[#FF5F29] to-[#6B21A8] text-white text-xs px-3 py-1 rounded-full group-hover:scale-110 transition">
                      Popular
                    </span>
                  )}
                </a>
              ))}
            </div>
          </div>

          <button
            aria-label="Scroll right"
            onClick={() => setScrollIndex((i) => Math.min(maxIndex, i + 1))}
            disabled={!canScrollRight}
            className={classNames(
              'absolute right-3 top-1/2 -translate-y-1/2 z-30 rounded-full p-3 transition duration-200 shadow-lg border',
              'bg-white/90 border-[#6B21A8] text-[#6B21A8] hover:bg-[#6B21A8] hover:text-white',
              !canScrollRight && 'opacity-50 cursor-not-allowed'
            )}
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>
      </div>

      {/* HOW TO CHECK RESULTS */}
      <div className="max-w-6xl mx-auto px-4 py-5">
        <div className="bg-white rounded-3xl shadow-2xl border border-[#FF5F29]/10 p-10 flex flex-col md:flex-row items-center gap-10">
          <div className="flex-1">
            <h3 className="text-2xl font-bold text-gray-900 mb-6 font-heading">How to Check Your Results</h3>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-linear-to-br from-[#FF5F29] to-[#6B21A8] text-white text-2xl font-bold mb-3">1</div>
                <div className="font-semibold text-gray-800 mb-1">Select Your Exam</div>
                <div className="text-gray-500 text-sm">Choose your board, university, or entrance exam from the categories above.</div>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-linear-to-br from-[#6B21A8] to-[#FF5F29] text-white text-2xl font-bold mb-3">2</div>
                <div className="font-semibold text-gray-800 mb-1">Enter Details</div>
                <div className="text-gray-500 text-sm">Fill in your roll number, registration, or other required details.</div>
              </div>
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 flex items-center justify-center rounded-full bg-linear-to-br from-[#FF5F29] to-[#6B21A8] text-white text-2xl font-bold mb-3">3</div>
                <div className="font-semibold text-gray-800 mb-1">View & Download</div>
                <div className="text-gray-500 text-sm">See your result instantly and download/print for your records.</div>
              </div>
            </div>
          </div>
          <div className="flex-1 flex justify-center">
            <img
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?auto=format&fit=crop&w=400&q=80"
              alt="Check Results"
              className="rounded-2xl shadow-xl w-64 md:w-80 object-cover"
            />
          </div>
        </div>
      </div>

      {/* BOARDS OF EDUCATION & IMPORTANT RESULTS */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 md:grid-cols-2 gap-10">
        {/* Boards of Education */}
        <BoardsOfEducation />

        {/* Important Results */}
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-h-[700px] overflow-y-auto">
          <h3 className="text-2xl font-bold text-gray-900 mb-6 font-heading flex items-center">
            Important <span className="text-[#FF5F29] ml-2">Results</span>
          </h3>
          <div className="space-y-4">
            {[
              { title: 'CBSE Class 10 Results 2025', desc: 'CBSE Secondary (Class 10) Exam Results 2025 are now available.', tone: 'from-[#FF5F29]/10 to-[#6B21A8]/10', badge: 'New' },
              { title: 'CBSE Class 12 Results 2025', desc: 'CBSE Senior Secondary (Class 12) Results 2025 are published.', tone: 'from-[#6B21A8]/10 to-[#FF5F29]/10' },
              { title: 'NEET UG Results 2025', desc: 'NTA NEET UG 2025 results are now available online.', tone: 'from-[#FF5F29]/10 to-[#6B21A8]/10' },
              { title: 'JEE Main Results 2025', desc: 'JEE Main 2025 results are published. Check your scores now.', tone: 'from-[#6B21A8]/10 to-[#FF5F29]/10' },
              { title: 'BITSAT Results 2025', desc: 'BITSAT 2025 results are now available for download.', tone: 'from-[#FF5F29]/10 to-[#6B21A8]/10' },
            ].map((item) => (
              <a key={item.title} href="#" className={classNames('block rounded-2xl shadow-lg p-6 hover:scale-[1.02] transition-all group bg-linear-to-r', item.tone)}>
                <div className="flex items-center mb-1">
                  <span className={classNames('font-bold text-lg mr-2', item.tone.includes('FF5F29') ? 'text-[#FF5F29]' : 'text-[#6B21A8]')}>
                    {item.title}
                  </span>
                  {item.badge && (
                    <span className="bg-[#FF5F29] text-white text-xs px-2 py-0.5 rounded-full ml-auto">{item.badge}</span>
                  )}
                </div>
                <div className="text-gray-600 text-sm">{item.desc}</div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* LATEST ANNOUNCEMENTS */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 font-heading text-center">Latest Announcements</h3>
        <div className="relative border-l-4 border-[#FF5F29]/30 pl-8 space-y-10">
          {[
            { title: 'Telangana TET Results 2025', date: 'June 12, 2025', desc: 'Check your Telangana TET results for 2025 now available online.', tone: 'from-[#FF5F29] to-[#6B21A8]' },
            { title: 'Andhra Pradesh EAMCET Results 2025', date: 'June 12, 2025', desc: 'AP EAMCET 2025 results are out. Check your scores and download your rank card.', tone: 'from-[#6B21A8] to-[#FF5F29]' },
            { title: 'Maharashtra HSC Exam Results 2025', date: 'May 21, 2025', desc: 'Maharashtra HSC (Class 12) results are now available for download.', tone: 'from-[#FF5F29] to-[#6B21A8]' },
            { title: 'Goa Board SSC (Class 10) Result 2025', date: 'May 15, 2025', desc: 'Goa Board SSC results for 2025 are published. Check your marks online.', tone: 'from-[#6B21A8] to-[#FF5F29]' },
          ].map((item, idx) => (
            <div key={item.title} className="relative">
              <span className={classNames('absolute -left-5 top-2 w-4 h-4 rounded-full shadow bg-linear-to-br', item.tone)} />
              <div className="bg-white rounded-xl shadow p-6">
                <div className={classNames('font-semibold font-heading mb-1', idx % 2 === 0 ? 'text-[#FF5F29]' : 'text-[#6B21A8]')}>{item.title}</div>
                <div className="text-gray-700 text-xs mb-2 font-body">
                  Announced: <span className="font-bold">{item.date}</span>
                </div>
                <div className="text-gray-600 text-sm">{item.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* FAQ SECTION */}
      <div className="max-w-4xl mx-auto px-4 py-12">
        <h3 className="text-2xl font-bold text-gray-900 mb-8 font-heading text-center">Frequently Asked Questions</h3>
        <div className="space-y-4">
          {[
            { q: 'How do I check my results?', a: "Select your exam, enter your details, and click 'View Result' to see your marks instantly.", tone: 'text-[#FF5F29]' },
            { q: 'What details do I need to check my result?', a: 'You typically need your roll number, registration number, or admit card details.', tone: 'text-[#6B21A8]' },
            { q: 'Can I download or print my result?', a: 'Yes, after viewing your result, you can download or print it for your records.', tone: 'text-[#FF5F29]' },
          ].map((item, idx) => (
            <div
              key={item.q}
              className="bg-white rounded-xl shadow p-6 cursor-pointer"
              onClick={() => setOpenFaq((v) => (v === idx ? null : idx))}
            >
              <div className="flex items-center justify-between">
                <span className={classNames('font-semibold', item.tone)}>{item.q}</span>
                <span>
                  <i className={classNames('fa', openFaq === idx ? 'fa-chevron-up' : 'fa-chevron-down')} />
                </span>
              </div>
              {openFaq === idx && <div className="mt-2 text-gray-600 text-sm">{item.a}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* FOOTER CTA */}
      <div className="w-full bg-linear-to-r from-[#6B21A8] to-[#FF5F29] py-10 mt-10">
        <div className="max-w-4xl mx-auto text-center">
          <h3 className="text-2xl font-bold text-white mb-4 font-heading">Need Help?</h3>
          <p className="text-white/90 mb-6">If you have any questions or need assistance, our support team is here to help you 24/7.</p>
          <a href="#" className="inline-block bg-white text-[#6B21A8] font-bold px-8 py-3 rounded-xl shadow hover:bg-gray-100 transition-all">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}


