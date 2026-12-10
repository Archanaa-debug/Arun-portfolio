import { motion } from 'framer-motion';
import {
  Code2,
  Monitor,
  Server,
  Database,
  Brain,
  Wrench
} from 'lucide-react';
import './Skills.css';

const skillCategories = [
  {
    title: 'Programming Languages',
    subtitle: 'Building the logic',
    icon: <Code2 />,
    color: 'purple',
    skills: ['Java', 'Python', 'C++']
  },
  {
    title: 'Frontend Development',
    subtitle: 'Creating user experiences',
    icon: <Monitor />,
    color: 'cyan',
    skills: ['HTML', 'CSS', 'JavaScript', 'React']
  },
  {
    title: 'Backend Development',
    subtitle: 'Powering applications',
    icon: <Server />,
    color: 'orange',
    skills: ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs']
  },
  {
    title: 'Database Management',
    subtitle: 'Managing information',
    icon: <Database />,
    color: 'pink',
    skills: ['MongoDB', 'MySQL', 'Spring Data JPA']
  },
  {
    title: 'Data Science',
    subtitle: 'Exploring data and insights',
    icon: <Brain />,
    color: 'green',
    skills: ['NumPy', 'Pandas', 'Matplotlib', 'Machine Learning']
  },
  {
    title: 'Tools & Core Concepts',
    subtitle: 'Development essentials',
    icon: <Wrench />,
    color: 'blue',
    skills: ['Git', 'GitHub', 'VS Code', 'DSA', 'OOP', 'Operating Systems', 'Computer Networks']
  }
];

function Skills() {
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">

        <motion.div
          className="skills-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY EXPERTISE</span>
          <h2>Technical <span>Skills</span></h2>
          <p>
            Technologies, tools and concepts I use to develop
            applications and solve real-world problems.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <motion.article
              className={`skill-card ${category.color}`}
              key={category.title}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
            >
              <div className="skill-card-top">
                <div className="skill-icon">
                  {category.icon}
                </div>
                <span className="skill-number">
                  0{index + 1}
                </span>
              </div>

              <h3>{category.title}</h3>
              <p className="skill-subtitle">{category.subtitle}</p>

              <div className="skill-tags">
                {category.skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="skills-bottom-text"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span></span>
          Always learning. Always building.
          <span></span>
        </motion.div>

      </div>
    </section>
  );
}

export default Skills;