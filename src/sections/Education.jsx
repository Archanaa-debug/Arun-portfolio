import { motion } from 'framer-motion';
import { GraduationCap, School, CalendarDays, Award } from 'lucide-react';
import './Education.css';

const educationDetails = [
  {
    level: 'UNDERGRADUATE',
    title: 'Bachelor of Engineering',
    course: 'Computer Science and Engineering',
    institution: 'KPR Institute of Engineering and Technology',
    location: 'Coimbatore, Tamil Nadu',
    duration: '2024 – 2028',
    score: '7.78 / 10 CGPA',
    icon: <GraduationCap />,
    color: 'purple',
    status: 'Currently Pursuing'
  },
  {
    level: 'HIGHER SECONDARY',
    title: 'Higher Secondary Education',
    course: 'Tamil Nadu State Board',
    institution: 'Government Model School',
    location: 'Kallakurichi, Tamil Nadu',
    duration: 'Completed in 2024',
    score: '83%',
    icon: <School />,
    color: 'cyan',
    status: 'Completed'
  }
];

function Education() {
  return (
    <section className="education-section" id="education">
      <div className="education-container">

        <motion.div
          className="education-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">MY ACADEMIC JOURNEY</span>
          <h2>Education <span>Background</span></h2>
          <p>
            My academic journey has helped me build a strong
            foundation in computer science and technology.
          </p>
        </motion.div>

        <div className="education-timeline">
          {educationDetails.map((item, index) => (
            <motion.article
              className={`education-card ${item.color}`}
              key={item.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -40 : 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
            >
              <div className="timeline-marker">
                {item.icon}
              </div>

              <div className="education-card-content">
                <div className="education-card-top">
                  <span className="education-level">{item.level}</span>
                  <span className="education-status">{item.status}</span>
                </div>

                <h3>{item.title}</h3>
                <h4>{item.course}</h4>

                <div className="education-institution">
                  {item.institution}
                </div>

                <p className="education-location">{item.location}</p>

                <div className="education-details">
                  <span>
                    <CalendarDays size={16} />
                    {item.duration}
                  </span>
                  <span>
                    <Award size={16} />
                    {item.score}
                  </span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>

      </div>
    </section>
  );
}

export default Education;