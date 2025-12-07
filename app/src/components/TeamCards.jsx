import React from 'react';
import men1 from '../assets/men1.png';
import men2 from '../assets/men2.png';
import men3 from '../assets/men3.png';
import men4 from '../assets/men4.png';

const TEamCards = () => {
  const teamMembers = [
    {
      id: 1,
      name: "John Smith",
      position: "CEO and Founder",
      experience: "10+ years of experience in digital marketing. Expertise in SEO, PPC, and content strategy",
      avatar: men1, // Replace with your image path
    },
    {
      id: 2,
      name: "Jane Doe",
      position: "Director of Operations",
      experience: "7+ years of experience in project management and team leadership. Strong organizational and communication skills",
      avatar: men2, // Replace with your image path
    },
    {
      id: 3,
      name: "Michael Brown",
      position: "Senior SEO Specialist",
      experience: "5+ years of experience in SEO and content creation. Proficient in keyword research and on-page optimization",
      avatar: men3 ,// Replace with your image path
    },
    {
      id: 4,
      name: "Emily Johnson",
      position: "PPC Manager",
      experience: "3+ years of experience in paid search advertising. Skilled in campaign management and performance analysis",
      avatar: men4, // Replace with your image path
    },
    {
      id: 5,
      name: "Brian Williams",
      position: "Social Media Specialist",
      experience: "4+ years of experience in social media marketing. Proficient in creating and scheduling content, analyzing metrics, and building engagement",
      avatar: men1 ,// Replace with your image path
    },
    {
      id: 6,
      name: "Sarah Kim",
      position: "Content Creator",
      experience: "2+ years of experience in writing and editing. Skilled in creating compelling, SEO-optimized content for various industries",
      avatar: men2 ,// Replace with your image path
    }
  ];

  const LinkedInIcon = () => (
    <svg className="w-6 h-6 text-white" fill="currentColor" viewBox="0 0 24 24">
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
    </svg>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8 ">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 sm:grid-col-3 sm:ml-[-40px]  mt-4 gap-8 sm:gap-[90px]">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-xl transition-shadow duration-300 relative overflow-hidden border-4 border-black"
            >
              {/* LinkedIn Icon */}
              <div className="absolute top-6 right-6">
                <div className="w-10 h-10 bg-black rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors cursor-pointer">
                  <LinkedInIcon />
                </div>
              </div>

              {/* Avatar with Green Blob Background */}
              <div className="relative mb-6">
                <div className="w-20 h-20 relative overflow-hidden" >
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="space-y-4">
                <div>
                  <h3 className="text-xl font-bold text-gray-900 mb-1 sm:ml-10">
                    {member.name}
                  </h3>
                  <p className="text-gray-600 font-medium sm:ml-10">
                    {member.position}
                  </p>
                </div>

                {/* Divider */}
                <hr className="border-gray-200 my-4" />

                {/* Description */}
                <p className="text-gray-700 text-sm leading-relaxed">
                  {member.experience}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TEamCards;