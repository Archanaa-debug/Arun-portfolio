import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, ArrowUpRight } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const emailSubject = encodeURIComponent(formData.subject);
    const emailBody = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`
    );

    window.location.href = `mailto:arun.achiever9693@gmail.com?subject=${emailSubject}&body=${emailBody}`;
  };

  const contactDetails = [
    {
      icon: <Mail />,
      title: 'Email Me',
      value: 'arun.achiever9693@gmail.com',
      link: 'mailto:arun.achiever9693@gmail.com'
    },
    {
      icon: <Phone />,
      title: 'Call Me',
      value: '+91 6383366261',
      link: 'tel:+916383366261'
    },
    {
      icon: <MapPin />,
      title: 'Location',
      value: 'Coimbatore, Tamil Nadu, India',
      link: null
    }
  ];

  return (
    <section className="contact-section" id="contact">
      <div className="contact-container">

        <motion.div
          className="contact-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">GET IN TOUCH</span>
          <h2>Let's Work <span>Together</span></h2>
          <p>
            Have an opportunity, project idea, or just want to connect?
            I'd be happy to hear from you.
          </p>
        </motion.div>

        <div className="contact-content">

          <motion.div
            className="contact-info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact-info-heading">
              <h3>Let's start a conversation</h3>
              <p>
                Feel free to reach out for internships, collaborations,
                projects, or professional opportunities.
              </p>
            </div>

            <div className="contact-details">
              {contactDetails.map((item) => (
                <div className="contact-detail" key={item.title}>
                  <div className="contact-detail-icon">{item.icon}</div>
                  <div>
                    <h4>{item.title}</h4>
                    {item.link ? (
                      <a href={item.link}>{item.value}</a>
                    ) : (
                      <p>{item.value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>

            <div className="contact-socials">
              <h4>Connect with me</h4>
              <div className="contact-social-links">
                <a
                  href="https://github.com/arun9693"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub"
                >
                  <FaGithub />
                </a>
                <a
                  href="https://linkedin.com/in/arun-c-638a48327/"
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn"
                >
                  <FaLinkedin />
                </a>
              </div>
            </div>
          </motion.div>

          <motion.form
            className="contact-form"
            onSubmit={handleSubmit}
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3>Send Me a Message</h3>

            <div className="form-row">
              <div className="form-group">
                <label htmlFor="contact-name">Your Name</label>
                <input
                  type="text"
                  id="contact-name"
                  name="name"
                  placeholder="Enter your name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="contact-email">Your Email</label>
                <input
                  type="email"
                  id="contact-email"
                  name="email"
                  placeholder="Enter your email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="contact-subject">Subject</label>
              <input
                type="text"
                id="contact-subject"
                name="subject"
                placeholder="What is this about?"
                value={formData.subject}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="contact-message">Message</label>
              <textarea
                id="contact-message"
                name="message"
                rows="5"
                placeholder="Write your message here..."
                value={formData.message}
                onChange={handleChange}
                required
              />
            </div>

            <button type="submit" className="contact-submit">
              Send Message <Send size={18} />
            </button>
          </motion.form>

        </div>

        <div className="contact-bottom">
          <span>Have a great idea? Let's make it happen.</span>
          <ArrowUpRight size={20} />
        </div>

      </div>
    </section>
  );
}

export default Contact;