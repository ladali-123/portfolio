import React from 'react';

function Skills() {
  const skillCategories = [
    {
      title: "Frontend Technologies",
      skills: ["HTML5", "CSS3", "JavaScript", "TypeScript", "React.js", "Next.js"]
    },
    {
      title: "Styling & Design", 
      skills: ["Tailwind CSS", "Bootstrap", "SASS/SCSS", "Responsive Design", "CSS Animations", "Material-UI"]
    },
    {
      title: "Tools & Technologies",
      skills: ["Git & GitHub", "VS Code", "Figma", "REST APIs", "Webpack", "NPM/Yarn"]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Skills</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and proficiency levels
          </p>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-600 to-pink-600 mx-auto rounded-full mt-6"></div>
        </div>

        {/* Skills Categories */}
        <div className="grid lg:grid-cols-3 gap-8 mb-16">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-6 border border-purple-100">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">
                {category.title}
              </h3>
              <div className="flex flex-wrap gap-3">
                {category.skills.map((skill, skillIndex) => (
                  <span 
                    key={skillIndex} 
                    className="px-4 py-2 bg-white text-purple-700 rounded-full font-medium border border-purple-200 shadow-sm hover:shadow-md transition-all duration-300 hover:scale-105"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Skills Summary */}
        <div className="text-center">
          <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">Ready to Build Amazing Projects</h3>
            <p className="text-lg text-gray-700 mb-6 max-w-3xl mx-auto">
              With a strong foundation in modern frontend technologies and a passion for creating 
              exceptional user experiences, I'm ready to bring your ideas to life.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              {['Problem Solving', 'Team Collaboration', 'Continuous Learning', 'Attention to Detail', 'Code Quality'].map((soft, index) => (
                <span key={index} className="px-4 py-2 bg-white text-purple-700 rounded-full font-medium border border-purple-200 shadow-sm">
                  {soft}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Skills;