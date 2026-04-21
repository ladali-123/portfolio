import React from 'react';

function About() {
  const stats = [
    { number: '1+', label: 'Years Experience', color: 'bg-purple-100 text-purple-600' },
    { number: '10+', label: 'Projects Completed', color: 'bg-pink-100 text-pink-600' },
    { number: '5+', label: 'Technologies', color: 'bg-purple-100 text-purple-600' }
  ];

  const approaches = [
    'User-centered design thinking',
    'Mobile-first responsive development', 
    'Clean, maintainable code following best practices',
    'Performance optimization and accessibility',
    'Collaboration with cross-functional teams'
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Me</span>
          </h2>
        </div>

        {/* Main Content Grid */}
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          
          {/* Left Content - About Text */}
          <div className="space-y-6">
            <p className="text-lg text-gray-700 leading-relaxed text-justify">
             I’m a passionate Web Developer with over one year of hands-on experience in building modern and user-friendly websites. During this journey, 
             I have worked on multiple real-world projects, many of which are live and actively
              used by people.

I specialize in creating SEO-friendly websites that not only look good but also perform well on search engines. My focus is always on writing clean, efficient code and delivering websites that provide a smooth user experience
            </p>
            
            <p className="text-lg text-gray-700 leading-relaxed text-justify">
            I'm constantly learning new technologies to improve my skills. Whether it’s developing from scratch or improving an existing website, I always aim to deliver quality work that meets real business needs.

I believe in hard work, consistency, and staying updated with the latest trends in web development.
            </p>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 pt-8">
              {stats.map((stat, index) => (
                <div key={index} className={`${stat.color} px-4 py-6 rounded-lg text-center`}>
                  <div className="text-2xl md:text-3xl font-bold">{stat.number}</div>
                  <div className="text-xs md:text-sm font-medium mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - My Approach */}
          <div className="lg:pl-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-8">My Approach</h3>
            <div className="space-y-5">
              {approaches.map((approach, index) => (
                <div key={index} className="flex items-start space-x-4">
                  <div className="w-6 h-6 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <span className="text-white text-sm">✓</span>
                  </div>
                  <span className="text-gray-700 text-lg leading-relaxed">{approach}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;