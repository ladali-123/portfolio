import React from "react";

function Skills() {
  const skillCategories = [
    {
      title: "Frontend Development",
      skills: [
        "HTML5",
        "CSS3",
        "JavaScript",
        "React.js",
        "Next.js",
        "Tailwind CSS",
        "Framer Motion"
      ]
    },
    {
      title: "Backend Development",
      skills: [
        "Node.js",
        "PHP",
        "REST APIs",
        "API Integration",
        "MySQL"
      ]
    },
    {
      title: "Tools & CMS",
      skills: [
        "Git & GitHub",
        "Figma",
        "WordPress",
        "VS Code"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-6xl mx-auto px-4">

        {/* Header */}
        <div className="text-center mb-14">
          <div className="text-center ">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Skills</span>
          </h2>
        </div>
          <p className="text-gray-600 mt-3">
            Technologies I use to build modern and scalable web applications
          </p>
        </div>

        {/* Skills Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 p-6 border border-gray-100"
            >
              <h3 className="text-xl font-semibold text-gray-900 mb-5 text-center">
                {category.title}
              </h3>

              <div className="flex flex-wrap gap-3 justify-center">
                {category.skills.map((skill, i) => (
                  <span
                    key={i}
                    className="px-4 py-2 bg-purple-50 text-purple-700 rounded-full text-sm font-medium border border-purple-100 hover:bg-purple-100 transition"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-14">
          <p className="text-gray-600">
            Building scalable, fast and user-friendly web applications 🚀
          </p>
        </div>

      </div>
    </section>
  );
}

export default Skills;