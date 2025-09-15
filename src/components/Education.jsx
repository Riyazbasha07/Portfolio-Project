import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaGraduationCap, FaCertificate, FaCalendar, FaMapMarkerAlt, FaStar, FaTimes, FaExternalLinkAlt } from 'react-icons/fa';

const Education = () => {
  const [selectedCertification, setSelectedCertification] = useState(null);
  
  const education = [
    {
      degree: 'Bachelor of Technology',
      field: 'Computer Science and Engineering',
      institution: 'St. John\'s College of Engineering and Technology',
      location: 'Yerrakota',
      period: 'June 2021 – April 2025',
      cgpa: '8.0/10',
      status: 'Current',
      icon: FaGraduationCap,
      color: 'from-blue-500 to-purple-600'
    },
    {
      degree: 'Board of Intermediate Education',
      field: 'Science',
      institution: 'Deeksha Junior College',
      location: 'Yemmiganur',
      period: 'June 2019 – May 2021',
      cgpa: '9.3/10',
      status: 'Completed',
      icon: FaGraduationCap,
      color: 'from-green-500 to-blue-600'
    },
    {
      degree: 'Board of Secondary School Education',
      field: 'SSC',
      institution: 'Sri Saraswathi Vidya Nikethan High School',
      location: 'Yemmiganur',
      period: 'June 2018 – May 2019',
      cgpa: '9.7/10',
      status: 'Completed',
      icon: FaGraduationCap,
      color: 'from-purple-500 to-pink-600'
    }
  ];

  const certifications = [
    {
      id: 1,
      title: 'Full Stack Web Development',
      institution: 'TAP Academy',
      location: 'Bangalore',
      year: '2024',
      icon: FaCertificate,
      color: 'from-orange-500 to-red-600',
      certificateImage: '/images/Tap-Academy.jpg',
      description: 'Comprehensive training in modern web development technologies including HTML5, CSS3, JavaScript, React.js, Node.js, and MongoDB.',
      certificateLink: 'https://drive.google.com/file/d/1Cr5fPqdPWB9547rOk_9Q_XXGXGohMsSi/view?usp=sharing' // Replace with your actual TAP Academy certificate URL
    },
    {
      id: 2,
      title: 'Web Development',
      institution: 'UDEMY',
      location: 'Online',
      year: '2024',
      icon: FaCertificate,
      color: 'from-blue-500 to-indigo-600',
      certificateImage: '/images/Udemy.jpg',
      description: 'In-depth course covering full-stack web development concepts, best practices, and hands-on projects.',
      certificateLink: 'https://drive.google.com/file/d/1-M3Nj4HiBP9zAqAc7hBU-Kt7qPFRn0P0/view?usp=sharing' // Replace with your actual Udemy certificate URL
    },
    {
      id: 3,
      title: 'Full Stack Java',
      institution: 'Skill Dzire',
      location: 'Online',
      year: '2024',
      icon: FaCertificate,
      color: 'from-green-500 to-teal-600',
      certificateImage: '/images/SkillDzire.jpg',
      description: 'Specialized training in Java enterprise applications, Spring framework, Hibernate, and RESTful web services.',
      certificateLink: 'https://drive.google.com/file/d/1halPU01TS8037nVc-brS0QymxDLh_ljR/view?usp=sharing' // Replace with your actual Skill Dzire certificate URL
    }
  ];

  return (
    <section id="education" className="section-padding gradient-bg">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Education</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            My educational journey and professional certifications that have shaped my knowledge and skills
          </p>
        </motion.div>

        {/* Education Timeline */}
        <div className="mb-16">
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-bold text-dark mb-8 text-center"
          >
            Academic Background
          </motion.h3>
          
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-4 md:left-1/2 transform md:-translate-x-1/2 h-full w-1 bg-gradient-to-b from-primary to-purple-600 rounded-full"></div>
            
            <div className="space-y-12">
              {education.map((edu, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: index * 0.2 }}
                  className={`relative flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  {/* Timeline Node */}
                  <div className="absolute left-0 md:left-1/2 transform md:-translate-x-1/2 z-10">
                    <div className={`w-12 h-12 bg-gradient-to-br ${edu.color} rounded-full flex items-center justify-center shadow-lg`}>
                      <edu.icon className="text-white text-xl" />
                    </div>
                  </div>

                  {/* Content Card */}
                  <div className={`ml-20 md:ml-0 md:w-5/12 ${
                    index % 2 === 0 ? 'md:mr-auto' : 'md:ml-auto'
                  }`}>
                    <motion.div
                      whileHover={{ scale: 1.02, y: -5 }}
                      className="bg-white rounded-xl shadow-xl p-6 card-hover border"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className={`px-3 py-1 rounded-full text-sm font-medium ${
                          edu.status === 'Current' ? 'bg-green-100 text-green-800' : 'bg-blue-100 text-blue-800'
                        }`}>
                          {edu.status}
                        </span>
                        <div className="flex items-center text-accent">
                          <FaStar className="mr-1" />
                          <span className="font-bold">{edu.cgpa}</span>
                        </div>
                      </div>
                      
                      <h4 className="text-xl font-bold text-dark mb-1">{edu.degree}</h4>
                      <p className="text-lg text-primary font-semibold mb-3">{edu.field}</p>
                      
                      <div className="space-y-2 text-secondary">
                        <div className="flex items-center">
                          <FaMapMarkerAlt className="mr-2 text-primary" />
                          <span>{edu.institution}, {edu.location}</span>
                        </div>
                        <div className="flex items-center">
                          <FaCalendar className="mr-2 text-primary" />
                          <span>{edu.period}</span>
                        </div>
                      </div>
                    </motion.div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications */}
        <div>
          <motion.h3
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-2xl md:text-3xl font-bold text-dark mb-8 text-center"
          >
            Professional Certifications
          </motion.h3>
          
          <div className="grid md:grid-cols-3 gap-6">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -10 }}
                className="bg-white rounded-xl shadow-xl p-6 card-hover border cursor-pointer group"
                onClick={() => setSelectedCertification(cert)}
              >
                <div className={`w-16 h-16 bg-gradient-to-br ${cert.color} rounded-full flex items-center justify-center mb-4 mx-auto`}>
                  <cert.icon className="text-white text-2xl" />
                </div>
                
                <h4 className="text-xl font-bold text-dark text-center mb-2">{cert.title}</h4>
                <p className="text-primary font-semibold text-center mb-3">{cert.institution}</p>
                
                <div className="text-center text-secondary">
                  <div className="flex items-center justify-center mb-1">
                    <FaMapMarkerAlt className="mr-2 text-primary" />
                    <span>{cert.location}</span>
                  </div>
                  <div className="flex items-center justify-center mb-3">
                    <FaCalendar className="mr-2 text-primary" />
                    <span>{cert.year}</span>
                  </div>
                  <div className="mt-4 opacity-0 group-hover:opacity-100 transition-all duration-300">
                    <span className="inline-flex items-center px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-full font-semibold transform hover:scale-105 transition-transform">
                      <FaExternalLinkAlt className="mr-2" />
                      View Certificate
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certificate Modal */}
        <AnimatePresence>
          {selectedCertification && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50 backdrop-blur-sm"
              onClick={() => setSelectedCertification(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", duration: 0.5 }}
                className="bg-white rounded-xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-auto"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="relative">
                  {/* Close Button */}
                  <button
                    onClick={() => setSelectedCertification(null)}
                    className="absolute top-4 right-4 z-10 bg-white bg-opacity-90 rounded-full p-2 shadow-lg hover:bg-opacity-100 transition-all duration-300"
                  >
                    <FaTimes className="text-xl text-gray-700 hover:text-red-500 transition-colors" />
                  </button>

                  {/* Certificate Header */}
                  <div className={`bg-gradient-to-br ${selectedCertification.color} p-6 text-white`}>
                    <div className="flex items-center justify-center mb-4">
                      <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
                        <selectedCertification.icon className="text-4xl" />
                      </div>
                    </div>
                    <h3 className="text-2xl md:text-3xl font-bold text-center mb-2">
                      {selectedCertification.title}
                    </h3>
                    <p className="text-center text-lg opacity-90">
                      {selectedCertification.institution} • {selectedCertification.location} • {selectedCertification.year}
                    </p>
                  </div>

                  {/* Certificate Content */}
                  <div className="p-6">
                    {selectedCertification.description && (
                      <div className="mb-6">
                        <h4 className="text-lg font-semibold text-gray-800 mb-2">About this Certification</h4>
                        <p className="text-gray-600">{selectedCertification.description}</p>
                      </div>
                    )}

                    {/* Certificate Image */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">Certificate</h4>
                      {selectedCertification.certificateImage ? (
                        <div className="relative group">
                          <img
                            src={selectedCertification.certificateImage}
                            alt={`${selectedCertification.title} Certificate`}
                            className="w-full rounded-lg shadow-lg"
                            onError={(e) => {
                              e.target.onerror = null;
                              e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600"%3E%3Crect width="800" height="600" fill="%23f3f4f6"%2F%3E%3Ctext x="50%25" y="50%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="24" fill="%239ca3af"%3ECertificate Image%3C%2Ftext%3E%3Ctext x="50%25" y="58%25" dominant-baseline="middle" text-anchor="middle" font-family="Arial, sans-serif" font-size="16" fill="%239ca3af"%3EPlease add certificate image to /public/images/%3C%2Ftext%3E%3C%2Fsvg%3E';
                            }}
                          />
                          
                          {/* View Full Image Link */}
                          {selectedCertification.certificateLink && (
                            <a
                              href={selectedCertification.certificateLink}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="absolute top-4 right-4 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 text-white rounded-lg px-4 py-2 shadow-lg opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center gap-2 font-semibold transform hover:scale-105"
                            >
                              <FaExternalLinkAlt className="text-sm" />
                              Verify Certificate
                            </a>
                          )}
                        </div>
                      ) : (
                        <div className="bg-gray-100 rounded-lg p-12 text-center">
                          <FaCertificate className="text-6xl text-gray-400 mx-auto mb-4" />
                          <p className="text-gray-500">Certificate image will be displayed here</p>
                          <p className="text-sm text-gray-400 mt-2">Add image to: {selectedCertification.certificateImage}</p>
                        </div>
                      )}
                    </div>

                    {/* Action Buttons */}
                    <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
                      {selectedCertification.certificateLink && (
                        <a
                          href={selectedCertification.certificateLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white font-semibold rounded-lg shadow-md hover:shadow-xl hover:from-indigo-600 hover:via-purple-600 hover:to-pink-600 transition-all duration-300 transform hover:scale-105 relative overflow-hidden group"
                        >
                          <span className="relative z-10 flex items-center gap-2">
                            <FaExternalLinkAlt className="group-hover:rotate-12 transition-transform" />
                            View Original Certificate
                          </span>
                          <div className="absolute inset-0 bg-gradient-to-r from-purple-600 via-pink-600 to-indigo-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        </a>
                      )}
                      <button
                        onClick={() => setSelectedCertification(null)}
                        className="inline-flex items-center justify-center px-6 py-3 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all duration-300"
                      >
                        Close
                      </button>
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

export default Education;
