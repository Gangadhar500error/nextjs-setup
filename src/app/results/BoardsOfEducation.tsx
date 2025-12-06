'use client';

import React from 'react';
import Link from 'next/link';

function classNames(...classes: Array<string | false | undefined>) {
  return classes.filter(Boolean).join(' ');
}

const STATES: string[] = [
  'Andhra Pradesh', 'Karnataka', 'Telangana', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana',
  'Himachal Pradesh', 'Jammu & Kashmir', 'Jharkhand', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur',
  'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Tamil Nadu', 'Tripura', 'Uttarakhand',
  'Uttar Pradesh', 'West Bengal', 'CBSE', 'CISCE', 'NIOS',
];

export default function BoardsOfEducation() {
  return (
    <div className="bg-white rounded-3xl shadow-2xl p-8 h-fit">
      <h3 className="text-2xl font-bold text-gray-900 mb-6 font-heading">
        Boards of <span className="text-[#6B21A8]">Education</span>
      </h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        {STATES.map((state) => {
          const classes = classNames(
            'px-4 py-3 rounded-xl text-sm font-semibold font-body shadow transition',
            'bg-linear-to-br text-gray-800 hover:scale-105',
            state.length % 2 === 0
              ? 'from-[#ede9fe] to-[#6B21A8]/10 hover:bg-[#6B21A8]/20'
              : 'from-[#F4EBE2] to-[#FF5F29]/10 hover:bg-[#FF5F29]/20'
          );
          if (state === 'Andhra Pradesh') {
            return (
              <Link key={state} href="/results/andhrapradesh" prefetch className={classes}>
                {state}
              </Link>
            );
          }
          // Other states are left disabled for now
          return (
            <span key={state} className={classes} aria-disabled>
              {state}
            </span>
          );
        })}
      </div>
    </div>
  );
}


