import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  FaGithub, 
  FaExternalLinkAlt, 
  FaTimes, 
  FaReact, 
  FaHtml5, 
  FaCss3Alt, 
  FaJs,
  FaJava,
  FaDatabase,
  FaMicrophone,
  FaUtensils,
  FaUser
} from 'react-icons/fa';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      id: 1,
      title: 'React Web Page',
      shortDescription: 'A modern, responsive React-based web application with interactive UI components',
      fullDescription: 'A professionally designed React web page showcasing modern web development practices. This project demonstrates the implementation of a fully responsive, interactive web application using React.js and contemporary design principles. The application features smooth animations, dynamic content rendering, and an intuitive user interface that provides an excellent user experience across all devices.',
      technologies: ['React.js', 'HTML5', 'CSS3', 'JavaScript'],
      features: [
        'Responsive and mobile-first design',
        'Interactive UI components',
        'Smooth animations and transitions',
        'Modern React hooks implementation',
        'Optimized performance and loading',
        'Cross-browser compatibility'
      ],
      image: '/api/placeholder/600/400',
      liveUrl: 'https://riyazbasha07.github.io/SpeakGenie-Assignment/',
      githubUrl: 'https://github.com/Riyazbasha07/SpeakGenie-Assignment',
      color: 'from-blue-500 to-purple-600',
      icon: FaReact
    },
    {
      id: 2,
      title: 'React Components & Props Demo',
      shortDescription: 'A React.js mini project demonstrating component architecture and props usage',
      fullDescription: 'This project showcases the power of React.js component-based architecture and effective prop management. It demonstrates various React concepts including component composition, prop drilling, state management, and reusable component design patterns. The application serves as a comprehensive example of modern React development practices.',
      technologies: ['React.js', 'JavaScript', 'CSS3', 'HTML5'],
      features: [
        'Modular component architecture',
        'Dynamic prop handling',
        'State management examples',
        'Reusable UI components',
        'Modern React patterns'
      ],
      image: '/api/placeholder/600/400',
      liveUrl: 'https://riyazbasha07.github.io/React-Mini-Project-using-Components-and-Props/',
      githubUrl: 'https://github.com/Riyazbasha07/React-Mini-Project-using-Components-and-Props',
      color: 'from-green-500 to-blue-600',
      icon: FaReact
    },
    {
      id: 3,
      title: 'Food Ordering Application',
      shortDescription: 'A full-stack food delivery web application with user management and ordering system',
      fullDescription: 'A comprehensive full-stack food ordering application built with Java technologies. This project demonstrates complete CRUD operations, user authentication, shopping cart functionality, and order management. Features include menu browsing, cart management, order placement, and user profile management. The application showcases professional-level software architecture and database design.',
      technologies: ['Java', 'Servlets', 'JSP', 'MySQL', 'HTML5', 'CSS3', 'JavaScript'],
      features: [
        'User authentication system',
        'Restaurant menu management',
        'Shopping cart functionality',
        'Order processing system',
        'User profile management',
        'Database integration',
        'Responsive web design'
      ],
      image: '/api/placeholder/600/400',
      liveUrl: '#',
      githubUrl: 'https://github.com/Riyazbasha07/Food-Ordering-App',
      color: 'from-orange-500 to-red-600',
      icon: FaUtensils
    }
  ];

  const getTechIcon = (tech) => {
    const icons = {
      'React.js': FaReact,
      'JavaScript': FaJs,
      'HTML5': FaHtml5,
      'CSS3': FaCss3Alt,
      'Java': FaJava,
      'MySQL': FaDatabase
    };
    return icons[tech] || FaReact;
  };

  const getTechColor = (tech) => {
    const colors = {
      'React.js': '#61dafb',
      'JavaScript': '#f7df1e',
      'HTML5': '#e34f26',
      'CSS3': '#1572b6',
      'Java': '#f89820',
      'MySQL': '#4479a1'
    };
    return colors[tech] || '#6b7280';
  };

  return (
    <section id="projects" className="section-padding gradient-bg">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Projects</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Here are some of the projects I've worked on to showcase my skills and creativity
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              whileHover={{ y: -10, scale: 1.02 }}
              className="bg-white rounded-xl shadow-xl overflow-hidden card-hover border cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Project Header */}
              <div className={`h-48 bg-gradient-to-br ${project.color} flex items-center justify-center relative overflow-hidden`}>
                <project.icon className="text-white text-6xl opacity-20 absolute" />
                <project.icon className="text-white text-4xl z-10" />
                <div className="absolute top-4 right-4 flex gap-2">
                  <motion.a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                    onClick={(e) => e.stopPropagation()}
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                  >
                    <FaGithub />
                  </motion.a>
                  {project.liveUrl !== '#' && (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                      onClick={(e) => e.stopPropagation()}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <FaExternalLinkAlt />
                    </motion.a>
                  )}
                </div>
              </div>

              {/* Project Content */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-dark mb-2">{project.title}</h3>
                <p className="text-secondary text-sm mb-4 line-clamp-3">
                  {project.shortDescription}
                </p>

                {/* Technologies */}
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.technologies.slice(0, 3).map((tech) => {
                    const IconComponent = getTechIcon(tech);
                    return (
                      <span
                        key={tech}
                        className="flex items-center gap-1 px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700"
                      >
                        <IconComponent 
                          className="text-sm" 
                          style={{ color: getTechColor(tech) }} 
                        />
                        {tech}
                      </span>
                    );
                  })}
                  {project.technologies.length > 3 && (
                    <span className="px-2 py-1 bg-gray-100 rounded-full text-xs text-gray-700">
                      +{project.technologies.length - 3} more
                    </span>
                  )}
                </div>

                <motion.button
                  className="w-full py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white rounded-lg font-semibold shadow-md hover:shadow-xl hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 relative overflow-hidden group"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    View Details
                    <FaExternalLinkAlt className="text-sm opacity-80 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Project Modal */}
        <AnimatePresence>
          {selectedProject && (
            <motion.div
              className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                className="bg-white rounded-xl max-w-4xl w-full max-h-[90vh] overflow-auto"
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
              >
                {/* Modal Header */}
                <div className={`h-64 bg-gradient-to-br ${selectedProject.color} relative flex items-center justify-center`}>
                  <selectedProject.icon className="text-white text-8xl opacity-20 absolute" />
                  <selectedProject.icon className="text-white text-6xl z-10" />
                  
                  <button
                    className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/30 transition-colors"
                    onClick={() => setSelectedProject(null)}
                  >
                    <FaTimes />
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <h3 className="text-3xl font-bold mb-2">{selectedProject.title}</h3>
                    <div className="flex gap-4">
                      <a
                        href={selectedProject.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
                      >
                        <FaGithub /> GitHub
                      </a>
                      {selectedProject.liveUrl !== '#' && (
                        <a
                          href={selectedProject.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 px-4 py-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
                        >
                          <FaExternalLinkAlt /> Live Demo
                        </a>
                      )}
                    </div>
                  </div>
                </div>

                {/* Modal Content */}
                <div className="p-8">
                  <div className="grid md:grid-cols-2 gap-8">
                    {/* Description */}
                    <div>
                      <h4 className="text-xl font-bold text-dark mb-4">About This Project</h4>
                      <p className="text-secondary leading-relaxed mb-6">
                        {selectedProject.fullDescription}
                      </p>

                      <h4 className="text-xl font-bold text-dark mb-4">Key Features</h4>
                      <ul className="space-y-2">
                        {selectedProject.features.map((feature, index) => (
                          <li key={index} className="flex items-center text-secondary">
                            <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                            {feature}
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Technologies */}
                    <div>
                      <h4 className="text-xl font-bold text-dark mb-4">Technologies Used</h4>
                      <div className="grid grid-cols-2 gap-4">
                        {selectedProject.technologies.map((tech) => {
                          const IconComponent = getTechIcon(tech);
                          return (
                            <div
                              key={tech}
                              className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg"
                            >
                              <IconComponent 
                                className="text-2xl" 
                                style={{ color: getTechColor(tech) }} 
                              />
                              <span className="font-medium text-dark">{tech}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Projects;