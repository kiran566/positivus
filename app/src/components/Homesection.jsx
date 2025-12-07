import React from 'react';
import mike from '../assets/mike.png';
import { motion } from 'framer-motion';

const Homesection = () => {
  return (
    <section className="sm:pb-10 bg-white" id="home">
      <div className="w-full flex flex-col-reverse sm:flex-row items-center justify-between mt-12 gap-10 sm:gap-[80px] px-4 sm:px-10 lg:px-[150px]">
        
        {/* text */}
        <motion.div
          initial={{ opacity: 0, x: -80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="flex flex-col gap-10 text-center sm:text-left"
        >
          <h2 className="font-poppins font-semibold text-4xl sm:text-6xl lg:text-7xl xl:text-8xl leading-tight">
            Navigating the <br className="hidden sm:block" />
            <span className="text-blue-600">digital landscape</span> <br className="hidden sm:block" />
            for success
          </h2>

          <p className="max-w-xl sm:max-w-[600px] lg:max-w-[800px] text-lg sm:text-xl lg:text-2xl font-light leading-relaxed font-poppins mx-auto sm:mx-0">
            Our digital marketing agency helps businesses grow and succeed online 
            through SEO, PPC, social media marketing, and content creation.
          </p>

          {/* CTA Button */}
          <div className="flex justify-center sm:justify-start">
            <button className="bg-blue-600 hover:bg-blue-700 transition-all duration-300 text-white py-3 px-8 rounded-full text-lg font-medium shadow-lg">
              Get Started
            </button>
          </div>
        </motion.div>

        {/* image */}
        <motion.div
          initial={{ opacity: 0, x: 80 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
          viewport={{ once: true }}
          className="flex justify-center sm:justify-end"
        >
          <img 
            src={mike}
            alt="Illustration"
            className="w-[90%] sm:w-[400px] md:w-[550px] lg:w-[700px] h-auto drop-shadow-2xl"
          />
        </motion.div>

      </div>
    </section>
  );
};

export default Homesection;
