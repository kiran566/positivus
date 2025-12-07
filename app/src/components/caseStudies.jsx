import React from 'react';
import { ArrowUpRight } from 'lucide-react'; // Optional: You can use Heroicons or any arrow icon

const caseStudies = [
  {
    text: "For a local restaurant, we implemented a targeted postivus  PPC campdddaign that  of rssesulted in a 50% increase in  the website traffic and a 25% increase in sales .",
  },
  {
    text: "For a B2B software company, we developed an SEO strategy that resulted in a first page ranking for key keywords and a 200% increase in organic traffic.",
  },
  {
    text: "For a national retail chain, we created a social media marketing campaign that increased followers by 25% and generated a 20% increase in online sales.",
  },
];

const CaseStudies = () => {
  return (
    <section className="bg-[#0F0F14] text-white py-12 px-4 rounded-3xl max-w-[1780px] sm:ml-[120px]  mt-10   h-[400px]mx-auto">
      <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-gray-600">
        {caseStudies.map((item, index) => (
          <div key={index} className="p-6 flex flex-col gap-[90px]">
            <p className="text-base leading-relaxed">
              {item.text}
            </p>
            <a
              href="#home"
              className="text-lime-400 font-medium flex items-center gap-1 hover:underline"
            >
              Learn more <ArrowUpRight size={16} />
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default CaseStudies;
