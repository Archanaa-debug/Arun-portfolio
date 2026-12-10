import { ArrowUp, Code2 } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Footer.css';

function Footer() {
  const links = [
    ['Home', '#home'],
    ['About', '#about'],
    ['Skills', '#skills'],
    ['Education', '#education'],
    ['Experience', '#experience'],
    ['Projects', '#projects'],
    ['Achievements', '#achievements'],
    ['Contact', '#contact']
  ];

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <Code2 size={25} />
              <span>Arun<span>.</span></span>
            </a>

            <p>
              Building meaningful digital experiences through
              code, creativity, and continuous learning.
            </p>

            <div className="footer-socials">
              <a
                href="https://github.com/arun9693"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub size={19} />
              </a>

              <a
                href="https://linkedin.com/in/arun-c-638a48327/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin size={19} />
              </a>
            </div>
          </div>

          <div className="footer-navigation">
            <h3>Quick Links</h3>

            <div className="footer-links">
              {links.map(([name, link]) => (
                <a href={link} key={name}>{name}</a>
              ))}
            </div>
          </div>

          <div className="footer-contact">
            <h3>Get In Touch</h3>
            <p>Interested in working together?</p>
            <a href="mailto:arun.achiever9693@gmail.com">
              arun.achiever9693@gmail.com
            </a>
            <a href="#contact" className="footer-contact-button">
              Let's Connect <span>↗</span>
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <p>
            © {new Date().getFullYear()} Arun C. All rights reserved.
          </p>

          <p className="footer-made">
            Designed & Built with <span>♥</span>
          </p>

          <a href="#home" className="back-to-top" aria-label="Back to top">
            <ArrowUp size={19} />
          </a>
        </div>

      </div>
    </footer>
  );
}

export default Footer;