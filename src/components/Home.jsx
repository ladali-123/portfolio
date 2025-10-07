import React, { useState, useEffect } from 'react';
import myImage from "../assets/lado.png";


function Home() {
  const [displayedText, setDisplayedText] = useState('');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  
  const roles = ['Frontend Developer', 'React Developer', 'JavaScript Expert'];
  
  useEffect(() => {
    const currentRole = roles[currentIndex];
    const timeout = setTimeout(() => {
      if (!isDeleting) {
        if (displayedText.length < currentRole.length) {
          setDisplayedText(currentRole.slice(0, displayedText.length + 1));
        } else {
          setTimeout(() => setIsDeleting(true), 1000);
        }
      } else {
        if (displayedText.length > 0) {
          setDisplayedText(displayedText.slice(0, -1));
        } else {
          setIsDeleting(false);
          setCurrentIndex((prev) => (prev + 1) % roles.length);
        }
      }
    }, isDeleting ? 50 : 100);

    return () => clearTimeout(timeout);
  }, [displayedText, currentIndex, isDeleting, roles]);

  const handleContactClick = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleWorkClick = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="min-h-screen bg-gradient-to-br from-purple-50 via-white
     to-pink-50 flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-6">
      <div className="max-w-7xl mx-auto w-full">
        <div className="grid lg:grid-cols-2 gap-10 items-center min-h-[80vh]">
          
          {/* Left Content */}
          <div className="flex flex-col justify-center space-y-6 lg:pr-8 lg:pl-12">
            {/* Greeting */}
            <p className="text-lg text-gray-600 font-medium text-left">Hello, I'm</p>
            
            {/* Name */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight text-left">
              Ladali <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Kumari</span>
            </h1>
            
            {/* Animated Role */}
            <div className="h-16 flex items-start">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-gray-700 text-left">
                {displayedText}
              </h2>
            </div>

            {/* Description */}
            <p className="text-lg text-gray-600 leading-relaxed max-w-lg text-left">
              Building scalable, user-centric web applications with modern 
              technologies and best practices.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={handleWorkClick}
                className="px-8 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all duration-300 hover:scale-105"
              >
                View My Work
              </button>
              
              <button 
                onClick={handleContactClick}
                className="px-8 py-4 border-2 border-purple-600 text-purple-600 font-semibold rounded-lg hover:bg-purple-600 hover:text-white transition-all duration-300"
              >
                Contact Me
              </button>
            </div>
          </div>

          {/* Right Content - Profile Image */}
          <div className="flex items-center justify-center lg:justify-end">
            <div className="relative">
              {/* Profile Image Container */}
              <div className="w-80 h-80 md:w-96 md:h-96 rounded-full bg-gradient-to-br from-purple-200 to-pink-200 p-2 shadow-2xl">
                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                  {/* Replace this with your actual profile image */}
                  <img 
                   src = {myImage}
                    alt="Ladali Kumari - Frontend Developer" 
                    className="w-full h-full object-cover rounded-full"
                  />
                  {/* If no image, show placeholder */}
                  {/* <div className="w-32 h-32 bg-gradient-to-br from-purple-400 to-pink-400 rounded-full flex items-center justify-center">
                    <span className="text-4xl text-white font-bold">LK</span>
                  </div> */}
                </div>
              </div>

              {/* Status Badge */}
              <div className="absolute -bottom-4 -right-4 bg-green-500 text-white px-6 py-3 rounded-full text-sm font-medium shadow-lg animate-pulse">
                Available for new opportunities
              </div>

              {/* Floating Elements */}
              <div className="absolute -top-4 -left-4 w-12 h-12 bg-purple-300/30 rounded-full animate-bounce"></div>
              <div className="absolute top-8 -right-8 w-8 h-8 bg-pink-300/40 rounded-full animate-ping"></div>
              <div className="absolute -bottom-8 left-8 w-6 h-6 bg-purple-400/50 rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;