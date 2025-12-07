import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Carousel = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const testimonials = [
    {
      id: 1,
      text: "We have been working with Positivus for the past year and have seen a significant increase in website traffic and leads as a result of their efforts. The team is professional, responsive, and truly cares about the success of our business. We highly recommend Positivus to any company looking to grow their online presence.",
      author: "John Smith",
      position: "Marketing Director at XYZ Corp"
    },
    {
      id: 2,
      text: "Positivus transformed our digital marketing strategy completely. Their innovative approach and attention to detail helped us achieve remarkable results. The team's expertise in SEO and content marketing is outstanding.",
      author: "Sarah Johnson",
      position: "CEO at ABC Solutions"
    },
    {
      id: 3,
      text: "Working with Positivus has been a game-changer for our business. Their data-driven approach and creative solutions have significantly improved our online visibility and customer engagement.",
      author: "Michael Brown",
      position: "Founder at StartupTech"
    },
    {
      id: 4,
      text: "The team at Positivus delivers exceptional results. Their comprehensive digital marketing services have helped us reach new audiences and increase our revenue by 200% in just six months.",
      author: "Emily Davis",
      position: "Marketing Manager at RetailCorp"
    },
    {
      id: 5,
      text: "I'm impressed by Positivus's commitment to understanding our business goals. Their personalized approach and consistent communication make them a valuable partner for our growth.",
      author: "David Wilson",
      position: "Director at FinanceHub"
    }
  ];

  // Auto-play functionality
  useEffect(() => {
    if (isAutoPlay) {
      const interval = setInterval(() => {
        setCurrentSlide((prev) => (prev + 1) % testimonials.length);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [isAutoPlay, testimonials.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const getVisibleSlides = () => {
    const slides = [];
    for (let i = 0; i < 3; i++) {
      const slideIndex = (currentSlide + i) % testimonials.length;
      slides.push(testimonials[slideIndex]);
    }
    return slides;
  };

  return (
    <div 
      className="bg-slate-800 py-16 px-4 sm:px-6  rounded-xl ml-2  max-w-full sm:ml-32 lg:px-8 max-h-[650px] flex items-center mt-7"
      onMouseEnter={() => setIsAutoPlay(false)}
      onMouseLeave={() => setIsAutoPlay(true)}
    >
      <div className="max-w-7xl mx-auto w-full">
        {/* Desktop View - 3 slides */}
        <div className="hidden lg:block">
          <div className="grid grid-cols-3 gap-8">
            {getVisibleSlides().map((testimonial, index) => (
              <div
                key={`${testimonial.id}-${index}`}
                className={`relative ${index === 1 ? 'transform scale-105' : ''}`}
              >
                {/* Testimonial Card */}
                <div className="bg-slate-800 border-2 border-green-400 rounded-3xl p-5 relative gap-10">
                  {/* Speech bubble tail */}
                  <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                    <div className="w-8 h-8 bg-slate-800 border-l-2 border-b-2 border-green-400 rotate-45"></div>
                  </div>
                  
                  <p className="text-white text-lg leading-relaxed mb-6">
                    "{testimonial.text}"
                  </p>
                </div>

                {/* Author Info */}
                <div className="text-center mt-12">
                  <h4 className="text-green-400 text-xl font-semibold mb-1">
                    {testimonial.author}
                  </h4>
                  <p className="text-gray-300 text-sm">
                    {testimonial.position}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Mobile/Tablet View - 1 slide */}
        <div className="lg:hidden">
          <div className="max-w-2xl max-h-[400px] mx-auto">
            <div className="bg-slate-800 border-2 border-green-400 rounded-3xl p-8 relative">
              {/* Speech bubble tail */}
              <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2">
                <div className="w-8 h-8 bg-slate-800 border-l-2 border-b-2 border-green-400 rotate-45"></div>
              </div>
              
              <p className="text-white text-lg leading-relaxed mb-6">
                "{testimonials[currentSlide].text}"
              </p>
            </div>

            {/* Author Info */}
            <div className="text-center mt-12">
              <h4 className="text-green-400 text-xl font-semibold mb-1">
                {testimonials[currentSlide].author}
              </h4>
              <p className="text-gray-300 text-sm">
                {testimonials[currentSlide].position}
              </p>
            </div>
          </div>
        </div>

        {/* Navigation Controls */}
        <div className="flex items-center justify-center mt-16 space-x-8">
          {/* Previous Button */}
          <button
            onClick={prevSlide}
            className="w-12 h-12 bg-transparent border-2 border-gray-600 rounded-full flex items-center justify-center hover:border-green-400 hover:bg-green-400/10 transition-all duration-300 group"
            aria-label="Previous testimonial"
          >
            <ChevronLeft className="w-6 h-6 text-gray-400 group-hover:text-green-400" />
          </button>

          {/* Dots Indicator */}
          <div className="flex space-x-3">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-4 h-4 rounded-full transition-all duration-300 ${
                  index === currentSlide
                    ? 'bg-green-400 transform rotate-45'
                    : 'bg-gray-600 hover:bg-gray-500'
                }`}
                aria-label={`Go to testimonial ${index + 1}`}
              />
            ))}
          </div>

          {/* Next Button */}
          <button
            onClick={nextSlide}
            className="w-12 h-12 bg-transparent border-2 border-gray-600 rounded-full flex items-center justify-center hover:border-green-400 hover:bg-green-400/10 transition-all duration-300 group"
            aria-label="Next testimonial"
          >
            <ChevronRight className="w-6 h-6 text-gray-400 group-hover:text-green-400" />
          </button>
        </div>

        {/* Progress Bar (Optional) */}
        <div className="mt-8 max-w-xs mx-auto">
          <div className="w-full bg-gray-700 rounded-full h-1">
            <div 
              className="bg-green-400 h-1 rounded-full transition-all duration-300"
              style={{ width: `${((currentSlide + 1) / testimonials.length) * 100}%` }}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Carousel;