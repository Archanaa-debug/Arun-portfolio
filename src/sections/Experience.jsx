import { motion } from 'framer-motion';
import {
  BriefcaseBusiness,
  CalendarDays,
  MapPin,
  Code2,
  CheckCircle2,
  Layers,
  Database,
  Globe
} from 'lucide-react';
import './Experience.css';

const responsibilities = [
  'Contributed to the development of a Placement Preparation Web Application.',
  'Developed responsive frontend interfaces using React, HTML, CSS and JavaScript.',
  'Worked on backend development using Node.js and Express.js.',
  'Integrated REST APIs and MongoDB for application data management.',
  'Collaborated on features including coding resources, aptitude tests, mock interviews and resume building.'
];

const technologies = [
  'MongoDB',
  'Express.js',
  'React',
  'Node.js',
  'JavaScript',
  'HTML',
  'CSS',
  'REST APIs'
];

function Experience() {
  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        <motion.div
          className="experience-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY PROFESSIONAL JOURNEY</span>
          <h2>Internship <span>Experience</span></h2>
          <p>
            Practical experience, real-world development
            and continuous learning through internships.
          </p>
        </motion.div>

        <motion.article
          className="experience-card"
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="experience-card-header">

            <div className="experience-company-icon">
              <BriefcaseBusiness size={30} />
            </div>

            <div className="experience-title">
              <span className="experience-type">INTERNSHIP</span>
              <h3>MERN Stack Development Intern</h3>
              <h4>Skylena Info Technology</h4>
            </div>

            <span className="experience-badge">Completed</span>
          </div>

          <div className="experience-meta">
            <span><CalendarDays size={16} /> June – July 2026</span>
            <span><MapPin size={16} /> Coimbatore, Tamil Nadu</span>
            <span><Globe size={16} /> Virtual Internship</span>
          </div>

          <div className="experience-divider"></div>

          <div className="experience-project">
            <div className="experience-project-icon">
              <Layers size={21} />
            </div>
            <div>
              <span>PROJECT CONTRIBUTION</span>
              <h4>Placement Preparation Web Application</h4>
            </div>
          </div>

          <div className="experience-responsibilities">
            <h4><Code2 size={19} /> Key Responsibilities</h4>

            {responsibilities.map((item, index) => (
              <div className="responsibility-item" key={index}>
                <CheckCircle2 size={17} />
                <p>{item}</p>
              </div>
            ))}
          </div>

          <div className="experience-technologies">
            <h4><Database size={19} /> Technologies Used</h4>

            <div className="experience-tech-list">
              {technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>
          </div>

        </motion.article>

        <motion.div
          className="experience-bottom"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <span className="experience-bottom-line"></span>
          <p>Learning through experience. Growing through technology.</p>
          <span className="experience-bottom-line"></span>
        </motion.div>

      </div>
    </section>
  );
}

export default Experience;