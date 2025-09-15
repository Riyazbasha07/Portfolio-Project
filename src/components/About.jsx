import { motion } from 'framer-motion';
import { FaUser, FaGraduationCap, FaCode, FaLanguage } from 'react-icons/fa';

const About = () => {
  const stats = [
    { icon: FaGraduationCap, label: 'Education', value: 'B.Tech CSE' },
    { icon: FaCode, label: 'Projects', value: '5+' },
    { icon: FaUser, label: 'Experience', value: 'Fresher' },
    { icon: FaLanguage, label: 'Languages', value: '4' },
  ];

  const languages = ['English', 'Hindi', 'Telugu', 'Kannada'];

  return (
    <section id="about" className="section-padding bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            About <span className="text-gradient">Me</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto"></div>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Image and Stats */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            {/* Profile Image */}
            <div className="relative">
              <div className="w-full max-w-md mx-auto h-96 bg-gradient-to-br from-blue-100 to-purple-100 rounded-2xl shadow-xl overflow-hidden">
                <img 
                  src="/images/profile.jpg" 
                  alt="Laljodi Mahmmad Riyaz Basha" 
                  className="w-full h-full object-cover object-top"
                />
              </div>
              
              {/* Floating Stats */}
              <div className="absolute -bottom-8 -right-4 bg-white rounded-xl shadow-xl p-6 border">
                <div className="text-2xl font-bold text-primary">CGPA 8.0/10</div>
                <div className="text-sm text-secondary">Academic Score</div>
              </div>
            </div>
          </motion.div>

          {/* Right Side - Content */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6"
          >
            <h3 className="text-2xl md:text-3xl font-bold text-dark mb-4">
              Enthusiastic Full Stack Developer
            </h3>
            
            <p className="text-lg text-secondary leading-relaxed">
              I'm Laljodi Mahmmad Riyaz Basha, a passionate Computer Science Engineering student 
              graduating in 2025 from St. John's College of Engineering and Technology. With a 
              strong foundation in programming and software development, I'm eager to contribute 
              to innovative IT solutions.
            </p>

            <p className="text-lg text-secondary leading-relaxed">
              I have completed comprehensive training at TAP Academy, Bangalore, specializing in 
              Full Stack Web Development. My journey includes hands-on experience with modern 
              technologies and a continuous learning mindset to stay updated with industry trends.
            </p>

            {/* Quick Stats */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
              {stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.6 + index * 0.1 }}
                  className="text-center p-4 bg-gradient-to-br from-blue-50 to-purple-50 rounded-lg"
                >
                  <stat.icon className="text-2xl text-primary mx-auto mb-2" />
                  <div className="font-bold text-dark">{stat.value}</div>
                  <div className="text-sm text-secondary">{stat.label}</div>
                </motion.div>
              ))}
            </div>

            {/* Languages */}
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-dark mb-4">Languages I Speak:</h4>
              <div className="flex flex-wrap gap-3">
                {languages.map((language, index) => (
                  <motion.span
                    key={language}
                    initial={{ opacity: 0, scale: 0 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: 0.8 + index * 0.1 }}
                    className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium"
                  >
                    {language}
                  </motion.span>
                ))}
              </div>
            </div>

            {/* Contact Info */}
            <div className="mt-8 p-6 bg-gradient-to-r from-primary/5 to-purple-600/5 rounded-lg">
              <div className="grid md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-semibold text-dark">Location:</span>
                  <span className="text-secondary ml-2">Bangalore, India</span>
                </div>
                <div>
                  <span className="font-semibold text-dark">Email:</span>
                  <span className="text-secondary ml-2">riyazbasha0707@gmail.com</span>
                </div>
                <div>
                  <span className="font-semibold text-dark">Phone:</span>
                  <span className="text-secondary ml-2">+91-9666908878</span>
                </div>
                <div>
                  <span className="font-semibold text-dark">Status:</span>
                  <span className="text-green-600 ml-2 font-medium">Available for Work</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;