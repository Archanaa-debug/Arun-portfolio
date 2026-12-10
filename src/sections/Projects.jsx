import { motion } from 'framer-motion';
import {
  ExternalLink,
  Layers,
  Sparkles,
  Code2,
  ArrowUpRight
} from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import './Projects.css';

const projects = [
  {
    number: '01',
    category: 'FULL STACK DEVELOPMENT',
    title: 'Placement Preparation Platform',
    description:
      'A comprehensive web application designed to help students prepare for placement opportunities through coding resources, aptitude tests, mock interviews and resume-building features.',
    features: [
      'Student registration and profile management',
      'Coding resources and aptitude preparation',
      'Mock interview and resume-building modules',
      'Admin dashboard and student progress tracking'
    ],
    technologies: ['MongoDB', 'Express.js', 'React', 'Node.js', 'JavaScript'],
    icon: <Code2 size={32} />,
    theme: 'project-purple',
    github: 'https://github.com/arun9693',
    demo: ''
  },
  {
    number: '02',
    category: 'AI-POWERED APPLICATION',
    title: 'CreatorHub',
    description:
      'An AI-powered content creation platform that helps creators generate engaging digital content using Google Gemini API, with an intuitive dashboard for managing content.',
    features: [
      'AI-generated captions and hashtags',
      'Video scripts and content idea generation',
      'Content management and calendar',
      'Interactive React dashboard'
    ],
    technologies: [
      'Java',
      'Spring Boot',
      'React',
      'MySQL',
      'REST APIs',
      'Gemini API'
    ],
    icon: <Sparkles size={32} />,
    theme: 'project-cyan',
    github: 'https://github.com/arun9693',
    demo: ''
  }
];

function Projects() {
  return (
    <section className="projects-section" id="projects">
      <div className="projects-container">

        <motion.div
          className="projects-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">WHAT I'VE BUILT</span>
          <h2>Featured <span>Projects</span></h2>
          <p>
            A selection of projects where I turn ideas into
            practical applications through code and creativity.
          </p>
        </motion.div>

        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article
              className={`project-card ${project.theme}`}
              key={project.number}
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
            >
              <div className="project-visual">
                <div className="project-visual-glow"></div>
                <span className="project-visual-number">
                  {project.number}
                </span>
                <div className="project-main-icon">
                  {project.icon}
                </div>
                <div className="project-visual-label">
                  <Layers size={15} />
                  <span>{project.category}</span>
                </div>
              </div>

              <div className="project-content">
                <span className="project-category">
                  PROJECT {project.number}
                </span>

                <h3>{project.title}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-features">
                  {project.features.map((feature) => (
                    <div key={feature}>
                      <span className="feature-dot"></span>
                      {feature}
                    </div>
                  ))}
                </div>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <div className="project-actions">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noreferrer"
                    className="project-github"
                  >
                    <FaGithub size={17} />
                    GitHub
                    <ArrowUpRight size={15} />
                  </a>

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="project-demo"
                    >
                      Live Demo
                      <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        <motion.div
          className="projects-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span></span>
          <p>More ideas. More code. More possibilities.</p>
          <span></span>
        </motion.div>

      </div>
    </section>
  );
}

export default Projects;