import React from 'react';
import pic1 from "../assets/pic1.png";
import pic2 from "../assets/pic2.png";
import pic3 from "../assets/pic3.png";
import pic4 from "../assets/pic4.png";
import pic5 from "../assets/pic5.png";
import pic6 from "../assets/pic6.png";
import pic7 from "../assets/pic7.png";
import pic8 from "../assets/pic8.png";

function Projects() {
  const projects = [
    {
      id: 1,
      title: "Psychiatric Care Platform",
      description: "Mental health platform for booking appointments and awareness blogs.",
      image: pic1,
      liveLink: "https://manah.health/",
      category: "Web Application"
    },
    {
      id: 2,
      title: "Educational Platform",
      description: "SEO-optimized WordPress educational site with syllabus blogs.",
      image: pic2,
      liveLink: "https://drmadhuresh.com/",
      category: "Web App"
    },
    {
      id: 3,
      title: "Pet Care Hub",
      description: "Dog care platform offering grooming, pet dresses, wellness.",
      image: pic3,
      liveLink: "https://barknbrush.com/",
      category: "App"
    },
    {
      id: 4,
      title: "Learning Platform",
      description: "Comprehensive syllabus-based learning platform for students.",
      image: pic4,
      liveLink: "https://www.physicsjeeolympiad.com/",
      category: "Education"
    },
    {
      id: 5,
      title: "Academic Site",
      description: "Educational website for school management system portal",
      image: pic5,
      liveLink: "https://gurukulvidyapeethhajipur.org/",
      category: "Web App"
    },
    {
      id: 6,
      title: "Admission Landing Page",
      description: "Landing page designed for student admissions process",
      image: pic6,
      liveLink: "https://wavemindedu.progressix.in/",
      category: "Blog"
    },
    {
      id: 7,
      title: "Product Landing",
      description: "Landing page designed for single product sales platform",
      image: pic7,
      liveLink: "https://happytoystore.in/",
      category: "Portfolio"
    },
    {
      id: 8,
      title: "Audio Visual Services",
      description: "Platform providing audio-visual equipment solutions and services",
      image: pic8,
      liveLink: "https://moderncinesound.in/",
      category: "Education"
    }
  ];

  const handleLiveClick = (link) => {
    window.open(link, "_blank", "noopener,noreferrer");
  };

  return (
    <section  id="projects" className="py-20 bg-gradient-to-br from-purple-50 via-white to-pink-50">
      <div className="max-w-7xl mx-auto px-4">

        {/* HEADING */}
        <div className="text-center mb-12">
           <div className="text-center">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900">
            My <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600">Project</span>
          </h2>
        </div>
          <p className="text-gray-600 mt-2">
            Solutions I Designed And Developed
          </p>
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 items-stretch">

          {projects.map((project) => (
            <div
              key={project.id}
              className="bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 flex flex-col h-full"
            >

              {/* IMAGE */}
              <div className="h-48 w-full overflow-hidden bg-gray-100">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover object-center"
                />
              </div>

              {/* CONTENT */}
              <div className="p-5 flex flex-col flex-grow">

                <h3 className="font-bold text-lg mb-2 text-gray-900">
                  {project.title}
                </h3>

                <p className="text-sm text-gray-600 mb-4">
                  {project.description}
                </p>

                {/* BUTTON */}
                <div className="mt-auto">
                  <button
                    onClick={() => handleLiveClick(project.liveLink)}
                    className="w-full py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg hover:scale-105 transition-all"
                  >
                    View Live
                  </button>
                </div>

              </div>

            </div>
          ))}

        </div>

      </div>
    </section>
  );
}

export default Projects;