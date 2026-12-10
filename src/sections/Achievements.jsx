import { motion } from 'framer-motion';
import {
  Trophy,
  Code2,
  Award,
  Medal,
  Target,
  BookOpen,
  ExternalLink
} from 'lucide-react';
import './Achievements.css';

const achievements = [
  {
    number: '600+',
    title: 'Problems Solved',
    description:
      'Solved over 600 coding problems using Java, C++ and Python to strengthen data structures and algorithmic problem-solving skills.',
    icon: <Code2 />,
    category: 'CODING'
  },
  {
    number: '01',
    title: 'LeetCode & CodeChef',
    description:
      'Actively participated in competitive programming contests to improve coding efficiency and problem-solving abilities.',
    icon: <Trophy />,
    category: 'COMPETITIVE PROGRAMMING'
  }
];

const certifications = [
  {
    title: 'Introduction to Industry 4.0 and Industrial Internet of Things',
    provider: 'NPTEL',
    description: 'Certification in Industry 4.0 and Industrial IoT concepts.',
    icon: <Award />,
    color: 'purple'
  },
  {
    title: 'Power BI for Beginners',
    provider: 'Simplilearn',
    description: 'Fundamentals of data visualization and Power BI.',
    icon: <Medal />,
    color: 'cyan'
  }
];

function Achievements() {
  return (
    <section className="achievements-section" id="achievements">
      <div className="achievements-container">

        <motion.div
          className="achievements-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MILESTONES & RECOGNITION</span>
          <h2>Achievements <span>& Certifications</span></h2>
          <p>
            Every milestone represents dedication, continuous learning
            and the motivation to improve.
          </p>
        </motion.div>

        <div className="achievement-highlight">
          {achievements.map((item, index) => (
            <motion.article
              className="achievement-card"
              key={item.title}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="achievement-icon">
                {item.icon}
              </div>

              <span className="achievement-category">
                {item.category}
              </span>

              <h3 className="achievement-number">{item.number}</h3>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </motion.article>
          ))}
        </div>

        <div className="certification-heading">
          <div className="certification-heading-icon">
            <BookOpen size={21} />
          </div>
          <div>
            <h3>Certifications</h3>
            <p>Learning beyond the classroom</p>
          </div>
        </div>

        <div className="certifications-grid">
          {certifications.map((certificate, index) => (
            <motion.article
              className={`certification-card ${certificate.color}`}
              key={certificate.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <div className="certificate-icon">
                {certificate.icon}
              </div>

              <div className="certificate-content">
                <span className="certificate-label">CERTIFICATION</span>
                <h4>{certificate.title}</h4>
                <p>{certificate.description}</p>
                <span className="certificate-provider">
                  {certificate.provider}
                </span>
              </div>

              <ExternalLink className="certificate-arrow" size={19} />
            </motion.article>
          ))}
        </div>

        <motion.div
          className="achievement-quote"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
        >
          <Target size={22} />
          <p>Consistency builds progress. Curiosity creates possibilities.</p>
        </motion.div>

      </div>
    </section>
  );
}

export default Achievements;