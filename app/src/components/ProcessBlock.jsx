import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const processSteps = [
  {
    title: 'Consultation',
    description:
      'We will discuss your business goals, target audience, and current marketing efforts to tailor our services effectively.',
  },
  {
    title: 'Research and Strategy Development',
    description:
      'Our team will analyze industry trends and competitors to craft a comprehensive marketing and growth strategy.',
  },
  {
    title: 'Implementation',
    description:
      'We bring the strategy to life through campaigns, content creation, and platform integrations.',
  },
  {
    title: 'Monitoring and Optimization',
    description:
      'We track key performance indicators and continuously adjust campaigns for better performance.',
  },
  {
    title: 'Reporting and Communication',
    description:
      'Detailed reports and regular communication ensure transparency and alignment with your goals.',
  },
  {
    title: 'Continual Improvement',
    description:
      'We evaluate outcomes and implement enhancements for long-term success and scalability.',
  },
];

const ProcessBlock = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const toggleIndex = (index) => {
    setActiveIndex(index === activeIndex ? -1 : index);
  };

  return (
    <section className="px-4 py-16  text-white max-w-3xl mx-auto space-y-6">
      {processSteps.map((step, index) => {
        const isOpen = activeIndex === index;

        return (
          <div
            key={index}
            className={`rounded-3xl overflow-hidden shadow-xl transition-all duration-300 ${
              isOpen ? 'bg-lime-400 text-black' : 'bg-[#F4F4F4] text-black'
            }`}
          >
            <button
              onClick={() => toggleIndex(index)}
              className="w-full px-6 py-6 sm:px-28 sm:20 flex justify-between items-center text-left"
            >
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-6 text-base sm:text-2xl font-semibold">
                <span className="font-bold text-xl sm:text-4xl">{`0${index + 1}`}</span>
                <span>{step.title}</span>
              </div>
              <div className="ml-4">
                {isOpen ? <Minus size={30} /> : <Plus size={30} />}
              </div>
            </button>

            {isOpen && step.description && (
              <div className="px-6 sm:px-12 pb-6 text-sm sm:text-lg border-t border-black/20 leading-relaxed">
                {step.description}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
};

export default ProcessBlock;
