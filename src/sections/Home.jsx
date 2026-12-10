import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import {
  ArrowUpRight,
  Download,
  Code2,
  Sparkles
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './Home.css';

function Home() {
  return (
    <section className="home-section" id="home">

      <div className="home-background-circle circle-one"></div>
      <div className="home-background-circle circle-two"></div>

      <div className="home-container">

        {/* Introduction Section */}

        <motion.div
          className="home-content"
          initial={{ opacity: 0, x: -60 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9 }}
        >

          <div className="home-availability">
            <span className="availability-dot"></span>
            Open to Opportunities
          </div>

          <p className="home-greeting">
            HELLO, I'M
          </p>

          <h1 className="home-title">
            Arun <span>C.</span>
          </h1>

          <h2 className="home-role">
            I'm a{' '}
            <TypeAnimation
              sequence={[
                'Full Stack Developer',
                2000,
                'Java Programmer',
                2000,
                'Problem Solver',
                2000,
                'Software Developer',
                2000
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </h2>

          <p className="home-description">
            Computer Science and Engineering undergraduate passionate
            about building innovative software solutions. Experienced in
            full-stack development, Java programming, problem-solving
            and exploring Machine Learning technologies.
          </p>

          {/* Action Buttons */}

          <div className="home-buttons">

            <a
              href="/Arun_C_Resume.pdf"
              download="Arun_C_Resume.pdf"
              className="primary-btn"
            >
              Download Resume
              <Download size={18} />
            </a>

            <a
              href="#contact"
              className="secondary-btn"
            >
              Contact Me
              <ArrowUpRight size={19} />
            </a>

          </div>

          {/* Social Media Links */}

          <div className="home-socials">

            <span>CONNECT WITH ME</span>

            <a
              href="https://github.com/arun9693"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub Profile"
            >
              <FaGithub size={21} />
            </a>

            <a
              href="https://linkedin.com/in/arun-c-638a48327/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn Profile"
            >
              <FaLinkedin size={21} />
            </a>

            <a
              href="https://leetcode.com/u/arun_6_3_6_1/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LeetCode Profile"
            >
              <Code2 size={21} />
            </a>

          </div>

        </motion.div>

        {/* Profile Image Section */}

        <motion.div
          className="home-image-container"
          initial={{ opacity: 0, scale: 0.8, y: 40 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.3 }}
        >

          <div className="image-glow"></div>

          <div className="home-image-frame">

            <img
              src="/images/24cs022_profile.jpeg"
              alt="Arun C - Software Developer"
              className="profile-image"
              loading="eager"
              onError={() => {
                console.error('Profile image could not be loaded. Check the image path and filename.');
              }}
            />

          </div>

          {/* Floating Information Cards */}

          <div className="floating-card coding-card">

            <Code2 size={23} />

            <div>
              <strong>600+</strong>
              <span>Problems Solved</span>
            </div>

          </div>

          <div className="floating-card developer-card">

            <Sparkles size={22} />

            <div>
              <strong>Developer</strong>
              <span>Building Ideas</span>
            </div>

          </div>

          {/* Decorative Elements */}

          <div className="image-decoration decoration-one"></div>
          <div className="image-decoration decoration-two"></div>

        </motion.div>

      </div>

      {/* Scroll Indicator */}

      <div className="scroll-indicator">
        <span></span>
        Scroll to Explore
      </div>

    </section>
  );
}

export default Home;