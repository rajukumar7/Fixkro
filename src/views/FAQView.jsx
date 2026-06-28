import React from 'react';

export const FAQView = () => (
  <div className="max-w-4xl mx-auto py-16 px-6 min-h-[60vh] text-gray-900 dark:text-white">
    <h1 className="text-4xl font-bold text-[#0b2c4d] dark:text-blue-400 mb-10">Frequently Asked Questions</h1>
    <div className="space-y-6">
      {[
        { q: "How long does a mobile screen repair take?", a: "Most screen replacements are completed within 1-2 hours on the same day." },
        { q: "Do you offer warranties on your repairs?", a: "Yes, all our repair services come with a standard 90-day warranty on parts and labor." },
        { q: "Can I book a home visit for my AC repair?", a: "Absolutely! You can use our 'Book Electrical Service' feature to schedule a technician to visit your home." },
        { q: "Are your mobile accessories original?", a: "Yes, we stock only certified and original accessories to ensure safety and longevity for your devices." }
      ].map((faq, idx) => (
        <div key={idx} className="bg-gray-50 dark:bg-slate-800 p-6 rounded-xl text-left">
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{faq.q}</h3>
          <p className="text-gray-600 dark:text-gray-300">{faq.a}</p>
        </div>
      ))}
    </div>
  </div>
);

export default FAQView;
