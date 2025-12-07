import React from 'react';
import mike from '../assets/mike.png';

const Homesection = () => {
  return (
    <section className="py-10 sm:py-12 md:py-14 lg:py-16" id='home'>
      <div className="w-full flex flex-col-reverse sm:flex-row items-center justify-between gap-8 sm:gap-12 md:gap-14 px-4 sm:px-10 lg:px-[120px]">
        
        {/* text */}
        <div className="flex flex-col gap-6 text-center sm:text-left">
          <h2 className="font-poppins font-normal text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-tight">
            Navigating the <br className="hidden sm:block" />
            digital landscape <br className="hidden sm:block" />
            for success
          </h2>
          <p className="max-w-lg sm:max-w-[520px] md:max-w-[600px] text-base sm:text-lg md:text-xl font-light leading-relaxed font-poppins mx-auto sm:mx-0">
            Our digital marketing agency helps businesses grow and succeed online through a range of
            services including SEO, PPC, social media marketing, and content creation.
          </p>
        </div>

        {/* image */}
        <div className="flex justify-center sm:justify-end">
          <img 
            src={mike} 
            alt="Illustration" 
            className="w-[85%] sm:w-[350px] md:w-[450px] lg:w-[600px] h-auto md:h-[380px]"
          />
        </div>

      </div>
    </section>
  );
};

export default Homesection;
