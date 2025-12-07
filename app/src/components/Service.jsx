import React from 'react';

const Service = ({ high, text }) => {
  return (
    <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-[100px] w-full h-auto mt-10 sm:mt-[70px] px-4 sm:px-[80px]">
      {/* Highlight box */}
      <h4 className="bg-lime-300 text-3xl sm:text-4xl md:text-5xl w-full sm:max-w-[270px] py-4 px-4">
        {high}
      </h4>

      {/* Description */}
      <p className="font-poppins text-base sm:text-lg md:text-xl font-normal max-w-full sm:max-w-[700px]">
        {text}
      </p>
    </div>
  );
};

export default Service;
