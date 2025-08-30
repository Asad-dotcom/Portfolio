// src/components/ProjectCard.jsx
export default function ProjectCard({ title, description, technologies, image, github, demo }) {
  return (
    <div className="bg-gradient-to-br from-gray-800/60 to-gray-900/60 backdrop-blur-sm rounded-2xl overflow-hidden border border-gray-600/20 hover:border-purple-500/30 transition-all duration-300">
      {/* Project Image */}
      <div className="h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover hover:scale-105 transition duration-300" />
      </div>

      {/* Project Info */}
      <div className="p-6">
        <h3 className="text-xl font-semibold text-white mb-2">{title}</h3>
        <p className="text-gray-300 mb-4">{description}</p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {technologies && technologies.map((item, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-gradient-to-r from-purple-600/20 to-pink-600/20 text-purple-300 text-sm rounded-full border border-purple-500/30"
            >
              {item}
            </span>
          ))}
        </div>

        {/* Buttons */}
        <div className="flex space-x-4">
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-4 py-2 bg-gradient-to-r from-gray-700 to-gray-800 text-white rounded-xl font-medium overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-gray-500/25"
            >
              <span className="relative z-10 flex items-center">
                <i className="fab fa-github mr-2"></i> Code
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-gray-600 to-gray-700 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </a>
          )}
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-medium overflow-hidden transform transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-purple-500/25"
            >
              <span className="relative z-10 flex items-center">
                <i className="fas fa-external-link-alt mr-2"></i> Demo
              </span>
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500 to-pink-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></div>
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
