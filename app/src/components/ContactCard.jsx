import React from 'react';
import { Mail, Phone, MapPin, Linkedin, Github } from 'lucide-react';
import men1 from '../assets/men2.png';
import logo from '../assets/Positivus.png';

const ContactCard = () => {
  return (
    <div className="bg-slate-800 text-white py-10 px-4 sm:ml-[100px] rounded-xl mt-4 max-w-full">
      <img src={logo} alt="Logo" className="sm:block hidden mb-4" />

      <div className="max-w-5xl mx-auto rounded-2xl overflow-hidden shadow-lg border border-slate-700">
        <div className="flex flex-col md:flex-row">
          
          {/* Left - Contact Details */}
          <div className="w-full md:w-2/3 p-6 group space-y-5">
            <h2 className="font-poppins text-2xl sm:text-3xl font-bold transition-colors group-hover:text-lime-200 text-center md:text-left">
              KIRAN BASAVA
            </h2>
            <p className="text-base sm:text-lg text-gray-300 transition-colors group-hover:text-lime-200 text-center md:text-left">
               Student at RGUKT
            </p>

            <div className="space-y-3 text-gray-300 text-sm sm:text-base">
              <div className="flex items-center gap-3 transition-colors group-hover:text-lime-200 justify-center md:justify-start">
                <Phone className="w-5 h-5" />
                <span>+91-9347956249</span>
              </div>
              <div className="flex items-center gap-3 transition-colors group-hover:text-lime-200 justify-center md:justify-start">
                <Mail className="w-5 h-5" />
                <span>kiranbasava230@gmail.com</span>
              </div>
              <div className="flex items-center gap-3 transition-colors group-hover:text-lime-200 justify-center md:justify-start">
                <MapPin className="w-5 h-5" />
                <span>Vijayawada, India</span>
              </div>
              <div className="flex items-center gap-3 transition-colors group-hover:text-lime-200 justify-center md:justify-start">
                <Linkedin className="w-5 h-5" />
                <a
                  href="link"
                  target="_blank"
                  className="underline break-words"
                  rel="noreferrer"
                >
                 https://github.com/kiran566                </a>
              </div>
              <div className="flex items-center gap-3 transition-colors group-hover:text-lime-200 justify-center md:justify-start">
                <Github className="w-5 h-5" />
                <a
                  href="gitllink"
                  target="_blank"
                  className="underline break-words"
                  rel="noreferrer"
                >
                  github.com---
                </a>
              </div>
            </div>
          </div>

          {/* Right - Profile Image */}
          <div className="w-full md:w-1/3 bg-slate-700 flex items-center justify-center p-6">
            <img
              src={men1}
              alt="xxxx xxxx"
              className="rounded-xl object-cover max-h-64 w-full max-w-xs sm:max-w-full transition-transform duration-300 hover:scale-105"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactCard;
