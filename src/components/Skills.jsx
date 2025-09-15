import { motion } from 'framer-motion';
import { 
  FaJava, 
  FaPython, 
  FaDatabase, 
  FaHtml5, 
  FaCss3Alt, 
  FaJs, 
  FaReact, 
  FaCode,
  FaServer,
  FaTools
} from 'react-icons/fa';
import { 
  SiSpring, 
  SiHibernate, 
  SiMysql, 
  SiTailwindcss,
  SiJavascript
} from 'react-icons/si';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: FaCode,
      color: 'from-blue-500 to-purple-600',
      skills: [
        { name: 'Java', icon: FaJava, level: 90, color: '#f89820' },
        { name: 'Python', icon: FaPython, level: 85, color: '#3776ab' },
        { name: 'C', icon: FaCode, level: 80, color: '#00599c' }
      ]
    },
    {
      title: 'Frontend Technologies',
      icon: FaReact,
      color: 'from-green-500 to-blue-600',
      skills: [
        { name: 'HTML5', icon: FaHtml5, level: 95, color: '#e34f26' },
        { name: 'CSS3', icon: FaCss3Alt, level: 90, color: '#1572b6' },
        { name: 'JavaScript', icon: FaJs, level: 88, color: '#f7df1e' },
        { name: 'React.js', icon: FaReact, level: 85, color: '#61dafb' }
      ]
    },
    {
      title: 'Backend Technologies',
      icon: FaServer,
      color: 'from-purple-500 to-pink-600',
      skills: [
        { name: 'JDBC', icon: FaDatabase, level: 85, color: '#f89820' },
        { name: 'JEE', icon: FaJava, level: 80, color: '#f89820' },
        { name: 'Servlets', icon: FaServer, level: 82, color: '#f89820' }
      ]
    },
    {
      title: 'Frameworks & Tools',
      icon: FaTools,
      color: 'from-orange-500 to-red-600',
      skills: [
        { name: 'Hibernate', icon: SiHibernate, level: 78, color: '#59666c' },
        { name: 'Spring', icon: SiSpring, level: 75, color: '#6db33f' }
      ]
    },
    {
      title: 'Databases',
      icon: FaDatabase,
      color: 'from-teal-500 to-blue-600',
      skills: [
        { name: 'MySQL', icon: SiMysql, level: 88, color: '#4479a1' },
        { name: 'SQL', icon: FaDatabase, level: 90, color: '#336791' }
      ]
    }
  ];

  const SkillBar = ({ skill, index }) => (
    <motion.div
      initial={{ opacity: 0, x: -50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      className="mb-6"
    >
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center">
          <skill.icon 
            className="text-2xl mr-3" 
            style={{ color: skill.color }} 
          />
          <span className="font-semibold text-dark">{skill.name}</span>
        </div>
        <span className="text-sm font-medium text-secondary">{skill.level}%</span>
      </div>
      <div className="w-full bg-gray-200 rounded-full h-3 overflow-hidden">
        <motion.div
          className="h-full rounded-full"
          style={{ 
            background: `linear-gradient(90deg, ${skill.color}ee, ${skill.color})` 
          }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: index * 0.1 + 0.3 }}
        />
      </div>
    </motion.div>
  );

  return (
    <section id="skills" className="section-padding bg-white">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            My <span className="text-gradient">Skills</span>
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-purple-600 mx-auto mb-6"></div>
          <p className="text-lg text-secondary max-w-2xl mx-auto">
            Here are the technologies and programming languages I work with to create amazing digital experiences
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: categoryIndex * 0.1 }}
              className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl shadow-lg p-6 border card-hover"
            >
              <div className="text-center mb-6">
                <div className={`w-16 h-16 bg-gradient-to-br ${category.color} rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg`}>
                  <category.icon className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-bold text-dark">{category.title}</h3>
              </div>

              <div>
                {category.skills.map((skill, skillIndex) => (
                  <SkillBar 
                    key={skill.name} 
                    skill={skill} 
                    index={skillIndex} 
                  />
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Skills Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-center text-dark mb-8">
            Additional <span className="text-gradient">Expertise</span>
          </h3>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { name: 'Problem Solving', icon: '🧩', description: 'Analytical thinking and debugging' },
              { name: 'Web Development', icon: '🌐', description: 'Full-stack web applications' },
              { name: 'Database Design', icon: '💾', description: 'Efficient data modeling' },
              { name: 'Version Control', icon: '📝', description: 'Git and collaborative development' }
            ].map((item, index) => (
              <motion.div
                key={item.name}
                initial={{ opacity: 0, scale: 0 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                whileHover={{ scale: 1.05, y: -5 }}
                className="bg-white rounded-xl shadow-lg p-6 text-center border card-hover"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h4 className="text-lg font-bold text-dark mb-2">{item.name}</h4>
                <p className="text-sm text-secondary">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-primary/10 to-purple-600/10 rounded-xl p-8"
        >
          <div className="grid md:grid-cols-2 gap-8 text-center">
            {[
              { label: 'Programming Languages', value: '5+', icon: '💻' },
              { label: 'Frameworks & Tools', value: '8+', icon: '🔧' }
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              >
                <div className="text-4xl mb-2">{stat.icon}</div>
                <div className="text-3xl font-bold text-primary mb-1">{stat.value}</div>
                <div className="text-secondary">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;